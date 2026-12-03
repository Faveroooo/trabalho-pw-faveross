
<?php
require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    responder([
        'sucesso' => false,
        'mensagem' => 'Método não permitido.'
    ], 405);
}

$dados = lerJson();

$nome = trim((string)($dados['nome'] ?? ''));
$email = strtolower(trim((string)($dados['email'] ?? '')));
$senha = (string)($dados['senha'] ?? '');

if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($senha) < 6 || $nome === '') {
    responder([
        'sucesso' => false,
        'mensagem' => 'Informe nome, e-mail válido e senha com pelo menos 6 caracteres.'
    ], 422);
}

try {
    $pdo = conectarBanco();

    $consulta = $pdo->prepare(
        'SELECT id, nome, email, senha_hash
         FROM torcedores
         WHERE email = ?
         LIMIT 1'
    );

    $consulta->execute([$email]);
    $torcedor = $consulta->fetch();

    if ($torcedor) {
        if (!password_verify($senha, $torcedor['senha_hash'])) {
            responder([
                'sucesso' => false,
                'mensagem' => 'Esse e-mail já está cadastrado, mas a senha está incorreta.'
            ], 401);
        }

        $id = (int)$torcedor['id'];
        $nomeFinal = $torcedor['nome'];
        $emailFinal = $torcedor['email'];
        $mensagem = 'Login realizado com sucesso!';

    } else {
        if (mb_strlen($nome, 'UTF-8') > 60) {
            responder([
                'sucesso' => false,
                'mensagem' => 'O nome deve ter no máximo 60 caracteres.'
            ], 422);
        }

        $hash = password_hash($senha, PASSWORD_DEFAULT);

        $inserir = $pdo->prepare(
            'INSERT INTO torcedores (nome, email, senha_hash)
             VALUES (?, ?, ?)'
        );

        $inserir->execute([$nome, $email, $hash]);

        $id = (int)$pdo->lastInsertId();
        $nomeFinal = $nome;
        $emailFinal = $email;
        $mensagem = 'Cadastro realizado com sucesso!';
    }

    session_regenerate_id(true);

    $_SESSION['torcedor'] = [
        'id' => $id,
        'nome' => $nomeFinal,
        'email' => $emailFinal
    ];

    responder([
        'sucesso' => true,
        'mensagem' => $mensagem,
        'torcedor' => $_SESSION['torcedor']
    ]);

} catch (Throwable $e) {
    error_log('FaveroSS auth: ' . $e->getMessage());

    responder([
        'sucesso' => false,
        'mensagem' => 'Erro: ' . $e->getMessage()
    ], 500);
}
