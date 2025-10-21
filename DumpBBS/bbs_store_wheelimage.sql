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
-- Table structure for table `wheelimage`
--

DROP TABLE IF EXISTS `wheelimage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wheelimage` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `wheelId` int(11) NOT NULL,
  `finishId` int(11) DEFAULT NULL,
  `angle` enum('FRONT','DIAGONAL') NOT NULL,
  `url` varchar(191) NOT NULL,
  `alt` varchar(191) DEFAULT NULL,
  `sort` int(11) NOT NULL DEFAULT 0,
  `isPrimary` tinyint(1) NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`),
  KEY `WheelImage_wheelId_fkey` (`wheelId`),
  KEY `WheelImage_finishId_fkey` (`finishId`),
  CONSTRAINT `WheelImage_finishId_fkey` FOREIGN KEY (`finishId`) REFERENCES `wheelfinish` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `WheelImage_wheelId_fkey` FOREIGN KEY (`wheelId`) REFERENCES `wheel` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=95 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wheelimage`
--

LOCK TABLES `wheelimage` WRITE;
/*!40000 ALTER TABLE `wheelimage` DISABLE KEYS */;
INSERT INTO `wheelimage` VALUES (1,1,1,'FRONT','/images/wheels/lm/front/prata.png','BBS LM Prata Brilhante frontal',0,1),(2,1,1,'DIAGONAL','/images/wheels/lm/diag/prata.jpg','BBS LM Prata Brilhante diagonal',1,0),(3,1,2,'FRONT','/images/wheels/lm/front/preto.png','BBS LM Preto Diamante frontal',2,0),(4,1,2,'DIAGONAL','/images/wheels/lm/diag/preto.jpg','BBS LM Preto Diamante diagonal',3,0),(5,1,3,'FRONT','/images/wheels/lm/front/dourado.png','BBS LM Dourado frontal',4,0),(6,1,3,'DIAGONAL','/images/wheels/lm/diag/dourado.jpg','BBS LM Dourado diagonal',5,0),(7,2,4,'FRONT','/images/wheels/super-rs/front/prata.png','BBS SUPER RS Prata Brilhante frontal',0,1),(8,2,4,'DIAGONAL','/images/wheels/super-rs/diag/prata.jpg','BBS SUPER RS Prata Brilhante diagonal',1,0),(9,2,5,'FRONT','/images/wheels/super-rs/front/dourado.png','BBS SUPER RS Dourado frontal',2,0),(10,2,5,'DIAGONAL','/images/wheels/super-rs/diag/dourado.jpg','BBS SUPER RS Dourado diagonal',3,0),(19,5,10,'FRONT','/images/wheels/ci-r/front/prata.png','BBS CI-R Prata Fosco frontal',0,1),(20,5,10,'DIAGONAL','/images/wheels/ci-r/diag/prata.png','BBS CI-R Prata Fosco diagonal',1,0),(21,5,11,'FRONT','/images/wheels/ci-r/front/preto.png','BBS CI-R Preto Diamante frontal',2,0),(22,5,11,'DIAGONAL','/images/wheels/ci-r/diag/preto.png','BBS CI-R Preto Diamante diagonal',3,0),(23,5,12,'FRONT','/images/wheels/ci-r/front/cobre.png','BBS CI-R Cobre frontal',4,0),(24,5,12,'DIAGONAL','/images/wheels/ci-r/diag/cobre.png','BBS CI-R Cobre diagonal',5,0),(25,5,13,'FRONT','/images/wheels/ci-r/front/pretoevermelho.png','BBS CI-R Preto com Vermelho frontal',6,0),(26,5,13,'DIAGONAL','/images/wheels/ci-r/diag/pretoevermelho.png','BBS CI-R Preto com Vermelho diagonal',7,0),(27,6,14,'FRONT','/images/wheels/fi-r/front/prata.png','BBS FI-R Prata Platina frontal',0,1),(28,6,14,'DIAGONAL','/images/wheels/fi-r/diag/prata.jpg','BBS FI-R Prata Platina diagonal',1,0),(29,6,15,'FRONT','/images/wheels/fi-r/front/preto.png','BBS FI-R Preto Cetim frontal',2,0),(30,6,15,'DIAGONAL','/images/wheels/fi-r/diag/preto.jpg','BBS FI-R Preto Cetim diagonal',3,0),(31,6,16,'FRONT','/images/wheels/fi-r/front/cobre.png','BBS FI-R bronze frontal',4,0),(32,6,16,'DIAGONAL','/images/wheels/fi-r/diag/cobre.jpg','BBS FI-R bronze diagonal',5,0),(33,7,17,'FRONT','/images/wheels/sr/front/cinza.png','BBS SR Cinza Cetim frontal',0,1),(34,7,17,'DIAGONAL','/images/wheels/sr/diag/cinza.jpg','BBS SR Cinza Cetim  diagonal',1,0),(35,7,18,'FRONT','/images/wheels/sr/front/pretodiamantado.png','BBS SR Preto Diamantado frontal',2,0),(36,7,18,'DIAGONAL','/images/wheels/sr/diag/pretodiamantado.jpg','BBS SR Preto Diamantado diagonal',3,0),(45,9,23,'FRONT','/images/wheels/ch-r/front/prata.png','BBS CH-R Prata Brilhante frontal',0,1),(46,9,23,'DIAGONAL','/images/wheels/ch-r/diag/cinza.jpg','BBS CH-R Prata Brilhante diagonal',1,0),(47,9,24,'FRONT','/images/wheels/ch-r/front/preto.png','BBS CH-R Preto Cetim frontal',2,0),(48,9,24,'DIAGONAL','/images/wheels/ch-r/diag/preto.jpg','BBS CH-R Preto Cetim diagonal',3,0),(49,9,25,'FRONT','/images/wheels/ch-r/front/cinza.png','BBS CH-R Cinza Titânio frontal',4,0),(50,9,25,'DIAGONAL','/images/wheels/ch-r/diag/cinza.jpg','BBS CH-R Cinza Titânio diagonal',5,0),(51,9,26,'FRONT','/images/wheels/ch-r/front/pretoevermelho.png','BBS CH-R Preto e Vermelho frontal',6,0),(52,9,26,'DIAGONAL','/images/wheels/ch-r/diag/pretoevermelho.jpg','BBS CH-R Preto e Vermelho diagonal',7,0),(65,12,33,'FRONT','/images/wheels/xr/front/prata.png','BBS XR Prata Brilhante frontal',0,1),(66,12,33,'DIAGONAL','/images/wheels/xr/diag/prata.jpg','BBS XR Prata Brilhante diagonal',1,0),(67,12,34,'FRONT','/images/wheels/xr/front/preto.png','BBS XR Preto frontal',2,0),(68,12,34,'DIAGONAL','/images/wheels/xr/diag/preto.jpg','BBS XR Preto diagonal',3,0),(69,12,35,'FRONT','/images/wheels/xr/front/bronze.png','BBS XR Bronze Cetim frontal',4,0),(70,12,35,'DIAGONAL','/images/wheels/xr/diag/bronze.jpg','BBS XR Bronze Cetim diagonal',5,0),(71,13,36,'FRONT','/images/wheels/ch-rii/front/preto.png','BBS CH-R II Preto frontal',0,1),(72,13,36,'DIAGONAL','/images/wheels/ch-rii/diag/preto.png','BBS CH-R II Preto diagonal',1,0),(73,13,37,'FRONT','/images/wheels/ch-rii/front/cinza.png','BBS CH-R II Cinza Titânio frontal',2,0),(74,13,37,'DIAGONAL','/images/wheels/ch-rii/diag/cinza.png','BBS CH-R II Cinza Titânio diagonal',3,0),(75,13,38,'FRONT','/images/wheels/ch-rii/front/bronze.png','BBS CH-R II Bronze Cetim frontal',4,0),(76,13,38,'DIAGONAL','/images/wheels/ch-rii/diag/bronze.png','BBS CH-R II Bronze Cetim diagonal',5,0),(77,14,39,'FRONT','/images/wheels/tl-a/front/preto.png','BBS TL-A Preto Cetim frontal',0,1),(78,14,39,'DIAGONAL','/images/wheels/tl-a/diag/preto.jpg','BBS TL-A Preto Cetim diagonal',1,0),(79,14,40,'FRONT','/images/wheels/tl-a/front/prata.png','BBS TL-A Prata Cetim frontal',2,0),(80,14,40,'DIAGONAL','/images/wheels/tl-a/diag/prata.jpg','BBS TL-A Prata Cetim diagonal',3,0),(81,14,41,'FRONT','/images/wheels/tl-a/front/bronze.png','BBS TL-A Bronze frontal',4,0),(82,14,41,'DIAGONAL','/images/wheels/tl-a/diag/bronze.jpg','BBS TL-A Bronze diagonal',5,0),(83,15,42,'FRONT','/images/wheels/sx/front/preto.png','BBS SX Preto Cristal frontal',0,1),(84,15,42,'DIAGONAL','/images/wheels/sx/diag/preto.jpg','BBS SX Preto Cristal diagonal',1,0),(85,15,43,'FRONT','/images/wheels/sx/front/prata.png','BBS SX Prata Brilhante frontal',2,0),(86,15,43,'DIAGONAL','/images/wheels/sx/diag/prata.jpg','BBS SX Prata Brilhante diagonal',3,0),(87,15,44,'FRONT','/images/wheels/sx/front/branco.png','BBS SX Platina Diamantada frontal',4,0),(88,15,44,'DIAGONAL','/images/wheels/sx/diag/branco.jpg','BBS SX Platina Diamantada diagonal',5,0),(89,16,45,'FRONT','/images/wheels/cc-r/front/preto.png','BBS CC-R Preto Brilhante frontal',0,1),(90,16,45,'DIAGONAL','/images/wheels/cc-r/diag/preto.png','BBS CC-R Preto Brilhante diagonal',1,0),(91,16,46,'FRONT','/images/wheels/cc-r/front/cinza.png','BBS CC-R Prata Brilhante frontal',2,0),(92,16,46,'DIAGONAL','/images/wheels/cc-r/diag/cinza.png','BBS CC-R Prata Brilhante diagonal',3,0),(93,16,47,'FRONT','/images/wheels/cc-r/front/prata.png','BBS CC-R Prata Diamantada frontal',4,0),(94,16,47,'DIAGONAL','/images/wheels/cc-r/diag/prata.png','BBS CC-R Prata Diamantada diagonal',5,0);
/*!40000 ALTER TABLE `wheelimage` ENABLE KEYS */;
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
