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
-- Table structure for table `wheel`
--

DROP TABLE IF EXISTS `wheel`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `wheel` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(191) NOT NULL,
  `slug` varchar(191) NOT NULL,
  `category` enum('PERFORMANCE','MOTORSPORT','UTILITY','CLASSIC') NOT NULL,
  `manufacturing` enum('FORJADA','FLOW_FORMING','FUNDICAO') NOT NULL,
  `basePrice` decimal(10,2) NOT NULL,
  `nominalWeightKg` decimal(5,2) DEFAULT NULL,
  `techDescription` varchar(191) DEFAULT NULL,
  `description` varchar(191) DEFAULT NULL,
  `threeDAssetId` int(11) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Wheel_slug_key` (`slug`),
  KEY `Wheel_threeDAssetId_fkey` (`threeDAssetId`),
  CONSTRAINT `Wheel_threeDAssetId_fkey` FOREIGN KEY (`threeDAssetId`) REFERENCES `threedasset` (`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `wheel`
--

LOCK TABLES `wheel` WRITE;
/*!40000 ALTER TABLE `wheel` DISABLE KEYS */;
INSERT INTO `wheel` VALUES (1,'LM','bbs-lm','CLASSIC','FORJADA',8999.00,8.30,'Roda forjada com foco em rigidez e baixo peso.','Clássico atemporal da BBS.',1,'2025-09-08 14:13:10.894','2025-09-08 14:13:10.894'),(2,'SUPER RS','bbs-super-rs','CLASSIC','FORJADA',1299.00,10.90,'Para os amantes de carros, a Super RS é o exemplo perfeito de classe. Qualidade, beleza e status BBS em seu carro.','As mãos de Deus na sua máquina.',2,'2025-09-08 14:24:29.908','2025-09-08 14:24:29.908'),(5,'CI-R','bbs-cir-r','PERFORMANCE','FORJADA',8999.00,8.30,'Roda forjada com foco em esportividade e desempenho.','Feito para você alcançar o máximo desempenho com muito estilo.',5,'2025-09-08 14:48:08.174','2025-09-08 14:48:08.174'),(6,'FI-R','bbs-fi-r','PERFORMANCE','FORJADA',5999.00,7.80,'Mínima massa, máxima estabilidade.','Peso/potencia nunca foi tão importante.',6,'2025-09-08 14:57:32.971','2025-09-08 14:58:02.992'),(7,'SR','bbs-sr','PERFORMANCE','FUNDICAO',4299.00,12.90,'Eles podem até copiar, mas nunca chegarão perto do original.','Cores inéditas, conjuntos únicos',7,'2025-09-08 15:08:28.325','2025-09-08 15:08:28.325'),(9,'CH-R','ch-r','MOTORSPORT','FLOW_FORMING',3099.00,9.99,'Material dedicado a alta performance, com design inspirado em carros de corrida.','A jóia da linha Motorsport, leveza, resistência e desempenho.',9,'2025-09-08 21:14:54.240','2025-09-08 21:14:54.240'),(12,'XR','xr','MOTORSPORT','FORJADA',3699.00,8.30,'A reinterpretação do design clássico.','O charme do classicismo da BBS unido à tecnologia.',12,'2025-09-08 21:16:48.959','2025-09-08 21:16:48.959'),(13,'CH-R II','ch-rii','MOTORSPORT','FLOW_FORMING',4999.00,10.30,'A CH-R não é o suficiente? Seu carro merece a evolução.','A evolução da CH-R, com ainda mais tecnologia e exclusividade.',16,'2025-09-08 21:34:10.337','2025-09-08 21:34:10.337'),(14,'TL-A','tl-a','UTILITY','FUNDICAO',6229.00,20.20,'Especialmente desenvolvida para veículos OFF-ROAD e SUVs.','Que os seus padrões de aventura sejam acompanhados pela classe da BBS.',17,'2025-09-08 21:50:57.214','2025-09-08 21:50:57.214'),(15,'SX','sx','UTILITY','FORJADA',2999.00,11.10,'A inovação no SX design','Representando solidamente o segmento de entrada.',18,'2025-09-08 22:12:03.464','2025-09-08 22:12:03.464'),(16,'CC-R','cc-r','UTILITY','FLOW_FORMING',4599.00,11.10,'O sistema C de personalização para seu utilitário.','Em breve personalização única, com mais de 15000 combinações.',19,'2025-09-08 22:26:29.775','2025-09-08 22:26:29.775');
/*!40000 ALTER TABLE `wheel` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2025-09-10 23:52:08
