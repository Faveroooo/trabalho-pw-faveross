-- =====================================================================
-- FaveroSS - Futebol | Script MySQL
-- Integra os 2 formulários do site:
--   1) Cadastro/Login do torcedor  (#form-cadastro: nome, email, senha)
--   2) Mural da Corneta            (#caixa-envio-corneta: pergunta/mensagem)
-- Compatível com MySQL 8.0+ (também funciona no MariaDB 10.5+)
-- =====================================================================

DROP DATABASE IF EXISTS favero_ss;

CREATE DATABASE favero_ss
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE favero_ss;

-- ---------------------------------------------------------------------
-- TABELA 1: torcedores  (Formulário 1 - Cadastro / Login)
-- ---------------------------------------------------------------------
-- IMPORTANTE: nunca grave a senha em texto puro. O back-end (PHP, Node...)
-- deve gerar o hash antes do INSERT:
--   PHP:  password_hash($senha, PASSWORD_DEFAULT)
--   Node: bcrypt.hash(senha, 10)
-- A coluna senha_hash comporta hashes bcrypt/argon2 (até 255 caracteres).
-- ---------------------------------------------------------------------
CREATE TABLE torcedores (
    id             INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    nome           VARCHAR(60)   NOT NULL,                -- nome ou apelido exibido no mural
    email          VARCHAR(150)  NOT NULL,                -- obrigatório e único
    senha_hash     VARCHAR(255)  NOT NULL,                -- hash da senha (mín. 6 caracteres validado no front/back)
    criado_em      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    atualizado_em  DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_torcedores_email (email),
    CONSTRAINT ck_torcedores_nome  CHECK (CHAR_LENGTH(TRIM(nome)) > 0),
    CONSTRAINT ck_torcedores_email CHECK (email LIKE '%_@_%._%')
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- TABELA 2: cornetas  (Formulário 2 - Mural da Corneta / Comentários)
-- ---------------------------------------------------------------------
-- tipo: o mural tem dois botões no site:
--   'corneta' -> botão "Cornetar! 📢"
--   'ia'      -> botão "Perguntar pra IA 🤖"
-- nome_torcedor é guardado junto (cópia do nome no momento da postagem),
-- assim o histórico do mural continua correto mesmo se o torcedor mudar de apelido.
-- ---------------------------------------------------------------------
CREATE TABLE cornetas (
    id             INT UNSIGNED  NOT NULL AUTO_INCREMENT,
    torcedor_id    INT UNSIGNED  NOT NULL,
    nome_torcedor  VARCHAR(60)   NOT NULL,
    mensagem       TEXT          NOT NULL,
    tipo           ENUM('corneta','ia') NOT NULL DEFAULT 'corneta',
    criado_em      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_cornetas_torcedor (torcedor_id),
    KEY idx_cornetas_criado_em (criado_em),
    CONSTRAINT fk_cornetas_torcedor
        FOREIGN KEY (torcedor_id) REFERENCES torcedores (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,
    CONSTRAINT ck_cornetas_mensagem CHECK (CHAR_LENGTH(TRIM(mensagem)) > 0)
) ENGINE=InnoDB;

-- ---------------------------------------------------------------------
-- VIEW: mural pronto para exibir na página (mais recentes primeiro)
-- ---------------------------------------------------------------------
CREATE VIEW vw_mural AS
SELECT c.id,
       c.nome_torcedor,
       c.mensagem,
       c.tipo,
       c.criado_em
FROM cornetas c
ORDER BY c.criado_em DESC;

-- ---------------------------------------------------------------------
-- DADOS DE EXEMPLO (apenas para teste - remova em produção)
-- Os hashes abaixo são fictícios; gere os reais pelo back-end.
-- ---------------------------------------------------------------------
INSERT INTO torcedores (nome, email, senha_hash) VALUES
('Torcedor Raiz', 'raiz@exemplo.com',  '$2y$10$EXEMPLOHASHFICTICIOnaoUSARemPRODUCAO000000000000000001'),
('Craque do Bairro', 'craque@exemplo.com', '$2y$10$EXEMPLOHASHFICTICIOnaoUSARemPRODUCAO000000000000000002');

INSERT INTO cornetas (torcedor_id, nome_torcedor, mensagem, tipo) VALUES
(1, 'Torcedor Raiz',     'Harry Kane merece a Bola de Ouro!', 'corneta'),
(2, 'Craque do Bairro',  'Quem é o melhor da Champions hoje?', 'ia'),
(1, 'Torcedor Raiz',     'Aquela bicicleta do CR7 é eterna.',  'corneta');

-- ---------------------------------------------------------------------
-- CONSULTAS ÚTEIS (use com prepared statements no back-end)
-- ---------------------------------------------------------------------
-- Cadastro (Formulário 1):
--   INSERT INTO torcedores (nome, email, senha_hash) VALUES (?, ?, ?);
--
-- Login (buscar o hash e comparar com password_verify / bcrypt.compare):
--   SELECT id, nome, senha_hash FROM torcedores WHERE email = ?;
--
-- Postar no mural (Formulário 2):
--   INSERT INTO cornetas (torcedor_id, nome_torcedor, mensagem, tipo) VALUES (?, ?, ?, ?);
--
-- Listar o mural (últimas 50):
--   SELECT * FROM vw_mural LIMIT 50;
--
-- Mensagens de um torcedor:
--   SELECT mensagem, tipo, criado_em FROM cornetas WHERE torcedor_id = ? ORDER BY criado_em DESC;
