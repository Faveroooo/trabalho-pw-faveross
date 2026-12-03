<?php
require_once __DIR__ . '/config.php';

try {
    $pdo = conectarBanco();

    echo "CONEXÃO COM O BANCO FUNCIONANDO!";
} catch (PDOException $e) {
    echo "ERRO NA CONEXÃO: " . htmlspecialchars($e->getMessage());
}