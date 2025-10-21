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
-- Table structure for table `wheelfinish`
--

DROP TABLE IF EXISTS `wheelfinish`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wheelfinish` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `wheelId` int(11) NOT NULL,
  `name` varchar(191) NOT NULL,
  `hex` varchar(191) DEFAULT NULL,
  `priceAdj` decimal(10,2) DEFAULT NULL,
  `isDefault` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `WheelFinish_wheelId_fkey` (`wheelId`),
  CONSTRAINT `WheelFinish_wheelId_fkey` FOREIGN KEY (`wheelId`) REFERENCES `wheel` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=48 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wheelfinish`
--

LOCK TABLES `wheelfinish` WRITE;
/*!40000 ALTER TABLE `wheelfinish` DISABLE KEYS */;
INSERT INTO `wheelfinish` VALUES (1,1,'Prata Brilhante','#C0C0C0',0.00,1),(2,1,'Preto Diamante','#111111',350.00,0),(3,1,'Dourado','#D4AF37',550.00,0),(4,2,'Prata Brilhante','#C0C0C0',0.00,1),(5,2,'Dourado','#D4AF37',550.00,0),(10,5,'Prata Fosco','#C0C0C0',0.00,1),(11,5,'Preto Diamante','#111111',350.00,0),(12,5,'Cobre','#B87333',550.00,0),(13,5,'Preto com Vermelho','#FF0000',880.00,0),(14,6,'Prata Platina','#C0C0C0',0.00,1),(15,6,'Preto Cetim','#111111',350.00,0),(16,6,'Bronze','#CD7F32',550.00,0),(17,7,'Cinza Cetim','#808080',0.00,1),(18,7,'Preto Diamantado','#111111',1050.00,0),(23,9,'Prata Brilhante','#c0c0c0',0.00,1),(24,9,'Preto Cetim','#111111',1050.00,0),(25,9,'Cinza Titanio','#878681',2350.00,0),(26,9,'Preto e Vermelho','#FF0000',2999.00,0),(33,12,'Prata Brilhante','#c0c0c0',0.00,1),(34,12,'Preto','#111111',1050.00,0),(35,12,'Bronze Cetim','#CD7F32',2999.00,0),(36,13,'Preto','#111111',1050.00,0),(37,13,'Cinza Titânio','#808080',0.00,1),(38,13,'Bronze Cetim','#CD7F32',2999.00,0),(39,14,'Preto Cetim','#111111',1050.00,0),(40,14,'Prata Cetim','#808080',0.00,1),(41,14,'Bronze','#CD7F32',2999.00,0),(42,15,'Preto Cristal','#111111',0.00,0),(43,15,'Prata Brilhante','#808080',1299.00,1),(44,15,'Platina Diamantada','#D9D9D9',2999.00,0),(45,16,'Preto Brilhante','#111111',0.00,0),(46,16,'Prata Brilhante','#808080',1299.00,1),(47,16,'Prata Diamantada','#D9D9D9',2999.00,0);
/*!40000 ALTER TABLE `wheelfinish` ENABLE KEYS */;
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
