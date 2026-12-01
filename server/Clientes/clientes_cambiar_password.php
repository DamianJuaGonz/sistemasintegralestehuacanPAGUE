<?php
require __DIR__ . '/conexion.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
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
$actual       = $in['actual']       ?? '';
$nueva        = $in['nueva']        ?? '';
$confirmacion = $in['confirmacion'] ?? '';

if ($actual === '' || strlen($nueva) < 8) {
    http_response_code(400);
    echo json_encode(["error" => "La nueva contraseña debe tener al menos 8 caracteres"]);
    exit;
}
if ($nueva !== $confirmacion) {
    http_response_code(400);
    echo json_encode(["error" => "La confirmación no coincide"]);
    exit;
}

try {
    $pdo  = require __DIR__ . '/conexion.php';
    $stmt = $pdo->prepare('SELECT contrasena FROM clientes WHERE id = :id');
    $stmt->execute([':id' => $_SESSION['cliente_id']]);
    $row  = $stmt->fetch();

    if (!$row || !password_verify($actual, $row['contrasena'])) {
        http_response_code(401);
        echo json_encode(["error" => "Contraseña actual incorrecta"]);
        exit;
    }

    $hash = password_hash($nueva, PASSWORD_BCRYPT, ['cost' => 12]);
    $upd  = $pdo->prepare('UPDATE clientes SET contrasena = :p WHERE id = :id');
    $upd->execute([':p' => $hash, ':id' => $_SESSION['cliente_id']]);

    echo json_encode(["success" => true, "mensaje" => "Contraseña actualizada"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}