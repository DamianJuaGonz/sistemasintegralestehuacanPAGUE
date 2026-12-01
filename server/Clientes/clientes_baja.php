<?php
require __DIR__ . '/conexion.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE' && $_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit;
}

$headers = function_exists('getallheaders') ? getallheaders() : [];
$auth    = $headers['Authorization'] ?? $headers['authorization'] ?? '';
$token   = trim(str_replace('Bearer', '', $auth));

if ($token === ''
    || !isset($_SESSION['cliente_token'], $_SESSION['cliente_id'])
    || !hash_equals($_SESSION['cliente_token'], $token)) {
    http_response_code(401);
    echo json_encode(["error" => "No autorizado"]);
    exit;
}

$in           = json_decode(file_get_contents('php://input'), true) ?? [];
$contrasena   = $in['contrasena'] ?? '';

try {
    $pdo  = require __DIR__ . '/conexion.php';
    $stmt = $pdo->prepare('SELECT contrasena FROM clientes WHERE id = :id');
    $stmt->execute([':id' => $_SESSION['cliente_id']]);
    $row  = $stmt->fetch();

    if (!$row || !password_verify($contrasena, $row['contrasena'])) {
        http_response_code(401);
        echo json_encode(["error" => "Contraseña incorrecta"]);
        exit;
    }

    $del = $pdo->prepare('DELETE FROM clientes WHERE id = :id');
    $del->execute([':id' => $_SESSION['cliente_id']]);

    session_destroy();

    echo json_encode(["success" => true, "mensaje" => "Cuenta eliminada"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}