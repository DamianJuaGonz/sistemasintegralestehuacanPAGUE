<?php
// login.php - POST { gmail, contrasena }
require __DIR__ . '/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$gmail      = trim($input['gmail']      ?? '');
$contrasena = trim($input['contrasena'] ?? '');

if ($gmail === '' || $contrasena === '') {
    http_response_code(400);
    echo json_encode(["error" => "gmail y contrasena son obligatorios"]);
    exit;
}

try {
    $pdo = require __DIR__ . '/conexion.php';

    $stmt = $pdo->prepare(
        'SELECT id, nombre, gmail, contrasena FROM login_admin WHERE gmail = :gmail LIMIT 1'
    );
    $stmt->execute([':gmail' => $gmail]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($contrasena, $user['contrasena'])) {
        http_response_code(401);
        echo json_encode(["error" => "Credenciales incorrectas"]);
        exit;
    }

    // Token simple (para pruebas). En producción usa JWT.
    $token = bin2hex(random_bytes(32));

    session_start();
    $_SESSION['admin_id']  = $user['id'];
    $_SESSION['admin_token'] = $token;

    unset($user['contrasena']);

    echo json_encode([
        "success" => true,
        "token"   => $token,
        "user"    => $user
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}