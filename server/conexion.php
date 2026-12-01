<?php
// conexion.php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Access-Control-Max-Age: 86400'); // cachea el preflight 24h

// Responde al preflight ANTES de cualquier otra cosa
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$contraseña = "SDgF4p5DuKZBKce";
$usuario    = "u257069437_UserPrueba";
$nombre_bd  = "u257069437_Prueba1";

try {
    return new PDO(
        'mysql:host=srv2039.hstgr.io;dbname=' . $nombre_bd . ';charset=utf8mb4',
        $usuario,
        $contraseña,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Error de BD: " . $e->getMessage()]);
    exit;
}