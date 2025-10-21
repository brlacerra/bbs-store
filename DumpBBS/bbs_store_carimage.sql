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
-- Table structure for table `carimage`
--

DROP TABLE IF EXISTS `carimage`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `carimage` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `url` varchar(191) NOT NULL,
  `carId` int(11) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  PRIMARY KEY (`id`),
  KEY `CarImage_carId_fkey` (`carId`),
  CONSTRAINT `CarImage_carId_fkey` FOREIGN KEY (`carId`) REFERENCES `car` (`id`) ON UPDATE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=111 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `carimage`
--

LOCK TABLES `carimage` WRITE;
/*!40000 ALTER TABLE `carimage` DISABLE KEYS */;
INSERT INTO `carimage` VALUES (9,'/images/cars/alfa-romeo-stelvio-qv949/1.webp',3,'2025-09-11 01:06:50.466'),(10,'/images/cars/alfa-romeo-stelvio-qv949/2.webp',3,'2025-09-11 01:06:50.466'),(11,'/images/cars/alfa-romeo-stelvio-qv949/3.webp',3,'2025-09-11 01:06:50.466'),(12,'/images/cars/alfa-romeo-stelvio-qv949/4.webp',3,'2025-09-11 01:06:50.466'),(13,'/images/cars/alfa-romeo-stelvio-qv949/5.webp',3,'2025-09-11 01:06:50.466'),(14,'/images/cars/alfa-romeo-stelvio-qv949/6.webp',3,'2025-09-11 01:06:50.466'),(15,'/images/cars/audi-a4-avant-b9/1.webp',4,'2025-09-11 01:18:22.486'),(16,'/images/cars/audi-a4-avant-b9/2.webp',4,'2025-09-11 01:18:22.486'),(17,'/images/cars/audi-a4-avant-b9/3.webp',4,'2025-09-11 01:18:22.486'),(18,'/images/cars/audi-a4-avant-b9/4.webp',4,'2025-09-11 01:18:22.486'),(19,'/images/cars/audi-a4-avant-b9/5.webp',4,'2025-09-11 01:18:22.486'),(20,'/images/cars/audi-a4-avant-b9/6.webp',4,'2025-09-11 01:18:22.486'),(21,'/images/cars/audi-etron-gt-quattro-ge/1.webp',5,'2025-09-11 01:25:38.471'),(22,'/images/cars/audi-etron-gt-quattro-ge/2.webp',5,'2025-09-11 01:25:38.471'),(23,'/images/cars/audi-etron-gt-quattro-ge/3.webp',5,'2025-09-11 01:25:38.471'),(24,'/images/cars/audi-etron-gt-quattro-ge/4.webp',5,'2025-09-11 01:25:38.471'),(25,'/images/cars/audi-etron-gt-quattro-ge/5.webp',5,'2025-09-11 01:25:38.471'),(26,'/images/cars/audi-etron-gt-quattro-ge/6.webp',5,'2025-09-11 01:25:38.471'),(33,'/images/cars/bmw-2er-coupe-g42/1.webp',7,'2025-09-11 01:29:42.666'),(34,'/images/cars/bmw-2er-coupe-g42/2.webp',7,'2025-09-11 01:29:42.666'),(35,'/images/cars/bmw-2er-coupe-g42/3.webp',7,'2025-09-11 01:29:42.666'),(36,'/images/cars/bmw-2er-coupe-g42/4.webp',7,'2025-09-11 01:29:42.666'),(37,'/images/cars/bmw-2er-coupe-g42/5.webp',7,'2025-09-11 01:29:42.666'),(38,'/images/cars/bmw-2er-coupe-g42/6.webp',7,'2025-09-11 01:29:42.666'),(39,'/images/cars/bmw-x3-f25/1.webp',8,'2025-09-11 01:32:22.570'),(40,'/images/cars/bmw-x3-f25/2.webp',8,'2025-09-11 01:32:22.570'),(41,'/images/cars/bmw-x3-f25/3.webp',8,'2025-09-11 01:32:22.570'),(42,'/images/cars/bmw-x3-f25/4.webp',8,'2025-09-11 01:32:22.570'),(43,'/images/cars/bmw-x3-f25/5.webp',8,'2025-09-11 01:32:22.570'),(44,'/images/cars/bmw-x3-f25/6.webp',8,'2025-09-11 01:32:22.570'),(45,'/images/cars/ferrari-f8-tributo/1.webp',9,'2025-09-11 01:36:57.065'),(46,'/images/cars/ferrari-f8-tributo/2.webp',9,'2025-09-11 01:36:57.065'),(47,'/images/cars/ferrari-f8-tributo/3.webp',9,'2025-09-11 01:36:57.065'),(48,'/images/cars/ferrari-f8-tributo/4.webp',9,'2025-09-11 01:36:57.065'),(49,'/images/cars/ferrari-f8-tributo/5.webp',9,'2025-09-11 01:36:57.065'),(50,'/images/cars/ferrari-f8-tributo/6.webp',9,'2025-09-11 01:36:57.065'),(57,'/images/cars/honda-civic-typer/1.webp',11,'2025-09-11 01:41:29.924'),(58,'/images/cars/honda-civic-typer/2.webp',11,'2025-09-11 01:41:29.924'),(59,'/images/cars/honda-civic-typer/3.webp',11,'2025-09-11 01:41:29.924'),(60,'/images/cars/honda-civic-typer/4.webp',11,'2025-09-11 01:41:29.924'),(61,'/images/cars/honda-civic-typer/5.webp',11,'2025-09-11 01:41:29.924'),(62,'/images/cars/honda-civic-typer/6.webp',11,'2025-09-11 01:41:29.924'),(63,'/images/cars/ferrari-testarossa/1.webp',12,'2025-09-11 01:42:17.011'),(64,'/images/cars/ferrari-testarossa/2.webp',12,'2025-09-11 01:42:17.011'),(65,'/images/cars/ferrari-testarossa/3.webp',12,'2025-09-11 01:42:17.011'),(66,'/images/cars/ferrari-testarossa/4.webp',12,'2025-09-11 01:42:17.011'),(67,'/images/cars/ferrari-testarossa/5.webp',12,'2025-09-11 01:42:17.011'),(68,'/images/cars/ferrari-testarossa/6.webp',12,'2025-09-11 01:42:17.011'),(69,'/images/cars/kia-stinger-ck/1.webp',13,'2025-09-11 01:45:33.998'),(70,'/images/cars/kia-stinger-ck/2.webp',13,'2025-09-11 01:45:33.998'),(71,'/images/cars/kia-stinger-ck/3.webp',13,'2025-09-11 01:45:33.998'),(72,'/images/cars/kia-stinger-ck/4.webp',13,'2025-09-11 01:45:33.998'),(73,'/images/cars/kia-stinger-ck/5.webp',13,'2025-09-11 01:45:33.998'),(74,'/images/cars/kia-stinger-ck/6.webp',13,'2025-09-11 01:45:33.998'),(75,'/images/cars/vw-id-buzz-eb/1.webp',14,'2025-09-11 01:48:20.865'),(76,'/images/cars/vw-id-buzz-eb/2.webp',14,'2025-09-11 01:48:20.865'),(77,'/images/cars/vw-id-buzz-eb/3.webp',14,'2025-09-11 01:48:20.865'),(78,'/images/cars/vw-id-buzz-eb/4.webp',14,'2025-09-11 01:48:20.865'),(79,'/images/cars/vw-id-buzz-eb/5.webp',14,'2025-09-11 01:48:20.865'),(80,'/images/cars/vw-id-buzz-eb/6.webp',14,'2025-09-11 01:48:20.865'),(81,'/images/cars/ford-mustang-mach-e/1.webp',15,'2025-09-11 01:50:15.922'),(82,'/images/cars/ford-mustang-mach-e/2.webp',15,'2025-09-11 01:50:15.922'),(83,'/images/cars/ford-mustang-mach-e/3.webp',15,'2025-09-11 01:50:15.922'),(84,'/images/cars/ford-mustang-mach-e/4.webp',15,'2025-09-11 01:50:15.922'),(85,'/images/cars/ford-mustang-mach-e/5.webp',15,'2025-09-11 01:50:15.922'),(86,'/images/cars/ford-mustang-mach-e/6.webp',15,'2025-09-11 01:50:15.922'),(87,'/images/cars/cupra-formentor/1.webp',16,'2025-09-11 01:53:29.956'),(88,'/images/cars/cupra-formentor/2.webp',16,'2025-09-11 01:53:29.956'),(89,'/images/cars/cupra-formentor/3.webp',16,'2025-09-11 01:53:29.956'),(90,'/images/cars/cupra-formentor/4.webp',16,'2025-09-11 01:53:29.956'),(91,'/images/cars/cupra-formentor/5.webp',16,'2025-09-11 01:53:29.956'),(92,'/images/cars/cupra-formentor/6.webp',16,'2025-09-11 01:53:29.956'),(93,'/images/cars/bmw-m3-competition/1.webp',17,'2025-09-11 01:55:12.421'),(94,'/images/cars/bmw-m3-competition/2.webp',17,'2025-09-11 01:55:12.421'),(95,'/images/cars/bmw-m3-competition/3.webp',17,'2025-09-11 01:55:12.421'),(96,'/images/cars/bmw-m3-competition/4.webp',17,'2025-09-11 01:55:12.421'),(97,'/images/cars/bmw-m3-competition/5.webp',17,'2025-09-11 01:55:12.421'),(98,'/images/cars/bmw-m3-competition/6.webp',17,'2025-09-11 01:55:12.421'),(99,'/images/cars/bmw-m8-competition/1.webp',18,'2025-09-11 01:56:42.390'),(100,'/images/cars/bmw-m8-competition/2.webp',18,'2025-09-11 01:56:42.390'),(101,'/images/cars/bmw-m8-competition/3.webp',18,'2025-09-11 01:56:42.390'),(102,'/images/cars/bmw-m8-competition/4.webp',18,'2025-09-11 01:56:42.390'),(103,'/images/cars/bmw-m8-competition/5.webp',18,'2025-09-11 01:56:42.390'),(104,'/images/cars/bmw-m8-competition/6.webp',18,'2025-09-11 01:56:42.390'),(105,'/images/cars/chevrolet-corvette-c8/1.webp',19,'2025-09-11 01:59:28.798'),(106,'/images/cars/chevrolet-corvette-c8/2.webp',19,'2025-09-11 01:59:28.798'),(107,'/images/cars/chevrolet-corvette-c8/3.webp',19,'2025-09-11 01:59:28.798'),(108,'/images/cars/chevrolet-corvette-c8/4.webp',19,'2025-09-11 01:59:28.798'),(109,'/images/cars/chevrolet-corvette-c8/5.webp',19,'2025-09-11 01:59:28.798'),(110,'/images/cars/chevrolet-corvette-c8/6.webp',19,'2025-09-11 01:59:28.798');
/*!40000 ALTER TABLE `carimage` ENABLE KEYS */;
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
