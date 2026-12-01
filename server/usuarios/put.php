 
<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Access-Control-Allow-Methods: PUT, OPTIONS");
header("Access-Control-Allow-Headers: *");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    exit;
}
if ($_SERVER["REQUEST_METHOD"] !== "PUT") {
    http_response_code(405);
    exit(json_encode(["error" => "Solo se permite PUT"]));
}

$json = json_decode(file_get_contents("php://input"));
if (!$json || empty($json->id)) {
    http_response_code(400);
    exit(json_encode(["error" => "Falta el id"]));
}

$bd = include_once "bd.php";

// Construye dinámicamente para no sobreescribir el password si no se envía
$campos = [];
$valores = [];

if (isset($json->nombre)) { $campos[] = "nombre = ?"; $valores[] = $json->nombre; }
if (isset($json->email))  { $campos[] = "email = ?";  $valores[] = $json->email; }
if (isset($json->edad))   { $campos[] = "edad = ?";   $valores[] = $json->edad; }
if (!empty($json->password)) {
    $campos[] = "password_hash = ?";
    $valores[] = password_hash($json->password, PASSWORD_DEFAULT);
}

if (empty($campos)) {
    http_response_code(400);
    exit(json_encode(["error" => "Nada que actualizar"]));
}

$valores[] = $json->id;
$sentencia = $bd->prepare("UPDATE usuarios SET " . implode(", ", $campos) . " WHERE id = ?");
$resultado = $sentencia->execute($valores);

echo json_encode(["resultado" => $resultado]);