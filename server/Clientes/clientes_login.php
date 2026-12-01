<?php
require __DIR__ . '/conexion.php';   // headers CORS + OPTIONS
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit;
}

$input      = json_decode(file_get_contents('php://input'), true);
$correo     = trim($input['correo_contacto'] ?? '');
$contrasena = trim($input['contrasena']      ?? '');

if ($correo === '' || $contrasena === '') {
    http_response_code(400);
    echo json_encode(["error" => "correo_contacto y contrasena son obligatorios"]);
    exit;
}

try {
    $pdo  = require __DIR__ . '/conexion.php';
    $stmt = $pdo->prepare(
        'SELECT id, nombre, correo_contacto, contrasena
           FROM clientes WHERE correo_contacto = :c LIMIT 1'
    );
    $stmt->execute([':c' => $correo]);
    $cli = $stmt->fetch();

    if (!$cli || !password_verify($contrasena, $cli['contrasena'])) {
        http_response_code(401);
        echo json_encode(["error" => "Credenciales incorrectas"]);
        exit;
    }

    $token = bin2hex(random_bytes(32));

    $_SESSION['cliente_id']    = $cli['id'];
    $_SESSION['cliente_token'] = $token;

    unset($cli['contrasena']);

    echo json_encode([
        "success" => true,
        "token"   => $token,
        "cliente" => $cli
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}