<?php
// perfil.php
require __DIR__ . '/conexion.php';

session_start();

/* =========================================================
   🔧 BLOQUE DE VALIDACIÓN — COMENTADO TEMPORALMENTE EN PRUEBAS
   🔓 Restaurar antes de subir a producción
   =========================================================
$headers = function_exists('getallheaders') ? getallheaders() : [];
$auth    = $headers['Authorization'] ?? $headers['authorization'] ?? ($_GET['token'] ?? '');
$token   = trim(str_replace('Bearer', '', $auth));

if ($token === ''
    || !isset($_SESSION['admin_token'])
    || !hash_equals($_SESSION['admin_token'], $token)) {
    http_response_code(401);
    echo json_encode(["error" => "No autorizado"]);
    exit;
}
========================================================= */

// 🔧 PRUEBAS: tomamos el admin_id de la sesión o, si no hay, del primer admin
$admin_id = $_SESSION['admin_id'] ?? null;

try {
    $pdo = require __DIR__ . '/conexion.php';

    if ($admin_id) {
        $stmt = $pdo->prepare('SELECT id, nombre, gmail FROM login_admin WHERE id = :id LIMIT 1');
        $stmt->execute([':id' => $admin_id]);
    } else {
        // 🔧 PRUEBAS: sin sesión, devolvemos el primer admin (solo para no romper el dashboard)
        $stmt = $pdo->query('SELECT id, nombre, gmail FROM login_admin ORDER BY id LIMIT 1');
    }

    $user = $stmt->fetch();

    /*echo json_encode([
        "success"  => true,
        "mensaje"  => "Bienvenido (MODO PRUEBAS - sin validar token)",
        "admin_id" => $user['id'] ?? null,
        "user"     => $user ?: null,
    ]);*/
    echo json_encode(["Modo pruebas"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}