
<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Methods: DELETE, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}
if ($_SERVER["REQUEST_METHOD"] !== "DELETE") {
    http_response_code(405);
    exit(json_encode(["error" => "Solo se permite DELETE"]));
}
if (empty($_GET["idUsuario"])) {
    http_response_code(400);
    exit(json_encode(["error" => "No hay id de usuario"]));
}

$bd = include_once "bd.php";
$sentencia = $bd->prepare("DELETE FROM usuarios WHERE id = ?");
$resultado = $sentencia->execute([$_GET["idUsuario"]]);

echo json_encode(["resultado" => $resultado]);
