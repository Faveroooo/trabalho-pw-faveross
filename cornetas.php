<?php
require_once __DIR__ . '/config.php';
exigirLogin();

try {
    $pdo = conectarBanco();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $consulta = $pdo->query(
            'SELECT id, torcedor_id, nome_torcedor, mensagem, tipo, criado_em
             FROM cornetas
             ORDER BY criado_em DESC, id DESC
             LIMIT 100'
        );
        responder(['sucesso' => true, 'mensagens' => $consulta->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        responder(['sucesso' => false, 'mensagem' => 'Método não permitido.'], 405);
    }

    $dados = lerJson();
    $mensagem = trim((string)($dados['mensagem'] ?? ''));
    $tipo = (string)($dados['tipo'] ?? 'corneta');

    if ($mensagem === '' || mb_strlen($mensagem, 'UTF-8') > 2000) {
        responder(['sucesso' => false, 'mensagem' => 'A mensagem deve ter entre 1 e 2000 caracteres.'], 422);
    }

    if (!in_array($tipo, ['corneta', 'ia'], true)) {
        $tipo = 'corneta';
    }

    $torcedor = $_SESSION['torcedor'];
    $inserir = $pdo->prepare(
        'INSERT INTO cornetas (torcedor_id, nome_torcedor, mensagem, tipo)
         VALUES (?, ?, ?, ?)'
    );
    $inserir->execute([
        (int)$torcedor['id'],
        $torcedor['nome'],
        $mensagem,
        $tipo
    ]);

    responder([
        'sucesso' => true,
        'mensagemSalva' => [
            'id' => (int)$pdo->lastInsertId(),
            'torcedor_id' => (int)$torcedor['id'],
            'nome_torcedor' => $torcedor['nome'],
            'mensagem' => $mensagem,
            'tipo' => $tipo,
            'criado_em' => date('Y-m-d H:i:s')
        ]
    ], 201);
} catch (PDOException $e) {
    error_log('FaveroSS cornetas: ' . $e->getMessage());
    responder(['sucesso' => false, 'mensagem' => 'Não foi possível acessar o mural no banco de dados.'], 500);
}
