
<?php
header("Access-Control-Allow-Origin: http://localhost:4200");
header("Content-Type: application/json; charset=utf-8");

$bd = include_once "bd.php";
$sentencia = $bd->query("SELECT id, nombre, email, edad, created_at FROM usuarios");
$usuarios = $sentencia->fetchAll(PDO::FETCH_OBJ);
echo json_encode($usuarios);