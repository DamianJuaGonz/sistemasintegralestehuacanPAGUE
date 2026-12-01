<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json; charset=utf-8");

$json = json_decode(file_get_contents("php://input"));
if (!$json || empty($json->email) || empty($json->password)) {
    http_response_code(400);
    exit(json_encode(["error" => "Faltan credenciales"]));
}

$bd = include_once "bd.php";
$sentencia = $bd->prepare("SELECT id, nombre, email, edad, password_hash FROM usuarios WHERE email = ?");
$sentencia->execute([$json->email]);
$usuario = $sentencia->fetchObject();

if (!$usuario || !password_verify($json->password, $usuario->password_hash)) {
    http_response_code(401);
    exit(json_encode(["error" => "Credenciales inválidas"]));
}

unset($usuario->password_hash);
echo json_encode($usuario);