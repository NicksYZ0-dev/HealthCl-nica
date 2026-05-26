-- MySQL dump 10.13  Distrib 8.0.36, for Win64 (x86_64)
--
-- Host: 172.16.78.53    Database: helpclinica
-- ------------------------------------------------------
-- Server version	8.0.37

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `agendamentos`
--

DROP TABLE IF EXISTS `agendamentos`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `agendamentos` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) NOT NULL,
  `cpf` varchar(14) NOT NULL,
  `telefone` varchar(20) NOT NULL,
  `data_consulta` date NOT NULL,
  `descricao` text NOT NULL,
  `data_criacao` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `horaria_consulta` time NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `agendamentos`
--

LOCK TABLES `agendamentos` WRITE;
/*!40000 ALTER TABLE `agendamentos` DISABLE KEYS */;
INSERT INTO `agendamentos` VALUES (1,'nicolascalore@gmail.com','123.456.789-10','(55) 12345-6789','2026-05-30','dor de barriga','2026-05-26 12:58:05','15:00:00'),(2,'nicolascalore@gmail.com','123.456.789-10','(55) 12345-6789','2026-05-29','ddddd','2026-05-26 13:50:30','16:00:00'),(3,'nicolascalore@gmail.com','123.456.789-10','(55) 12345-6789','2026-05-29','ddddd','2026-05-26 13:51:22','13:00:00');
/*!40000 ALTER TABLE `agendamentos` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `resposta`
--

DROP TABLE IF EXISTS `resposta`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `resposta` (
  `id` int NOT NULL AUTO_INCREMENT,
  `mensagem` text,
  `usuarios_id` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `fk_resposta_usuarios_idx` (`usuarios_id`),
  CONSTRAINT `fk_resposta_usuarios` FOREIGN KEY (`usuarios_id`) REFERENCES `usuarios` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `resposta`
--

LOCK TABLES `resposta` WRITE;
/*!40000 ALTER TABLE `resposta` DISABLE KEYS */;
INSERT INTO `resposta` VALUES (1,'Você está Doente',3);
/*!40000 ALTER TABLE `resposta` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `login` varchar(255) NOT NULL,
  `senha` varchar(255) NOT NULL,
  `perfil` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `login_UNIQUE` (`login`)
) ENGINE=InnoDB AUTO_INCREMENT=55 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'1','$2b$10$/GebQJn1TjFKYEsAic88luCkewVRtbgiP3DVdsX86XA8SqHR0KJPi','Gerente'),(9,'11111','$2b$10$GLTZHNzuy6XcQHpGwiRIrOCpMrHeqpv1i6COxV9gHxHugW3R2avuK','Médico'),(10,'3213131','$2b$10$UeK232SlXjlJup.Gdjm0tee99inVq8HKSmevuXcRzVUQSd42cJ4cm','Secretária'),(11,'2312323','$2b$10$V7Ig.a5X7LED3iKtTXZZwutjYaCQyIgJhuTpJlFcNTY2CoFbgSoK.','Médico'),(12,'joaquim11','$2b$10$AW/uz/j54o.N6mldy.w/c.L3PFoPExhlDB0wEnOqHhL.UUAVW0LKS','Gerente'),(16,'11212','$2b$10$RnykzfYkPIhfoC09Owj7peXB1hr/wekQduuWf3XYA3OwjXsH1RvjW','Gerente'),(20,'111111','$2b$10$68DhRFpX1FBjhSJiGo6fvuFMi4sVli9vZn.5g6ZkKC66UGa6XGgm6','Gerente'),(22,'111','$2b$10$LL4/SSzoU1EXrOwjDE2/3Og2a67nFOoclKKGdueCKOjA1.BvIJbB.','Gerente'),(24,'222','$2b$10$tM5a4YE4ChwgoL57kVqD6uB.9JG5Rvu766Cl0UTMqKEC0vTZtfr8i','Secretária'),(33,'joaquim12','$2b$10$E9T6QknVrqeo0w1XQCRe0uAOTtXsFctq/rCwMkshKvvHYPn58kXPW','Gerente'),(45,'2221','$2b$10$TYEPyWgXUaZzP57YQZTh/.ELDoPGg2WY7ICPL0ZG/IDoXBaqih2gO','Gerente'),(47,'22222','$2b$10$2WLd7YtRh0TNZezppkRdOuFP/X01.B9ihCWUnshIkYjeIWvUVOa/i','Gerente'),(50,'medico','$2b$10$rar5ayQPGBm9B8jT/4KxiuteQCFTAXpkrIXEw5ADJopQg1z63Iphy','Médico'),(51,'secretaria','$2b$10$gX2SbjXYQxbwhkHUi9gYRus1UFtorAklba0zH8FDi5LLoXBV5zs1W','Secretária'),(52,'2','$2b$10$ZFZ2kEHWb3sA97HwgWxeBuG217H4Ku53NN9s63ecAlZ7p2zuJZjLG','Secretária'),(53,'3','$2b$10$PP9FytIg8Vfgz6kLIzy0sOfVRMQs5CnA6LR/2NomsQ2X9soS6J6hW','Médico'),(54,'12','$2b$10$QiynYYesPkBvRKpaHWo2K.jqzn32i4aDqBxcqbEfuyWqAkQQu5qSC','Gerente');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `usuarios`
--

DROP TABLE IF EXISTS `usuarios`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `usuarios` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nome` varchar(255) NOT NULL,
  `cpf` varchar(14) NOT NULL,
  `email` varchar(255) NOT NULL,
  `telefone` varchar(20) DEFAULT NULL,
  `senha` varchar(255) NOT NULL,
  `data_cadastro` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `cpf` (`cpf`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `usuarios`
--

LOCK TABLES `usuarios` WRITE;
/*!40000 ALTER TABLE `usuarios` DISABLE KEYS */;
INSERT INTO `usuarios` VALUES (1,'admin','123.456.789-01','admin@gmail.com','(55) 12345-6789','$2b$10$20qTRP/50wut9nf5YwsxWe1oPhVUSz9Yk5m1WfHZXyNPAtKn6in9K','2026-05-19 14:03:52'),(3,'Nicolas Calore','123.456.789-10','nicolascalore@gmail.com','(55) 12345-6789','$2b$10$Is/cfeeWRatDXJTNVrSSVuM8dTaCJMniPH6C6nDO21EnqDExsaRtK','2026-05-19 14:05:03'),(4,'nata Noronha','701.013.256-80','natanoronha0@gmail.com','(35) 98899-7578','$2b$10$3V0goIFib8jso.ZMx0GdSOgihfop81V97MRu24qudC95WijVQIu2q','2026-05-19 14:07:54'),(5,'Oreo','423.324.343-65','jockanim360@gmail.com','(76) 56543-4525','$2b$10$oIqyR5TQdtLwaAdA6O6xwuxYGuardT1jTlzcdrlCop./iutQ5vmJq','2026-05-19 14:07:57');
/*!40000 ALTER TABLE `usuarios` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-26 11:07:05
