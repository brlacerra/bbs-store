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
-- Table structure for table `order`
--

DROP TABLE IF EXISTS `order`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `order` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `userId` varchar(191) NOT NULL,
  `addressId` varchar(191) NOT NULL,
  `status` enum('PENDING','CONFIRMED','CANCELLED','SHIPPED','DELIVERED') NOT NULL DEFAULT 'PENDING',
  `subtotal` decimal(10,2) NOT NULL,
  `shippingCost` decimal(10,2) NOT NULL,
  `importTax` decimal(10,2) NOT NULL,
  `icms` decimal(10,2) NOT NULL,
  `handlingFee` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `currency` varchar(191) NOT NULL DEFAULT 'BRL',
  `shippingMethod` varchar(191) NOT NULL,
  `paymentMethod` varchar(191) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Order_userId_idx` (`userId`),
  KEY `Order_addressId_idx` (`addressId`),
  CONSTRAINT `Order_addressId_fkey` FOREIGN KEY (`addressId`) REFERENCES `address` (`id`) ON UPDATE CASCADE,
  CONSTRAINT `Order_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `user` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `order`
--

LOCK TABLES `order` WRITE;
/*!40000 ALTER TABLE `order` DISABLE KEYS */;
INSERT INTO `order` VALUES (1,'cmfa76klg000000asr7g2mlqf','cmfcovir000050064t753sugc','CONFIRMED',25647.00,1260.80,16144.68,7749.45,95.00,50896.93,'BRL','intl_express','credit_card','2025-09-09 15:12:49.488','2025-09-09 15:12:49.488'),(2,'cmfa76klg000000asr7g2mlqf','cmfcovir000050064t753sugc','CONFIRMED',33396.00,1564.40,20976.24,10068.60,95.00,66100.24,'BRL','intl_express','pix','2025-09-09 15:25:24.672','2025-09-09 15:25:24.672'),(3,'cmfa76klg000000asr7g2mlqf','cmfcovir000050064t753sugc','CONFIRMED',46196.00,2650.00,29307.60,14067.65,95.00,92316.25,'BRL','intl_priority','boleto','2025-09-09 16:48:20.383','2025-09-09 16:48:20.383'),(4,'cmfa76klg000000asr7g2mlqf','cmfcovir000050064t753sugc','CONFIRMED',18996.00,1600.00,12357.60,5931.65,95.00,38980.25,'BRL','intl_priority','pix','2025-09-09 16:49:16.012','2025-09-09 16:49:16.012'),(5,'cmfac4hs7000000f4tpiszwpz','cmfcoul6d00030064olq6ra3p','CONFIRMED',17196.00,984.00,10908.00,5235.84,95.00,34418.84,'BRL','intl_economy','boleto','2025-09-09 17:02:36.799','2025-09-09 17:02:36.799'),(6,'cmfac4hs7000000f4tpiszwpz','cmfb4ww1r000500l4jw801ecr','CONFIRMED',32196.00,1898.40,20456.64,9819.19,95.00,64465.23,'BRL','intl_express','boleto','2025-09-09 17:24:54.234','2025-09-09 17:24:54.234'),(7,'cmfac4hs7000000f4tpiszwpz','cmfcoul6d00030064olq6ra3p','CONFIRMED',26019.96,2650.00,17201.98,8256.95,95.00,54223.89,'BRL','intl_priority','pix','2025-09-10 00:07:26.928','2025-09-10 00:07:26.928'),(8,'cmfeib3oh000000kcffy5p0dw','cmfeicwa8000200kckma7sp76','CONFIRMED',34196.00,1124.80,21192.48,10172.39,95.00,66780.67,'BRL','intl_economy','boleto','2025-09-10 21:45:18.659','2025-09-10 21:45:18.659'),(9,'cmfac4hs7000000f4tpiszwpz','cmfb4th6k000300l4rx4cckhf','SHIPPED',30396.00,2475.00,19722.60,9466.85,95.00,62155.45,'BRL','intl_priority','pix','2025-09-10 22:20:22.604','2025-09-11 00:00:46.082'),(10,'cmfesw5wq000000rwiv8ko8ou','cmfesxuxn000200rw3efnf2dj','CANCELLED',45516.00,1054.40,27942.24,13412.28,95.00,88019.92,'BRL','intl_economy','credit_card','2025-09-11 02:41:31.605','2025-09-11 02:42:16.885');
/*!40000 ALTER TABLE `order` ENABLE KEYS */;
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
