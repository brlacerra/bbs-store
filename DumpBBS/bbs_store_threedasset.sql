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
-- Table structure for table `threedasset`
--

DROP TABLE IF EXISTS `threedasset`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `threedasset` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fileUrl` varchar(191) NOT NULL,
  `preview` varchar(191) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=20 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `threedasset`
--

LOCK TABLES `threedasset` WRITE;
/*!40000 ALTER TABLE `threedasset` DISABLE KEYS */;
INSERT INTO `threedasset` VALUES (1,'/models/bbs_lm.glb','/images/wheels/lm/thumb.jpg','2025-09-08 14:13:10.890','2025-09-08 14:13:10.890'),(2,'/models/bbs_super-rs.glb','/images/wheels/super-rs/thumb.jpg','2025-09-08 14:24:29.903','2025-09-08 14:24:29.903'),(3,'/models/bbs_lm.glb','/images/wheels/lm/thumb.jpg','2025-09-08 14:41:59.204','2025-09-08 14:41:59.204'),(4,'/models/bbs_cir.glb','/images/wheels/cir/thumb.jpg','2025-09-08 14:42:40.856','2025-09-08 14:42:40.856'),(5,'/models/bbs_cir.glb','/images/wheels/cir/thumb.jpg','2025-09-08 14:48:08.170','2025-09-08 14:48:08.170'),(6,'/models/bbs_cir.glb','/images/wheels/cir/thumb.jpg','2025-09-08 14:57:32.966','2025-09-08 14:57:32.966'),(7,'/models/bbs_super-rs.glb','/images/wheels/super-rs/thumb.jpg','2025-09-08 15:08:28.320','2025-09-08 15:08:28.320'),(8,'/models/ch-r.glb','/images/wheels/ch-r/thumb.jpg','2025-09-08 21:13:30.731','2025-09-08 21:13:30.731'),(9,'/models/ch-r.glb','/images/wheels/ch-r/thumb.jpg','2025-09-08 21:14:54.236','2025-09-08 21:14:54.236'),(10,'/models/ch-r.glb','/images/wheels/ch-r/thumb.jpg','2025-09-08 21:15:16.946','2025-09-08 21:15:16.946'),(11,'/models/ch-r.glb','/images/wheels/ch-r/thumb.jpg','2025-09-08 21:16:12.082','2025-09-08 21:16:12.082'),(12,'/models/ch-r.glb','/images/wheels/ch-r/thumb.jpg','2025-09-08 21:16:48.955','2025-09-08 21:16:48.955'),(13,'/models/ch-rii.glb','/images/wheels/ch-rii/thumb.jpg','2025-09-08 21:29:12.292','2025-09-08 21:29:12.292'),(14,'/models/ch-rii.glb','/images/wheels/ch-rii/thumb.jpg','2025-09-08 21:30:07.509','2025-09-08 21:30:07.509'),(15,'/models/ch-rii.glb','/images/wheels/ch-rii/thumb.jpg','2025-09-08 21:30:31.551','2025-09-08 21:30:31.551'),(16,'/models/ch-rii.glb','/images/wheels/ch-rii/thumb.jpg','2025-09-08 21:34:10.332','2025-09-08 21:34:10.332'),(17,'/models/tl-a.glb','/images/wheels/tl-a/thumb.jpg','2025-09-08 21:50:57.208','2025-09-08 21:50:57.208'),(18,'/models/sx.glb','/images/wheels/sx/thumb.jpg','2025-09-08 22:12:03.460','2025-09-08 22:12:03.460'),(19,'/models/cc-r.glb','/images/wheels/cc-r/thumb.jpg','2025-09-08 22:26:29.771','2025-09-08 22:26:29.771');
/*!40000 ALTER TABLE `threedasset` ENABLE KEYS */;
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
