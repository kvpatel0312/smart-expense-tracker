-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: localhost    Database: smart_expense_tracker
-- ------------------------------------------------------
-- Server version	8.0.45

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
-- Table structure for table `categories`
--

DROP TABLE IF EXISTS `categories`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `categories` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `description` varchar(255) DEFAULT NULL,
  `name` varchar(80) NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKt8o6pivur7nn124jehx7cygw5` (`name`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `categories`
--

LOCK TABLES `categories` WRITE;
/*!40000 ALTER TABLE `categories` DISABLE KEYS */;
INSERT INTO `categories` VALUES (1,'2026-05-27 14:37:19.430449','Groceries, snacks, takeaway, restaurants, and daily food expenses','Food & Groceries','2026-05-27 14:41:08.913475'),(2,'2026-05-27 14:38:24.926089','Bus, train, fuel, rideshare, taxi, and parking expenses','Transport','2026-05-27 14:38:24.926089'),(3,'2026-05-27 14:38:31.276965','Electricity, water, internet, phone, rent, and subscriptions','Bills','2026-05-27 14:38:31.276965'),(4,'2026-05-27 14:38:36.695902','Clothing, personal items, electronics, and general shopping','Shopping','2026-05-27 14:38:36.696901'),(5,'2026-05-27 14:38:43.262820','Medicine, doctor visits, pharmacy, and health-related expenses','Health','2026-05-27 14:38:43.262820');
/*!40000 ALTER TABLE `categories` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `expenses`
--

DROP TABLE IF EXISTS `expenses`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `expenses` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `amount` decimal(10,2) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `description` text,
  `expense_date` date NOT NULL,
  `title` varchar(120) NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  `category_id` bigint NOT NULL,
  `user_id` bigint NOT NULL,
  PRIMARY KEY (`id`),
  KEY `FKjao23ohq935a4qrorwwsen0lr` (`category_id`),
  KEY `FKhpk0n2cbnfiuu5nrgl0ika3hq` (`user_id`),
  CONSTRAINT `FKhpk0n2cbnfiuu5nrgl0ika3hq` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `FKjao23ohq935a4qrorwwsen0lr` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `expenses`
--

LOCK TABLES `expenses` WRITE;
/*!40000 ALTER TABLE `expenses` DISABLE KEYS */;
INSERT INTO `expenses` VALUES (1,18.50,'2026-05-27 14:51:54.959591','Lunch during university break','2026-05-27','Lunch at restaurant','2026-05-27 14:51:54.959591',1,1),(2,5.20,'2026-05-27 14:52:35.496585','Train travel to university','2026-05-26','Train fare','2026-05-27 14:52:35.496585',2,1),(3,49.99,'2026-05-27 14:52:39.973635','Updated monthly mobile phone bill','2026-05-25','Updated phone bill','2026-05-27 14:56:42.749315',3,1),(4,12.99,'2026-05-27 14:52:44.828355','Pharmacy medicine purchase','2026-05-24','Medicine','2026-05-27 14:52:44.828355',5,1),(6,9.76,'2026-05-27 16:09:53.297555','Shopping','2026-05-26','Westfield','2026-05-27 16:10:17.178930',4,1),(8,2.56,'2026-05-27 16:31:04.350393','try 101','2026-05-19','try12','2026-05-27 16:31:04.350393',2,3),(9,55.67,'2026-05-27 21:20:54.230838','Breakfast+LUNCH','2026-05-27','Breakfast','2026-05-27 21:20:54.230838',1,3);
/*!40000 ALTER TABLE `expenses` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `user_activities`
--

DROP TABLE IF EXISTS `user_activities`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `user_activities` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `action` varchar(100) NOT NULL,
  `created_at` datetime(6) DEFAULT NULL,
  `details` text,
  `user_id` bigint DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKbe7yq8t74yxeoarmxlxevoped` (`user_id`),
  CONSTRAINT `FKbe7yq8t74yxeoarmxlxevoped` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=39 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `user_activities`
--

