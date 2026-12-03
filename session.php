<?php
require_once __DIR__ . '/config.php';

if (empty($_SESSION['torcedor'])) {
    responder(['sucesso' => true, 'logado' => false, 'torcedor' => null]);
}

responder(['sucesso' => true, 'logado' => true, 'torcedor' => $_SESSION['torcedor']]);
