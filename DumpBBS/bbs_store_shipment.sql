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
-- Table structure for table `shipment`
--

DROP TABLE IF EXISTS `shipment`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `shipment` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `orderId` int(11) NOT NULL,
  `method` varchar(191) NOT NULL,
  `trackingCode` varchar(191) DEFAULT NULL,
  `status` varchar(191) NOT NULL DEFAULT 'label_pending',
  `etaMinDays` int(11) DEFAULT NULL,
  `etaMaxDays` int(11) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Shipment_orderId_key` (`orderId`),
  CONSTRAINT `Shipment_orderId_fkey` FOREIGN KEY (`orderId`) REFERENCES `order` (`id`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `shipment`
--

LOCK TABLES `shipment` WRITE;
/*!40000 ALTER TABLE `shipment` DISABLE KEYS */;
INSERT INTO `shipment` VALUES (1,1,'intl_express',NULL,'label_pending',12,25,'2025-09-09 15:12:49.488','2025-09-09 15:12:49.488'),(2,2,'intl_express',NULL,'label_pending',12,25,'2025-09-09 15:25:24.672','2025-09-09 15:25:24.672'),(3,3,'intl_priority',NULL,'label_pending',12,25,'2025-09-09 16:48:20.383','2025-09-09 16:48:20.383'),(4,4,'intl_priority',NULL,'label_pending',12,25,'2025-09-09 16:49:16.012','2025-09-09 16:49:16.012'),(5,5,'intl_economy',NULL,'label_pending',12,25,'2025-09-09 17:02:36.799','2025-09-09 17:02:36.799'),(6,6,'intl_express',NULL,'label_pending',12,25,'2025-09-09 17:24:54.234','2025-09-09 17:24:54.234'),(7,7,'intl_priority',NULL,'label_pending',12,25,'2025-09-10 00:07:26.928','2025-09-10 00:07:26.928'),(8,8,'intl_economy',NULL,'label_pending',12,25,'2025-09-10 21:45:18.659','2025-09-10 21:45:18.659'),(9,9,'intl_priority',NULL,'label_pending',12,25,'2025-09-10 22:20:22.604','2025-09-10 22:20:22.604'),(10,10,'intl_economy',NULL,'label_pending',12,25,'2025-09-11 02:41:31.605','2025-09-11 02:41:31.605');
/*!40000 ALTER TABLE `shipment` ENABLE KEYS */;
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
