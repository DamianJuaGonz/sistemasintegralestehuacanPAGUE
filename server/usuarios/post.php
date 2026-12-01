<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json; charset=utf-8");

header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Headers: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}


$json = json_decode(file_get_contents("php://input"));
if (!$json || empty($json->nombre) || empty($json->email) || empty($json->password)) {
    http_response_code(400);
    exit(json_encode(["error" => "Faltan nombre, email o password"]));
}

if (!filter_var($json->email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    exit(json_encode(["error" => "Email inválido"]));
}

$bd = include_once "bd.php";

try {
    $sentencia = $bd->prepare(
        "INSERT INTO usuarios(nombre, email, password_hash, edad) VALUES (?,?,?,?)"
    );
    $resultado = $sentencia->execute([
        $json->nombre,
        $json->email,
        password_hash($json->password, PASSWORD_DEFAULT),
        $json->edad ?? null,
    ]);

    http_response_code(201);
    echo json_encode([
        "resultado" => $resultado,
        "id" => $bd->lastInsertId(),
    ]);
} catch (PDOException $e) {
    // 23000 = violación de UNIQUE (email duplicado)
    if ($e->getCode() === "23000") {
        http_response_code(409);
        exit(json_encode(["error" => "El email ya está registrado"]));
    }
    http_response_code(500);
    exit(json_encode(["error" => "Error al crear usuario"]));
}