<?php
/*

    Programado por Luis Cabrera Benito 
  ____          _____               _ _           _       
 |  _ \        |  __ \             (_) |         | |      
 | |_) |_   _  | |__) |_ _ _ __ _____| |__  _   _| |_ ___ 
 |  _ <| | | | |  ___/ _` | '__|_  / | '_ \| | | | __/ _ \
 | |_) | |_| | | |  | (_| | |   / /| | |_) | |_| | ||  __/
 |____/ \__, | |_|   \__,_|_|  /___|_|_.__/ \__, |\__\___|
         __/ |                               __/ |        
        |___/                               |___/         
    
    
    Blog:       https://parzibyte.me/blog
    Ayuda:      https://parzibyte.me/blog/contrataciones-ayuda/
    Contacto:   https://parzibyte.me/blog/contacto/
*/ 
?>
<?php
$contraseña = "SDgF4p5DuKZBKce";
$usuario = "u257069437_UserPrueba";
$nombre_base_de_datos = "u257069437_Prueba1";

try {
    return new PDO(
        'mysql:host=srv2039.hstgr.io;dbname=' . $nombre_base_de_datos . ';charset=utf8mb4',
        $usuario,
        $contraseña,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => "Error de BD: " . $e->getMessage()]);
    exit;
}