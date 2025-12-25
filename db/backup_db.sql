-- MySQL dump 10.13  Distrib 8.0.32, for Linux (x86_64)
--
-- Host: localhost    Database: db
-- ------------------------------------------------------
-- Server version	8.0.32-0ubuntu0.22.04.2

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Current Database: `db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `db`;

--
-- Table structure for table `event_rsvps`
--

DROP TABLE IF EXISTS `event_rsvps`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `event_rsvps` (
  `rsvp_id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(50) DEFAULT NULL,
  `event_id` int DEFAULT NULL,
  PRIMARY KEY (`rsvp_id`),
  KEY `user_id` (`user_id`),
  KEY `event_id` (`event_id`),
  CONSTRAINT `event_rsvps_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`username`) ON DELETE CASCADE,
  CONSTRAINT `event_rsvps_ibfk_2` FOREIGN KEY (`event_id`) REFERENCES `events` (`event_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `event_rsvps`
--

LOCK TABLES `event_rsvps` WRITE;
/*!40000 ALTER TABLE `event_rsvps` DISABLE KEYS */;
INSERT INTO `event_rsvps` VALUES (1,'user',1),(2,'user',3),(3,'user',7),(4,'user',2),(5,'user',5),(6,'user',8),(7,'user',3),(8,'user',6);
/*!40000 ALTER TABLE `event_rsvps` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `events`
--

DROP TABLE IF EXISTS `events`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `events` (
  `event_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `summary` text,
  `description` text,
  `datetime` datetime DEFAULT NULL,
  `location` varchar(100) DEFAULT NULL,
  `status` enum('public','private') DEFAULT NULL,
  `organisation_id` int DEFAULT NULL,
  PRIMARY KEY (`event_id`),
  KEY `organisation_id` (`organisation_id`),
  CONSTRAINT `events_ibfk_1` FOREIGN KEY (`organisation_id`) REFERENCES `organisations` (`organisation_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `events`
--

LOCK TABLES `events` WRITE;
/*!40000 ALTER TABLE `events` DISABLE KEYS */;
INSERT INTO `events` VALUES (1,'Park Cleanup','Join us to clean up the local park.','We are organizing a park cleanup event to make our community park a better place for everyone. All volunteers are welcome to participate in this event. We will provide all necessary equipment including gloves, trash bags, and safety vests. Snacks and drinks will be available for all volunteers. Let’s come together to make our park a cleaner and safer place for everyone to enjoy.','2024-06-15 09:00:00','Central Park','public',1),(2,'Beach Cleanup','Help us clean up the beach.','Join our efforts to clean up the local beach. This is a great opportunity to contribute to the community and enjoy a day at the beach. Volunteers will be provided with all necessary supplies including gloves, trash bags, and sunscreen. We will also have water and snacks available to keep everyone hydrated and energized. Let’s work together to keep our beaches clean and beautiful for everyone to enjoy.','2024-07-01 10:00:00','Sunny Beach','public',1),(3,'Neighborhood Cleanup','Clean up your neighborhood.','We are organizing a neighborhood cleanup event. This event aims to bring together community members to clean up the streets and public areas in our neighborhood. Volunteers will be provided with all necessary equipment and safety gear. Refreshments will be available for all participants. This is a great way to meet your neighbors and contribute to making our community a better place to live.','2024-07-15 08:00:00','Downtown Area','public',1),(4,'Food Drive','Help us collect and distribute food to those in need.','Our food drive event aims to collect non-perishable food items and distribute them to families in need. Volunteers are needed to help with the collection, sorting, and distribution of food items. This event is a great opportunity to make a positive impact on the lives of those in need in our community. Please come and help us make a difference.','2024-06-20 10:00:00','Community Center','public',2),(5,'Soup Kitchen','Serve meals to those in need.','Join us at the soup kitchen to serve hot meals to the community. Volunteers will be involved in meal preparation, serving, and cleanup. This is a wonderful opportunity to provide a warm meal and a friendly face to those who need it most. We welcome volunteers of all ages to come and help us serve the community.','2024-07-05 12:00:00','Local Soup Kitchen','public',2),(6,'Food Packing','Pack food for distribution.','Help us pack food items that will be distributed to families in need. Volunteers will assist with sorting and packing food items into boxes. This event is crucial to our efforts in ensuring that no one in our community goes hungry. Join us at our warehouse to lend a helping hand. Your support is greatly appreciated.','2024-07-20 09:00:00','Food Bank Warehouse','private',2),(7,'Pet Adoption Day','Assist in finding loving homes for rescued pets.','Join us for a day dedicated to finding loving homes for our rescued pets. Volunteers are needed to help with the adoption process, including setting up the venue, managing paperwork, and interacting with potential adopters. This event is a wonderful opportunity to make a difference in the lives of these animals. Your help can make a huge impact.','2024-06-25 11:00:00','Animal Shelter','private',3),(8,'Fundraising Gala','Support our animal rescue efforts.','Attend our fundraising gala to support the animal rescue. This formal event will include dinner, a silent auction, and entertainment. All proceeds will go towards our animal rescue operations. Volunteers are needed to help with event setup, registration, and managing the auction. Your support will help us save more animals and provide them with the care they need.','2024-07-10 18:00:00','Grand Hotel','public',3),(9,'Volunteer Training','Training session for new volunteers.','We are hosting a training session for new volunteers. Learn how you can help at our shelter, from animal care to administrative tasks. This session will provide all the necessary information and skills to get started as a volunteer. Refreshments will be provided. We look forward to welcoming you to our team.','2024-07-25 14:00:00','Animal Shelter','public',3);
/*!40000 ALTER TABLE `events` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `organisation_records`
--

DROP TABLE IF EXISTS `organisation_records`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `organisation_records` (
  `record_id` int NOT NULL AUTO_INCREMENT,
  `user_id` varchar(50) DEFAULT NULL,
  `organisation_id` int DEFAULT NULL,
  `post_notification` tinyint(1) DEFAULT '0',
  `event_notification` tinyint(1) DEFAULT '0',
  PRIMARY KEY (`record_id`),
  KEY `user_id` (`user_id`),
  KEY `organisation_id` (`organisation_id`),
  CONSTRAINT `organisation_records_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`username`) ON DELETE CASCADE,
  CONSTRAINT `organisation_records_ibfk_2` FOREIGN KEY (`organisation_id`) REFERENCES `organisations` (`organisation_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `organisation_records`
--

LOCK TABLES `organisation_records` WRITE;
/*!40000 ALTER TABLE `organisation_records` DISABLE KEYS */;
INSERT INTO `organisation_records` VALUES (1,'user',1,0,0),(2,'user',2,0,0),(3,'user',3,0,0),(4,'manager',1,0,0);
/*!40000 ALTER TABLE `organisation_records` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `organisations`
--

DROP TABLE IF EXISTS `organisations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `organisations` (
  `organisation_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(100) DEFAULT NULL,
  `description` text,
  PRIMARY KEY (`organisation_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `organisations`
--

LOCK TABLES `organisations` WRITE;
/*!40000 ALTER TABLE `organisations` DISABLE KEYS */;
INSERT INTO `organisations` VALUES (1,'Community Clean Up','An organisation dedicated to cleaning up local communities by organizing regular cleanup events.'),(2,'Food Bank','An organisation focused on collecting and distributing food to those in need within the community.'),(3,'Animal Rescue','An organisation aimed at rescuing stray animals and finding them loving homes.');
/*!40000 ALTER TABLE `organisations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `posts`
--

DROP TABLE IF EXISTS `posts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `posts` (
  `post_id` int NOT NULL AUTO_INCREMENT,
  `organisation_id` int DEFAULT NULL,
  `title` varchar(100) DEFAULT NULL,
  `timestamp` datetime DEFAULT NULL,
  `text` text,
  `status` enum('public','private') DEFAULT NULL,
  PRIMARY KEY (`post_id`),
  KEY `organisation_id` (`organisation_id`),
  CONSTRAINT `posts_ibfk_1` FOREIGN KEY (`organisation_id`) REFERENCES `organisations` (`organisation_id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `posts`
--

LOCK TABLES `posts` WRITE;
/*!40000 ALTER TABLE `posts` DISABLE KEYS */;
INSERT INTO `posts` VALUES (1,1,'Volunteers needed for park cleanup','2024-06-09 10:00:00','We need more volunteers for our upcoming park cleanup event. Please sign up if you can help make our park beautiful again. All necessary equipment will be provided, and refreshments will be available for all volunteers. This is a great opportunity to give back to the community and make a tangible difference.','public'),(2,1,'Beach cleanup event details','2024-06-10 11:00:00','Join us for a beach cleanup event. Let’s keep our beaches clean and safe for everyone. We will provide all necessary supplies including gloves, trash bags, and sunscreen. Snacks and water will be available for all participants. This event is a great way to enjoy the beach while making a positive impact.','public'),(3,1,'Neighborhood cleanup volunteers','2024-06-11 12:00:00','We are looking for volunteers to help clean up the downtown area. Your participation is greatly appreciated. Volunteers will be provided with all necessary equipment and safety gear. This is a fantastic opportunity to meet your neighbors and contribute to the cleanliness of our community.','public'),(4,2,'Food drive donations needed','2024-06-12 10:00:00','We are accepting food donations for our upcoming food drive. Every little bit helps, so please contribute if you can. Non-perishable food items such as canned goods, pasta, and rice are particularly needed. Your donations will make a big difference in the lives of families in our community.','public'),(5,2,'Soup kitchen volunteers','2024-06-13 11:00:00','We need volunteers to help serve meals at the soup kitchen. Sign up today to make a difference. Volunteers will assist with meal preparation, serving, and cleanup. This is a great opportunity to provide a warm meal and a friendly face to those in need.','public'),(6,2,'Food packing event','2024-06-14 12:00:00','Join us for a food packing event at our warehouse. Help us prepare food items for distribution. Volunteers will assist with sorting and packing food items into boxes. This event is crucial to our efforts in ensuring that no one in our community goes hungry.','public'),(7,3,'Pet adoption event volunteers','2024-06-15 10:00:00','Our pet adoption day is coming up soon, and we need volunteers to help with the event. Come and join us in finding homes for these wonderful pets. Volunteers will assist with setting up the venue, managing paperwork, and interacting with potential adopters. Your help can make a huge difference in the lives of these animals.','public'),(8,3,'Fundraising gala tickets','2024-06-16 11:00:00','Tickets for our fundraising gala are now available. Support our animal rescue efforts by attending this special event. The gala will include dinner, a silent auction, and entertainment. All proceeds will go towards our rescue operations, helping us save more animals.','public'),(9,3,'Volunteer training session','2024-06-17 12:00:00','We are hosting a volunteer training session for new members. Learn how you can contribute to our animal rescue operations. The session will cover everything from animal care to administrative tasks. Refreshments will be provided. We look forward to welcoming you to our team.','public');
/*!40000 ALTER TABLE `posts` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `roles`
--

DROP TABLE IF EXISTS `roles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `roles` (
  `role_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(50) DEFAULT NULL,
  `description` text,
  PRIMARY KEY (`role_id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `roles`
--

LOCK TABLES `roles` WRITE;
/*!40000 ALTER TABLE `roles` DISABLE KEYS */;
INSERT INTO `roles` VALUES (1,'admin','Volunteer role with the ability to participate in events.'),(2,'manager','Manager role with privileges to create and manage events and posts.'),(3,'admin','Administrator role with full access to the system.');
/*!40000 ALTER TABLE `roles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `username` varchar(50) NOT NULL,
  `first_name` varchar(50) DEFAULT NULL,
  `last_name` varchar(50) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `email` varchar(100) DEFAULT NULL,
  `role_id` int DEFAULT NULL,
  PRIMARY KEY (`username`),
  KEY `role_id` (`role_id`),
  CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`role_id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES ('admin','admin','admin','$argon2id$v=19$m=65536,t=3,p=4$meUn4qjAQtUwY+bI3lQ37A$BaPuZDkdxGjrz4ufQRKKLf7XXpCmacg4qLjcydWzFgU','admin@gmail.com',3),('manager','manager','manager','$argon2id$v=19$m=65536,t=3,p=4$pjTL8jM4vzIFx/TPoYL4rA$ikDE2gZZnhWw7YVMqTSs02+zGj18NbB2bCJDcOud8KA','manager@gmail.com',2),('user','user','user','$argon2id$v=19$m=65536,t=3,p=4$z094oZ4zGvb4/jKg1DWwuA$FPwB76Jckpm+omRnWf8ma59RJn8qnaORg93jVosT27I','user@gmail.com',1);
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

-- Dump completed on 2024-06-12  4:32:02
