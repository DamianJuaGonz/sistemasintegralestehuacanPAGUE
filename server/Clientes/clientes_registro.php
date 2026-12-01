<?php
require __DIR__ . '/conexion.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Método no permitido"]);
    exit;
}

$in = json_decode(file_get_contents('php://input'), true) ?? [];

$requeridos = ['nombre', 'correo_contacto', 'contrasena'];
foreach ($requeridos as $campo) {
    if (empty(trim($in[$campo] ?? ''))) {
        http_response_code(400);
        echo json_encode(["error" => "Falta el campo: $campo"]);
        exit;
    }
}

if (!filter_var($in['correo_contacto'], FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(["error" => "correo_contacto inválido"]);
    exit;
}

if (strlen($in['contrasena']) < 8) {
    http_response_code(400);
    echo json_encode(["error" => "La contraseña debe tener al menos 8 caracteres"]);
    exit;
}

try {
    $pdo = require __DIR__ . '/conexion.php';

    // ¿Ya existe?
    $chk = $pdo->prepare('SELECT id FROM clientes WHERE correo_contacto = :c');
    $chk->execute([':c' => $in['correo_contacto']]);
    if ($chk->fetch()) {
        http_response_code(409);
        echo json_encode(["error" => "Ese correo ya está registrado"]);
        exit;
    }

    $hash = password_hash($in['contrasena'], PASSWORD_BCRYPT, ['cost' => 12]);

    $stmt = $pdo->prepare(
        'INSERT INTO clientes
            (nombre, telefono, empresa, razon_social, rfc, cfdi,
             cp_fiscal, regimen_fiscal, direccion_fiscal,
             correo_facturacion, correo_contacto, contrasena,
             fecha_registro, hora_registro)
         VALUES
            (:nombre, :tel, :emp, :rs, :rfc, :cfdi,
             :cp, :reg, :dir,
             :cfac, :ccont, :pass,
             CURDATE(), CURTIME())'
    );

    $stmt->execute([
        ':nombre' => trim($in['nombre']),
        ':tel'    => $in['telefono']           ?? null,
        ':emp'    => $in['empresa']            ?? null,
        ':rs'     => $in['razon_social']       ?? null,
        ':rfc'    => $in['rfc']                ?? null,
        ':cfdi'   => $in['cfdi']               ?? null,
        ':cp'     => $in['cp_fiscal']          ?? null,
        ':reg'    => $in['regimen_fiscal']     ?? null,
        ':dir'    => $in['direccion_fiscal']   ?? null,
        ':cfac'   => $in['correo_facturacion'] ?? null,
        ':ccont'  => $in['correo_contacto'],
        ':pass'   => $hash,
    ]);

    echo json_encode([
        "success" => true,
        "id"      => (int)$pdo->lastInsertId(),
        "mensaje" => "Cliente registrado correctamente"
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}