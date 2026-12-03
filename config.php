<?php
// Dados de conexão do banco FaveroSS no InfinityFree.
// Preencha DB_PASS com a senha do MySQL no painel do InfinityFree.
// Não publique este arquivo com a senha real em repositórios públicos.

define('DB_HOST', 'sql203.infinityfree.com');
define('DB_NAME', 'if0_43518240_faveross');
define('DB_USER', 'if0_43518240');
define('DB_PASS', 'newaccount2222');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function conectarBanco(): PDO {
    $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';

    return new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false
    ]);
}

function responder(array $dados, int $status = 200): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

function lerJson(): array {
    $dados = json_decode(file_get_contents('php://input'), true);
    return is_array($dados) ? $dados : [];
}

function exigirLogin(): void {
    if (empty($_SESSION['torcedor'])) {
        responder(['sucesso' => false, 'mensagem' => 'Faça login para continuar.'], 401);
    }
}
