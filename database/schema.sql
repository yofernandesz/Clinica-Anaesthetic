-- Estrutura do banco para uma instalação local vazia.
CREATE DATABASE IF NOT EXISTS `clinica_anaesthetic`
  CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE `clinica_anaesthetic`;

SET @previous_foreign_key_checks = @@FOREIGN_KEY_CHECKS;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `agendamentos` (
  `id_agendamento` int NOT NULL AUTO_INCREMENT,
  `id_cliente` int NOT NULL,
  `id_procedimento` int NOT NULL,
  `id_profissional` int NOT NULL,
  `id_sala` int NOT NULL,
  `data_hora_agendamento` datetime NOT NULL,
  `status_agendamento` enum('Agendado','Confirmado','Realizado','Cancelado') CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Agendado',
  `observacoes` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `deletado` tinyint(1) DEFAULT '0',
  `data_exclusao` datetime DEFAULT NULL,
  `usuario_exclusao` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id_agendamento`),
  KEY `id_cliente` (`id_cliente`),
  KEY `id_procedimento` (`id_procedimento`),
  KEY `id_profissional` (`id_profissional`),
  KEY `id_sala` (`id_sala`),
  CONSTRAINT `agendamentos_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id_cliente`),
  CONSTRAINT `agendamentos_ibfk_2` FOREIGN KEY (`id_procedimento`) REFERENCES `procedimentos` (`id_procedimento`),
  CONSTRAINT `agendamentos_ibfk_3` FOREIGN KEY (`id_profissional`) REFERENCES `profissionais` (`id_profissional`),
  CONSTRAINT `agendamentos_ibfk_4` FOREIGN KEY (`id_sala`) REFERENCES `sala_cirurgica` (`id_sala`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `clientes` (
  `id_cliente` int NOT NULL AUTO_INCREMENT,
  `nome_completo` varchar(150) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `telefone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `data_nascimento` date NOT NULL,
  `data_cadastro` datetime DEFAULT CURRENT_TIMESTAMP,
  `deletado` tinyint(1) DEFAULT '0',
  `data_exclusao` datetime DEFAULT NULL,
  `usuario_exclusao` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id_cliente`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `log_agendamentos` (
  `id_log` int NOT NULL AUTO_INCREMENT,
  `id_agendamento` int DEFAULT NULL,
  `acao` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `data_hora` datetime DEFAULT CURRENT_TIMESTAMP,
  `observacao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id_log`),
  KEY `log_clientes_ibfk_1_idx` (`id_agendamento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `log_clientes` (
  `id_log` int NOT NULL AUTO_INCREMENT,
  `id_cliente` int DEFAULT NULL,
  `acao` varchar(50) DEFAULT NULL,
  `data_hora` datetime DEFAULT CURRENT_TIMESTAMP,
  `observacao` text,
  PRIMARY KEY (`id_log`),
  KEY `id_cliente` (`id_cliente`),
  CONSTRAINT `log_clientes_ibfk_1` FOREIGN KEY (`id_cliente`) REFERENCES `clientes` (`id_cliente`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `log_procedimentos` (
  `id_log` int NOT NULL AUTO_INCREMENT,
  `id_procedimento` int DEFAULT NULL,
  `acao` varchar(50) DEFAULT NULL,
  `data_hora` datetime DEFAULT CURRENT_TIMESTAMP,
  `observacao` text,
  PRIMARY KEY (`id_log`),
  KEY `id_procedimento` (`id_procedimento`),
  CONSTRAINT `log_procedimentos_ibfk_1` FOREIGN KEY (`id_procedimento`) REFERENCES `procedimentos` (`id_procedimento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `log_profissionais` (
  `id_log` int NOT NULL AUTO_INCREMENT,
  `id_profissional` int DEFAULT NULL,
  `acao` varchar(50) DEFAULT NULL,
  `data_hora` datetime DEFAULT CURRENT_TIMESTAMP,
  `observacao` text,
  PRIMARY KEY (`id_log`),
  KEY `id_profissional` (`id_profissional`),
  CONSTRAINT `log_profissionais_ibfk_1` FOREIGN KEY (`id_profissional`) REFERENCES `profissionais` (`id_profissional`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `log_salas` (
  `id_log` int NOT NULL AUTO_INCREMENT,
  `id_sala` int DEFAULT NULL,
  `acao` varchar(50) DEFAULT NULL,
  `data_hora` datetime DEFAULT NULL,
  `observacao` text,
  PRIMARY KEY (`id_log`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

CREATE TABLE IF NOT EXISTS `procedimentos` (
  `id_procedimento` int NOT NULL AUTO_INCREMENT,
  `nome_procedimento` varchar(70) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `descricao` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `duracao_min` int NOT NULL,
  `valor` decimal(10,2) NOT NULL,
  `deletado` tinyint(1) DEFAULT '0',
  `data_exclusao` datetime DEFAULT NULL,
  `usuario_exclusao` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id_procedimento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `profissionais` (
  `id_profissional` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(150) COLLATE utf8mb4_unicode_ci NOT NULL,
  `crm` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL,
  `especialidade` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `telefone` varchar(30) COLLATE utf8mb4_unicode_ci NOT NULL,
  `data_cadastro` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `deletado` tinyint(1) DEFAULT '0',
  `data_exclusao` datetime DEFAULT NULL,
  `usuario_exclusao` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id_profissional`),
  UNIQUE KEY `crm` (`crm`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sala_cirurgica` (
  `id_sala` int NOT NULL AUTO_INCREMENT,
  `identifica_sala` varchar(80) COLLATE utf8mb4_unicode_ci NOT NULL,
  `observacao` text COLLATE utf8mb4_unicode_ci,
  `disponivel` tinyint NOT NULL,
  `deletado` tinyint(1) DEFAULT '0',
  `data_exclusao` datetime DEFAULT NULL,
  `usuario_exclusao` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id_sala`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `usuarios` (
  `id_usuario` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefone` varchar(30) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `cont_login` int DEFAULT '0',
  `status` enum('ativo','bloqueado') DEFAULT 'ativo',
  `tipo` enum('usuario','admin') NOT NULL DEFAULT 'usuario',
  `ultimo_login` datetime DEFAULT NULL,
  PRIMARY KEY (`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

SET FOREIGN_KEY_CHECKS = @previous_foreign_key_checks;