LOCK TABLES `user_activities` WRITE;
/*!40000 ALTER TABLE `user_activities` DISABLE KEYS */;
INSERT INTO `user_activities` VALUES (1,'LOGIN','2026-05-27 14:29:26.532393','Test User logged in',1),(2,'LOGIN','2026-05-27 14:34:59.654182','Test User logged in',1),(3,'LOGIN','2026-05-27 14:50:37.384156','Test User logged in',1),(4,'CREATE_EXPENSE','2026-05-27 14:51:54.974349','Test User added expense: Lunch at restaurant',1),(5,'CREATE_EXPENSE','2026-05-27 14:52:35.529083','Test User added expense: Train fare',1),(6,'CREATE_EXPENSE','2026-05-27 14:52:39.984160','Test User added expense: Phone bill',1),(7,'CREATE_EXPENSE','2026-05-27 14:52:44.841407','Test User added expense: Medicine',1),(8,'UPDATE_EXPENSE','2026-05-27 14:56:42.774124','Test User updated expense: Updated phone bill',1),(9,'CREATE_EXPENSE','2026-05-27 14:57:33.711673','Test User added expense: Temporary expense',1),(10,'DELETE_EXPENSE','2026-05-27 14:58:18.880987','Test User deleted expense: Temporary expense',1),(11,'LOGIN','2026-05-27 15:07:07.708923','Test User logged in',1),(12,'LOGIN','2026-05-27 15:26:50.692169','Test User logged in',1),(13,'UPDATE_USER','2026-05-27 15:30:56.473966','Admin updated user account: user@example.com',1),(14,'REGISTER','2026-05-27 15:32:11.887392','Normal User registered a new account',2),(15,'DEACTIVATE_USER','2026-05-27 15:34:39.429383','Admin deactivated user account: normal@example.com',2),(16,'LOGIN','2026-05-27 16:03:43.926032','Test User logged in',1),(17,'CREATE_EXPENSE','2026-05-27 16:09:53.310184','Test User added expense: Westfield',1),(18,'UPDATE_EXPENSE','2026-05-27 16:10:17.196189','Test User updated expense: Westfield',1),(19,'REGISTER','2026-05-27 16:29:59.018600','Kartik Patel registered a new account',3),(20,'CREATE_EXPENSE','2026-05-27 16:30:32.763059','Kartik Patel added expense: Try1',3),(21,'DELETE_EXPENSE','2026-05-27 16:30:37.097118','Kartik Patel deleted expense: Try1',3),(22,'CREATE_EXPENSE','2026-05-27 16:31:04.350393','Kartik Patel added expense: try12',3),(23,'LOGIN','2026-05-27 19:30:30.078147','Kartik Patel logged in',3),(24,'LOGIN','2026-05-27 19:31:09.567024','Test User logged in',1),(25,'UPDATE_USER','2026-05-27 19:33:56.872348','Admin updated user account: normal@example.com',2),(26,'UPDATE_USER','2026-05-27 19:34:02.600722','Admin updated user account: normal@example.com',2),(27,'UPDATE_USER','2026-05-27 19:34:04.744385','Admin updated user account: user@example.com',1),(28,'LOGIN','2026-05-27 21:06:24.601914','Test User logged in',1),(29,'LOGIN','2026-05-27 21:08:53.294771','Test User logged in',1),(30,'DEACTIVATE_USER','2026-05-27 21:10:44.798409','Admin deactivated user account: k@try.com',3),(31,'UPDATE_USER','2026-05-27 21:10:46.701451','Admin updated user account: k@try.com',3),(32,'UPDATE_USER','2026-05-27 21:10:47.825854','Admin updated user account: normal@example.com',2),(33,'DEACTIVATE_USER','2026-05-27 21:10:50.112779','Admin deactivated user account: normal@example.com',2),(34,'UPDATE_USER','2026-05-27 21:10:51.514574','Admin updated user account: normal@example.com',2),(35,'UPDATE_USER','2026-05-27 21:10:57.807280','Admin updated user account: k@try.com',3),(36,'UPDATE_USER','2026-05-27 21:11:00.776915','Admin updated user account: k@try.com',3),(37,'LOGIN','2026-05-27 21:11:53.133618','Kartik Patel logged in',3),(38,'CREATE_EXPENSE','2026-05-27 21:20:54.261976','Kartik Patel added expense: Breakfast',3);
/*!40000 ALTER TABLE `user_activities` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `created_at` datetime(6) DEFAULT NULL,
  `email` varchar(150) NOT NULL,
  `full_name` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('ADMIN','USER') NOT NULL,
  `status` enum('ACTIVE','INACTIVE') NOT NULL,
  `updated_at` datetime(6) DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UK6dotkott2kjsp8vw4d0m25fb7` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2026-05-27 14:24:31.608230','user@example.com','Test User','$2a$10$G9sd88ratji//rjKOdqjlOzWTfwS/X9hpJdmd969lpkF4QkronRf.','ADMIN','ACTIVE','2026-05-27 19:34:04.740962'),(2,'2026-05-27 15:32:11.868995','normal@example.com','Normal User','$2a$10$enY0bx2G49m/U6z0ONFoAurDVZ36wYWk.h4.FrnF55KzRkX0ed3iO','USER','ACTIVE','2026-05-27 21:10:51.509962'),(3,'2026-05-27 16:29:59.018600','k@try.com','Kartik Patel','$2a$10$N5Qfi3u0wyBJO.BmFzDcQe6fdg/MwuOP90IUIaA15iYIZ5ymDFTf6','USER','ACTIVE','2026-05-27 21:11:00.771556');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-05-27 21:23:25
