CREATE DATABASE IF NOT EXISTS `inova_link` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `inova_link`;

DROP TABLE IF EXISTS `solicitacoes_exclusao`;
DROP TABLE IF EXISTS `preferencias`;
DROP TABLE IF EXISTS `cursos`;
DROP TABLE IF EXISTS `feedbacks`;
DROP TABLE IF EXISTS `mensagens`;
DROP TABLE IF EXISTS `comunicados`;
DROP TABLE IF EXISTS `usuarios`;

CREATE TABLE `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nome_usuario` varchar(120) NOT NULL,
  `email_usuario` varchar(160) NOT NULL,
  `senha_usuario` varchar(255) NOT NULL,
  `cargo_usuario` varchar(80) NOT NULL,
  `setor_usuario` varchar(80) NOT NULL,
  `nivel_acesso_usuario` varchar(30) NOT NULL DEFAULT 'colaborador',
  `status_usuario` tinyint NOT NULL DEFAULT 1,
  `criado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_usuario`),
  UNIQUE KEY `uk_usuario_email` (`email_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `comunicados` (
  `id_comunicado` int NOT NULL AUTO_INCREMENT,
  `titulo_comunicado` varchar(180) NOT NULL,
  `autor_comunicado` varchar(120) NOT NULL,
  `setor_comunicado` varchar(80) NOT NULL,
  `data_comunicado` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `categoria_comunicado` varchar(80) NOT NULL,
  `tipo_comunicado` varchar(30) NOT NULL DEFAULT 'info',
  `fixado_comunicado` tinyint NOT NULL DEFAULT 0,
  `conteudo_comunicado` text NOT NULL,
  `reacoes_comunicado` int NOT NULL DEFAULT 0,
  `comentarios_comunicado` int NOT NULL DEFAULT 0,
  `lido_comunicado` tinyint NOT NULL DEFAULT 0,
  `tag_comunicado` varchar(120) DEFAULT '',
  `status_comunicado` tinyint NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_comunicado`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `mensagens` (
  `id_mensagem` int NOT NULL AUTO_INCREMENT,
  `canal_id` int NOT NULL,
  `autor_mensagem` varchar(120) NOT NULL,
  `avatar_mensagem` varchar(4) NOT NULL,
  `texto_mensagem` text NOT NULL,
  `hora_mensagem` varchar(5) NOT NULL,
  `proprio_mensagem` tinyint NOT NULL DEFAULT 0,
  `status_mensagem` tinyint NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_mensagem`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `feedbacks` (
  `id_feedback` int NOT NULL AUTO_INCREMENT,
  `tipo_feedback` varchar(30) NOT NULL,
  `autor_feedback` varchar(120) NOT NULL,
  `avatar_feedback` varchar(4) NOT NULL,
  `data_feedback` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `categoria_feedback` varchar(80) NOT NULL,
  `texto_feedback` text NOT NULL,
  `nota_feedback` decimal(3,1) NOT NULL DEFAULT 4.0,
  `status_feedback` tinyint NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_feedback`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `cursos` (
  `id_curso` int NOT NULL AUTO_INCREMENT,
  `titulo_curso` varchar(180) NOT NULL,
  `categoria_curso` varchar(80) NOT NULL,
  `professor_curso` varchar(120) NOT NULL,
  `duracao_curso` varchar(30) NOT NULL,
  `alunos_curso` int NOT NULL DEFAULT 0,
  `nota_curso` decimal(3,1) NOT NULL DEFAULT 4.5,
  `progresso_curso` int NOT NULL DEFAULT 0,
  `imagem_curso` text NOT NULL,
  `certificado_curso` tinyint NOT NULL DEFAULT 0,
  `status_curso` tinyint NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_curso`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `preferencias` (
  `usuario_email` varchar(160) NOT NULL,
  `notificacoes_json` longtext NOT NULL,
  `atualizado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`usuario_email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `solicitacoes_exclusao` (
  `id_solicitacao` int NOT NULL AUTO_INCREMENT,
  `opcao_exclusao` varchar(30) NOT NULL,
  `motivo_exclusao` varchar(160) DEFAULT '',
  `feedback_exclusao` text,
  `confirmado_exclusao` tinyint NOT NULL DEFAULT 0,
  `criado_em` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_solicitacao`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `usuarios`
(`nome_usuario`, `email_usuario`, `senha_usuario`, `cargo_usuario`, `setor_usuario`, `nivel_acesso_usuario`)
VALUES
('Marcos Almeida', 'marcos.almeida@inovalink.com.br', 'senha-demo', 'Gerente de RH', 'Recursos Humanos', 'gestor');

INSERT INTO `comunicados`
(`titulo_comunicado`, `autor_comunicado`, `setor_comunicado`, `data_comunicado`, `categoria_comunicado`, `tipo_comunicado`, `fixado_comunicado`, `conteudo_comunicado`, `reacoes_comunicado`, `comentarios_comunicado`, `lido_comunicado`, `tag_comunicado`)
VALUES
('Ferias coletivas confirmadas - Julho 2026', 'Ana Beatriz Carvalho', 'RH', '2026-05-27 09:00:00', 'RH', 'importante', 1, 'Comunicamos que o periodo de ferias coletivas esta confirmado para os dias 14 a 28 de julho de 2026.', 47, 12, 0, '#rh #ferias'),
('Meta comercial Q2 superada em 118%', 'Roberto Nascimento', 'Comercial', '2026-05-26 16:20:00', 'Comercial', 'sucesso', 0, 'A equipe comercial encerrou o segundo trimestre com 118% da meta atingida.', 134, 28, 0, '#comercial #meta'),
('Atualizacao da politica de home office', 'Departamento de RH', 'RH', '2026-05-24 10:30:00', 'RH', 'info', 0, 'A partir de 1 de junho, o modelo hibrido sera revisado.', 89, 34, 1, '#rh #homeoffice'),
('Manutencao programada dos servidores - 31/mai', 'Equipe de TI', 'TI', '2026-05-23 11:00:00', 'TI', 'alerta', 0, 'Havera manutencao preventiva nos servidores no dia 31 de maio.', 15, 5, 1, '#ti #manutencao');

INSERT INTO `mensagens`
(`canal_id`, `autor_mensagem`, `avatar_mensagem`, `texto_mensagem`, `hora_mensagem`, `proprio_mensagem`)
VALUES
(1, 'Camila Torres', 'CT', 'Bom dia a todos! Reuniao do all hands hoje as 15h.', '08:03', 0),
(1, 'Rafael Lima', 'RL', 'Confirmado. Alguem sabe se havera gravacao?', '08:07', 0),
(1, 'Beatriz Costa', 'BC', 'Sim, vou gravar e deixar na Universidade.', '08:09', 0),
(1, 'Voce', 'MA', 'Perfeito, obrigado Beatriz.', '08:10', 1),
(2, 'Rafael Lima', 'RL', 'Time, fechamos mais 3 contratos esta semana.', '09:30', 0),
(3, 'Departamento RH', 'RH', 'Lembrete: avaliacoes vencem amanha as 23h59.', '07:00', 0);

INSERT INTO `feedbacks`
(`tipo_feedback`, `autor_feedback`, `avatar_feedback`, `data_feedback`, `categoria_feedback`, `texto_feedback`, `nota_feedback`)
VALUES
('recebido', 'Camila Torres', 'CT', '2026-05-15 12:00:00', 'Lideranca', 'Marcos demonstrou excelente capacidade de articulacao entre equipes.', 4.5),
('recebido', 'Roberto Nascimento', 'RN', '2026-05-03 12:00:00', 'Proatividade', 'Antecipou problemas no fluxo de aprovacao e propos uma solucao.', 5.0),
('enviado', 'Para: Rafael Lima', 'RL', '2026-04-28 12:00:00', 'Comunicacao', 'Rafael melhorou a clareza dos reportes semanais.', 4.0);

INSERT INTO `cursos`
(`titulo_curso`, `categoria_curso`, `professor_curso`, `duracao_curso`, `alunos_curso`, `nota_curso`, `progresso_curso`, `imagem_curso`, `certificado_curso`)
VALUES
('Lideranca Situacional na Pratica', 'Lideranca', 'Dra. Fernanda Rocha', '6h 30min', 284, 4.8, 65, 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=220&fit=crop&auto=format', 0),
('Comunicacao Nao-Violenta no Trabalho', 'Soft Skills', 'Prof. Carlos Menezes', '4h 15min', 512, 4.9, 100, 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=220&fit=crop&auto=format', 1),
('Excel Avancado para Gestores', 'Tecnico', 'Ana Paula Dias', '8h 00min', 431, 4.7, 0, 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=220&fit=crop&auto=format', 0),
('LGPD e Protecao de Dados Corporativos', 'Compliance', 'Dr. Rodrigo Pinheiro', '3h 45min', 678, 4.6, 0, 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&h=220&fit=crop&auto=format', 0),
('Gestao Agil com OKRs', 'Lideranca', 'Mariana Lima', '5h 20min', 198, 4.9, 30, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop&auto=format', 0),
('Onboarding Acelerado - Trilha RH', 'Onboarding', 'Equipe Inova Link', '2h 00min', 1043, 4.5, 100, 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=220&fit=crop&auto=format', 1);
