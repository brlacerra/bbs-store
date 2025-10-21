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
-- Table structure for table `user`
--

DROP TABLE IF EXISTS `user`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user` (
  `id` varchar(191) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(72) NOT NULL,
  `name` varchar(120) DEFAULT NULL,
  `role` enum('USER','ADMIN') NOT NULL DEFAULT 'USER',
  `isActive` tinyint(1) NOT NULL DEFAULT 1,
  `emailVerified` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL,
  `notify_opt_in` tinyint(1) NOT NULL DEFAULT 0,
  `notify_opt_in_at` datetime(3) DEFAULT NULL,
  `phone` varchar(32) DEFAULT NULL,
  `image` varchar(191) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `User_email_key` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user`
--

LOCK TABLES `user` WRITE;
/*!40000 ALTER TABLE `user` DISABLE KEYS */;
INSERT INTO `user` VALUES ('cmfa76klg000000asr7g2mlqf','admin@bbs-store.com','$2b$12$ZEIKzQl8ruUe7r5cyQZRH.iPlnlGEpQDudf9rus7sx0ayTyqa8aDy','Administrador','ADMIN',1,'2025-09-07 21:21:10.841','2025-09-07 21:21:10.852','2025-09-07 21:21:10.852',0,NULL,NULL,NULL),('cmfac4hs7000000f4tpiszwpz','brufecerra@gmail.com','$2b$12$AuIudLbhJIbjme9JDY.E.eb/feyoGu3J9zgfxMVrNKyFEvLLlHk3e','Bruno Lacerra (DEV)','USER',1,NULL,'2025-09-07 23:39:31.975','2025-09-07 23:39:31.975',1,'2025-09-07 23:39:31.972','+5534912345678',NULL),('cmfbuthz5000000u0hofyf0n7','josepio@gmail.com','$2b$12$UGyqE0wOlR.FYUB5jAH4suYKPRyaKKm5G5vMGw7KhISGFYeG5qun2','Ortencio Josepio','USER',1,NULL,'2025-09-09 01:10:37.890','2025-09-09 01:10:37.890',1,'2025-09-09 01:10:37.886',NULL,NULL),('cmfci8aib0001000gqhh89xpy','estenonepes@gmail.com','$2b$10$b.vQdIVSHlFEEataCpBPXe9AB3DTgoypYFsmql2Tl22IB5P6Mn4KW','Canonepes Estetanonepes','USER',1,NULL,'2025-09-09 12:05:59.219','2025-09-09 12:05:59.219',0,NULL,NULL,NULL),('cmfeib3oh000000kcffy5p0dw','teste@gmail.com','$2b$10$lqaBaMNWzcx5JLVshBdY8eTLTrHXnu6gzzk/l5apUmLwIzbUExBqG','Teste Apresentação','USER',1,NULL,'2025-09-10 21:43:42.689','2025-09-10 21:43:42.689',1,NULL,NULL,NULL),('cmfesw5wq000000rwiv8ko8ou','testefinal@gmail.com','$2b$10$/6BnZm93vaQUBPJbKFptvuYTpzNxpE.d..1nHTBmtUVGKtiG7czVW','Teste Final pra validar tudo','USER',1,NULL,'2025-09-11 02:40:01.515','2025-09-11 02:40:01.515',1,NULL,'+55 14 2144-2941',NULL);
/*!40000 ALTER TABLE `user` ENABLE KEYS */;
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
