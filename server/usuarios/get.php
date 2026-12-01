<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=utf-8");

if (empty($_GET["idUsuario"])) {
    http_response_code(400);
    exit(json_encode(["error" => "No hay id de usuario"]));
}

$idUsuario = $_GET["idUsuario"];
$bd = include_once "bd.php";
$sentencia = $bd->prepare("SELECT id, nombre, email, edad, created_at FROM usuarios WHERE id = ?");
$sentencia->execute([$idUsuario]);
$usuario = $sentencia->fetchObject();

if (!$usuario) {
    http_response_code(404);
    exit(json_encode(["error" => "Usuario no encontrado"]));
}
echo json_encode($usuario);