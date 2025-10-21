-- MySQL dump 10.13  Distrib 8.0.42, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: bbs_store
-- ------------------------------------------------------
-- Server version	5.5.5-10.4.32-MariaDB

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
-- Table structure for table `address`
--

DROP TABLE IF EXISTS `address`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `address` (
  `id` varchar(191) NOT NULL,
  `userId` varchar(191) NOT NULL,
  `label` varchar(40) DEFAULT NULL,
  `recipient` varchar(120) DEFAULT NULL,
  `phone` varchar(32) DEFAULT NULL,
  `street` varchar(160) NOT NULL,
  `number` varchar(20) DEFAULT NULL,
  `complement` varchar(80) DEFAULT NULL,
  `district` varchar(80) DEFAULT NULL,
  `city` varchar(80) NOT NULL,
  `state` varchar(40) NOT NULL,
  `postalCode` varchar(20) NOT NULL,
  `country` varchar(2) NOT NULL DEFAULT 'BR',
  `isDefault` tinyint(1) NOT NULL DEFAULT 0,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Address_userId_isDefault_idx` (`userId`,`isDefault`),
  CONSTRAINT `Address_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `address`
--

LOCK TABLES `address` WRITE;
/*!40000 ALTER TABLE `address` DISABLE KEYS */;
INSERT INTO `address` VALUES ('cmfb4th6k000300l4rx4cckhf','cmfac4hs7000000f4tpiszwpz','Teste','asfafd','34999252190','josispinotinopios','464','fffffffff','Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',0,'2025-09-08 13:02:46.845','2025-09-09 17:06:50.616'),('cmfb4ww1r000500l4jw801ecr','cmfac4hs7000000f4tpiszwpz','Casa 2',NULL,'34999252190','Rua João Cunha','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',1,'2025-09-08 13:05:26.079','2025-09-09 17:06:50.618'),('cmfc1x6z8000100rcbfq83fls','cmfac4hs7000000f4tpiszwpz','Teste 3',NULL,'34999252190','Rua João Cunha','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',0,'2025-09-09 04:29:27.572','2025-09-09 17:06:50.616'),('cmfcoqn3u000100646bt2puxz','cmfac4hs7000000f4tpiszwpz','sdfasdfaf','asdf','34999252190','Rua João Cunha','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',0,'2025-09-09 15:08:13.051','2025-09-09 17:06:50.616'),('cmfcoul6d00030064olq6ra3p','cmfac4hs7000000f4tpiszwpz','Teste no carrinho','asas','34999252190','Rua João Cunhaaaaa','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',0,'2025-09-09 15:11:17.173','2025-09-09 17:06:50.616'),('cmfcovir000050064t753sugc','cmfa76klg000000asr7g2mlqf','Endereço admin teste carrinho',NULL,'34999252190','Rua João Cunha','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',1,'2025-09-09 15:12:00.685','2025-09-09 15:12:00.685'),('cmfeicwa8000200kckma7sp76','cmfeib3oh000000kcffy5p0dw','Endereço apresentação',NULL,'34999252190','Rua João Cunha','460',NULL,'Planalto','Monte Carmelo','Minas Gerais','38500-000','BR',1,'2025-09-10 21:45:06.417','2025-09-10 21:45:06.417'),('cmfesxuxn000200rw3efnf2dj','cmfesw5wq000000rwiv8ko8ou','casa teste final','brunao','34999252190','Rua final','718','teste','Bairro dos testes','Cidade dos testes','Estado dos testes','38500-000','BR',1,'2025-09-11 02:41:20.604','2025-09-11 02:41:20.604');
/*!40000 ALTER TABLE `address` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-10 23:52:09
