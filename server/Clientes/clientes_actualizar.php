<?php
require __DIR__ . '/conexion.php';
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'PUT' && $_SERVER['REQUEST_METHOD'] !== 'POST') {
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

$in = json_decode(file_get_contents('php://input'), true) ?? [];

$permitidos = [
    'nombre','telefono','empresa','razon_social','rfc','cfdi',
    'cp_fiscal','regimen_fiscal','direccion_fiscal',
    'correo_facturacion','correo_contacto'
];

$sets   = [];
$params = [':id' => $_SESSION['cliente_id']];

foreach ($permitidos as $campo) {
    if (array_key_exists($campo, $in)) {
        $sets[]                = "$campo = :$campo";
        $params[":$campo"]     = $in[$campo];
    }
}

if (!$sets) {
    http_response_code(400);
    echo json_encode(["error" => "Nada que actualizar"]);
    exit;
}

// Si cambia correo_contacto, validar que no exista en otro
if (isset($in['correo_contacto'])) {
    if (!filter_var($in['correo_contacto'], FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["error" => "correo_contacto inválido"]);
        exit;
    }
    $chk = $pdo = require __DIR__ . '/conexion.php';
    $dup = $pdo->prepare('SELECT id FROM clientes WHERE correo_contacto = :c AND id <> :id');
    $dup->execute([':c' => $in['correo_contacto'], ':id' => $_SESSION['cliente_id']]);
    if ($dup->fetch()) {
        http_response_code(409);
        echo json_encode(["error" => "Ese correo ya está en uso"]);
        exit;
    }
}

try {
    $pdo  = require __DIR__ . '/conexion.php';
    $sql  = 'UPDATE clientes SET ' . implode(', ', $sets) . ' WHERE id = :id';
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);

    echo json_encode(["success" => true, "mensaje" => "Datos actualizados"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}