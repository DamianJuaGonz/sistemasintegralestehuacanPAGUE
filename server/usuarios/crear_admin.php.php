<?php
// hash.php - ejecútalo una sola vez desde el navegador o CLI para obtener el hash
echo password_hash('AdminSeguro_2026#!', PASSWORD_BCRYPT, ['cost' => 12]);