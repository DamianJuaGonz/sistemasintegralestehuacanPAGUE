<?php
require __DIR__ . '/conexion.php';
session_start();

$headers = function_exists('getallheaders') ? getallheaders() : [];
$auth    = $headers['Authorization'] ?? $headers['authorization'] ?? ($_GET['token'] ?? '');
$token   = trim(str_replace('Bearer', '', $auth));

if ($token === ''
    || !isset($_SESSION['cliente_token'], $_SESSION['cliente_id'])
    || !hash_equals($_SESSION['cliente_token'], $token)) {
    http_response_code(401);
    echo json_encode(["error" => "No autorizado"]);
    exit;
}

try {
    $pdo  = require __DIR__ . '/conexion.php';
    $stmt = $pdo->prepare(
        'SELECT id, nombre, telefono, empresa, razon_social, rfc, cfdi,
                cp_fiscal, regimen_fiscal, direccion_fiscal,
                correo_facturacion, correo_contacto, fecha_registro, hora_registro
           FROM clientes WHERE id = :id LIMIT 1'
    );
    $stmt->execute([':id' => $_SESSION['cliente_id']]);
    $cli = $stmt->fetch();

    if (!$cli) {
        http_response_code(404);
        echo json_encode(["error" => "Cliente no encontrado"]);
        exit;
    }

    echo json_encode(["success" => true, "cliente" => $cli]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}