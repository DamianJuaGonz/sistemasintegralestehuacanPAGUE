<?php
require __DIR__ . '/conexion.php';
session_start();

$headers = function_exists('getallheaders') ? getallheaders() : [];
$auth    = $headers['Authorization'] ?? $headers['authorization'] ?? '';
$token   = trim(str_replace('Bearer', '', $auth));

// Validar sesión ADMIN
if ($token === ''
    || !isset($_SESSION['admin_token'], $_SESSION['admin_id'])
    || !hash_equals($_SESSION['admin_token'], $token)) {
    http_response_code(401);
    echo json_encode(["error" => "No autorizado (se requiere admin)"]);
    exit;
}

$accion = $_GET['accion'] ?? '';
$pdo    = require __DIR__ . '/conexion.php';

try {
    if ($accion === 'listar') {
        $stmt = $pdo->query(
            'SELECT id, nombre, telefono, empresa, razon_social, rfc, cfdi,
                    cp_fiscal, regimen_fiscal, direccion_fiscal,
                    correo_facturacion, correo_contacto, fecha_registro, hora_registro
               FROM clientes ORDER BY id DESC'
        );
        echo json_encode(["success" => true, "clientes" => $stmt->fetchAll()]);
        exit;
    }

    if ($accion === 'obtener') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(["error" => "id requerido"]);
            exit;
        }
        $stmt = $pdo->prepare(
            'SELECT id, nombre, telefono, empresa, razon_social, rfc, cfdi,
                    cp_fiscal, regimen_fiscal, direccion_fiscal,
                    correo_facturacion, correo_contacto, fecha_registro, hora_registro
               FROM clientes WHERE id = :id LIMIT 1'
        );
        $stmt->execute([':id' => $id]);
        $cli = $stmt->fetch();
        if (!$cli) {
            http_response_code(404);
            echo json_encode(["error" => "Cliente no encontrado"]);
            exit;
        }
        echo json_encode(["success" => true, "cliente" => $cli]);
        exit;
    }

    if ($accion === 'eliminar') {
        $id = (int)($_GET['id'] ?? 0);
        if ($id <= 0) {
            http_response_code(400);
            echo json_encode(["error" => "id requerido"]);
            exit;
        }
        $del = $pdo->prepare('DELETE FROM clientes WHERE id = :id');
        $del->execute([':id' => $id]);
        echo json_encode(["success" => true, "mensaje" => "Cliente eliminado"]);
        exit;
    }

    http_response_code(400);
    echo json_encode(["error" => "Acción no válida. Usa ?accion=listar|obtener|eliminar"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}