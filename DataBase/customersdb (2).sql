-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: מאי 25, 2026 בזמן 11:27 AM
-- גרסת שרת: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `customersdb`
--
CREATE DATABASE IF NOT EXISTS `customersdb` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE `customersdb`;

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `chomarim`
--

CREATE TABLE `chomarim` (
  `chomarimId` int(11) NOT NULL,
  `customerId` int(11) DEFAULT NULL,
  `expenseTypeId` int(11) DEFAULT NULL,
  `chomarimCategory` varchar(250) NOT NULL,
  `amount` decimal(10,2) DEFAULT NULL,
  `updateDate` date DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `chomarim`
--

INSERT INTO `chomarim` (`chomarimId`, `customerId`, `expenseTypeId`, `chomarimCategory`, `amount`, `updateDate`) VALUES
(13, 11, 1, 'Sapak', 15.00, '2025-01-30'),
(14, 11, 1, 'Sapak', 150.00, '2025-01-30'),
(15, 15, NULL, 'Sapak', 500.00, '2025-02-01'),
(16, 1, 1, '', 0.00, NULL),
(17, 14, NULL, '', 700.00, '2025-03-30'),
(18, 1, 1, '', 5656.00, '2025-07-11'),
(19, 20, NULL, '', 3000.00, '2025-07-11'),
(20, 20, NULL, '', 67676.00, '2025-07-11'),
(21, 21, NULL, '', 3456.00, '2025-07-11'),
(22, 1, 1, '', 1234.00, '2025-07-14'),
(23, 15, NULL, '', 4321.00, '2025-07-16'),
(24, 15, NULL, '', 654.00, '2025-07-16'),
(25, 15, 1, '', 4544.00, '2025-07-16'),
(26, 15, 1, '', 111.00, '2025-07-16'),
(27, 15, 1, 'ניסיון', 4343.00, '2025-07-16'),
(28, 15, 1, 'שחור', 3232.00, '2025-07-16'),
(29, 1, 1, 'חוב לספק: המרכז לכלי עבודה', 1234.00, '2025-07-17'),
(30, 21, 1, 'חומר שחור', 800.00, '2025-07-18'),
(31, 1, 1, 'חוב לספק: ספק בסט', 9070.00, '2025-07-18'),
(32, 1, 1, 'חוב לספק: אחד מהעיר', 5000.00, '2025-07-18'),
(33, 1, 1, 'חוב לספק: אחד מהעיר', 100.00, '2025-12-08'),
(34, 14, 1, 'junrho ajurho', 700.00, '2025-12-09'),
(35, 22, 1, 'חומר בניה', 250.00, '2025-12-10'),
(36, 22, 1, 'פועל', 300.00, '2025-12-10'),
(37, 1, 1, 'חוב לספק: ספק ללא ספק', 400.00, '2025-12-10');

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `customer`
--

CREATE TABLE `customer` (
  `customerId` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `name` varchar(20) NOT NULL,
  `adress` varchar(40) NOT NULL,
  `phoneNumber` varchar(10) NOT NULL,
  `customerStatus` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `customer`
--

INSERT INTO `customer` (`customerId`, `userId`, `name`, `adress`, `phoneNumber`, `customerStatus`) VALUES
(1, 1, 'choen', 'bnei brak', '0556667777', 2),
(2, 1, 'Moshe', 'jerusalem', '0556668888', 2),
(3, 1, 'levi 2', 'jerusalem 2', '0556668822', 1),
(5, 3, 'lakoach', 'yaffo', '0556664488', 1),
(6, 1, 'Aviv', 'Petch Tikva', '0554487585', 0),
(7, 1, 'Ami', 'Park', '0548789865', 0),
(8, 1, 'Ariel', 'sabonim', '0554442211', 1),
(9, 1, 'Gadi', 'Nof Ayalon', '0552222365', 1),
(10, 1, 'Shimon', 'Rosh Pinah', '0055888745', 1),
(11, 1, 'יצחק', 'אהרון דב', '04256589', 1),
(12, 1, 'משה', 'אהרון דב', '0552685478', 1),
(13, 1, 'יוסף', 'כהנמן', '0523658745', 1),
(14, 1, 'שמעון', 'יהודה הנשיא', '054586584', 1),
(15, 1, 'לוי', 'לוי יצחק 84', '054845484', 1),
(16, 1, 'חיים', 'יהדה הלוי', '0548456532', 0),
(17, 1, 'לוי', 'לוי אשכול 2', '0544785658', 2),
(18, 1, 'בן', 'בנימין אברהם', '0542356845', 0),
(19, 1, 'בנימין', 'בנימין', '05445646', 0),
(20, 1, 'אברהם', 'זבולון 7', '0556787678', 1),
(21, 1, 'שלום עליכם', 'שלום עליכם 10', '0556667788', 1),
(22, 1, 'יעקב שלום', 'יקב 10', '0556667788', 1),
(23, 1, 'משה', 'משה', '055555555', 0),
(24, 1, 'משה משה', 'י-ם', '0556667788', 0),
(25, 1, 'תמר תמר', 'תמרי 10', '0556667784', 0),
(26, 1, 'אבי', 'אבי 55', '023435654', 0),
(27, 1, 'יהודה', 'יהודה 10', '0778889878', 0),
(28, 1, 'לקוח', 'לקוח 10', '0558885658', 1);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `documents`
--

CREATE TABLE `documents` (
  `documentId` int(11) NOT NULL,
  `customerId` int(11) NOT NULL,
  `documentName` varchar(255) NOT NULL,
  `filePath` varchar(255) NOT NULL,
  `uploadDate` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `documents`
--

INSERT INTO `documents` (`documentId`, `customerId`, `documentName`, `filePath`, `uploadDate`) VALUES
(1, 11, '1.jpg', '/src/uploads/1738272176056-1.jpg', '2025-01-30 00:00:00'),
(2, 11, '1.jpg', '/src/uploads/1738272930187-1.jpg', '2025-01-30 00:00:00'),
(3, 11, '2.jpg', '/src/uploads/1738273072384-2.jpg', '2025-01-30 00:00:00'),
(4, 11, '1.jpg', '/src/uploads/1738273309016-1.jpg', '2025-01-30 00:00:00'),
(5, 11, '1.jpg', '/src/uploads/1738273382952-1.jpg', '2025-01-30 00:00:00'),
(6, 12, '1.jpg', '/src/uploads/1738278234692-1.jpg', '2025-01-30 00:00:00'),
(7, 13, '1.jpg', '/src/uploads/1738278397539-1.jpg', '2025-01-30 00:00:00'),
(10, 15, 'scan0002.jpg', '/src/uploads/1738616674011-scan0002.jpg', '2025-02-03 00:00:00'),
(11, 15, 'scan0002.jpg', '/uploads/1738617991658-scan0002.jpg', '2025-02-03 00:00:00'),
(12, 15, 'scan0003.jpg', '1738622337949-scan0003.jpg', '2025-02-03 00:00:00'),
(14, 15, 'scan0002.jpg', '1738659724931-scan0002.jpg', '2025-02-04 00:00:00'),
(18, 20, 'ALIDEAL cart.png', '1752241456775-ALIDEAL cart.png', '2025-07-11 00:00:00'),
(19, 20, 'saraf.pdf', '1752241472607-saraf.pdf', '2025-07-11 00:00:00'),
(20, 21, 'saraf.pdf', '1752242516880-saraf.pdf', '2025-07-11 00:00:00'),
(22, 21, '51OG0AKwa0L._AC_SX575_.jpg', '1752818521638-51OG0AKwa0L._AC_SX575_.jpg', '2025-07-18 00:00:00'),
(23, 22, 'Group 55.png', '1765352825888-Group 55.png', '2025-12-10 00:00:00');

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `expensetypes`
--

CREATE TABLE `expensetypes` (
  `expenseTypeId` int(11) NOT NULL,
  `expenseTypeName` varchar(70) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `expensetypes`
--

INSERT INTO `expensetypes` (`expenseTypeId`, `expenseTypeName`) VALUES
(1, 'someType');

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `payments`
--

CREATE TABLE `payments` (
  `paymentId` int(11) NOT NULL,
  `customerId` int(11) NOT NULL,
  `userId` int(11) DEFAULT NULL,
  `amount` int(10) NOT NULL,
  `paymentDate` date NOT NULL,
  `isPaid` tinyint(1) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `payments`
--

INSERT INTO `payments` (`paymentId`, `customerId`, `userId`, `amount`, `paymentDate`, `isPaid`) VALUES
(1, 1, 1, 2000, '2024-12-03', 0),
(3, 3, 1, 5000, '2024-12-18', 1),
(5, 2, 3, 6000, '2024-12-18', 1),
(6, 3, 1, 5000, '2024-12-17', 1),
(7, 3, 1, 7010, '2024-12-17', 1),
(8, 3, 1, 7010, '2024-12-17', 1),
(9, 3, 1, 7510, '2024-12-17', 1),
(10, 2, 1, 7452, '2024-12-17', 1),
(11, 2, 1, 2400, '2024-12-17', 1),
(12, 11, NULL, 50, '2025-01-30', 1),
(13, 11, NULL, 150, '2025-01-30', 1),
(14, 11, NULL, 1440, '2025-01-30', 1),
(15, 12, NULL, 135, '2025-01-30', 1),
(16, 12, NULL, 1550, '2025-01-30', 1),
(17, 13, NULL, 150, '2025-01-30', 1),
(18, 13, NULL, 1550, '2025-01-30', 1),
(19, 14, NULL, 150, '2025-01-30', 1),
(20, 14, NULL, 1400, '2025-01-30', 1),
(21, 15, NULL, 150, '2025-01-30', 1),
(22, 15, NULL, 154, '2025-01-30', 1),
(23, 20, NULL, 200, '2025-07-11', 1),
(24, 15, NULL, 444, '2025-07-16', 1),
(25, 21, NULL, 1200, '2025-07-18', 1),
(26, 20, NULL, 900, '2025-07-18', 1),
(27, 20, NULL, 2000, '2025-07-18', 1),
(28, 20, NULL, 400, '2025-07-18', 1),
(29, 15, NULL, 4050, '2025-07-18', 1),
(30, 10, NULL, 345, '2025-07-18', 1),
(31, 10, NULL, 300, '2025-07-18', 1),
(32, 9, NULL, 200, '2025-07-18', 1),
(33, 9, NULL, 600, '2025-07-18', 1),
(34, 11, NULL, 4000, '2025-07-18', 1),
(35, 12, NULL, 500, '2025-07-18', 1),
(36, 8, NULL, 9000, '2025-07-18', 1),
(37, 8, NULL, 3500, '2025-07-18', 1),
(38, 12, NULL, 7000, '2025-07-18', 1),
(39, 3, NULL, 6007, '2025-07-18', 1),
(40, 3, NULL, 7050, '2025-07-18', 1),
(41, 13, NULL, 8000, '2025-07-18', 1),
(42, 14, NULL, 6000, '2025-07-18', 1),
(43, 15, NULL, 6900, '2025-07-18', 1),
(44, 15, NULL, 30000, '2025-07-18', 1),
(45, 11, NULL, 6070, '2025-07-18', 1),
(46, 15, NULL, 50000, '2025-07-18', 1),
(47, 11, NULL, 6777, '2025-07-18', 1),
(48, 10, NULL, 2000, '2025-07-18', 1),
(49, 10, NULL, 40000, '2025-07-18', 1),
(50, 14, NULL, 566, '2025-12-09', 1),
(51, 22, NULL, 1000, '2025-12-10', 1);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `projects`
--

CREATE TABLE `projects` (
  `projectId` int(11) NOT NULL,
  `customerId` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('Lead','In Progress','Completed','Cancelled') DEFAULT 'Lead',
  `startDate` date DEFAULT NULL,
  `endDate` date DEFAULT NULL,
  `address` varchar(200) DEFAULT NULL,
  `estimatedBudget` decimal(10,2) DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `projects`
--

INSERT INTO `projects` (`projectId`, `customerId`, `name`, `description`, `status`, `startDate`, `endDate`, `address`, `estimatedBudget`) VALUES
(1, 28, 'שיפוץ דירה', 'שיפוץ מהיסוד כולל שבירה', 'In Progress', '2026-05-12', '2026-06-05', 'אבו שלום 10', 150005.00),
(2, 28, 'שיפוץ כהן מאור החיים', 'שיפוץ מטבח + יחידה', 'Cancelled', '2026-05-13', '2026-06-23', 'תל אביב העירייה', 15000.00),
(3, 1, 'שיפוץ מטבח ופינת אוכל', 'החלפת ארונות עץ, משטח קוורץ, חיפוי זכוכית וברזי נירוסטה.', 'In Progress', '2026-04-20', NULL, 'רמת גן · רחוב ביאליק 12', 118000.00),
(4, 2, 'חדר רחצה ראשי — החלפה מלאה', 'אינסטלציה, אריחים גדולים, תאורת שקעים וארון כפול תלוי.', 'Lead', '2026-05-09', NULL, 'חיפה · שדרות הנשיא 88', 67000.00),
(5, 3, 'הרחבת דירה — קיר דופלקס', 'תוספת חדר שינה, חיזוק קונסטרוקציה והנמכות תקרה לתאורה.', 'In Progress', '2026-03-30', '2026-08-12', 'ירושלים · רחוב פינס 6', 285000.00),
(6, 8, 'צביעת דירה ותיקוני טיח', 'קומה שלמה, תקרות וקירות חיצוניים פנימיים, סיום כולל ניקוי.', 'Completed', '2026-01-14', '2026-04-30', 'נתניה · רחוב הרצל 140', 34000.00),
(7, 9, 'פיתוח חצר ומדרכות טבעי דק', 'סיפון דק איפאה, תאורת גן נמוכה והטיה למים.', 'In Progress', '2026-05-04', NULL, 'כפר סבא · רחוב ויצמן 34', 92000.00),
(8, 10, 'חידוש חשמל תלת־פאזי לדופלקס', 'תוכנית מאושרת חברת חשמל, לוחות חדשים ונקודות למזגנים.', 'Cancelled', '2026-03-15', NULL, 'באר שבע · רחוב רגר 22', 55000.00);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `quotes`
--

CREATE TABLE `quotes` (
  `quoteId` int(11) NOT NULL,
  `customerId` int(11) NOT NULL,
  `projectId` int(11) DEFAULT NULL,
  `title` varchar(200) NOT NULL,
  `description` text DEFAULT NULL,
  `amount` decimal(10,2) NOT NULL,
  `status` enum('Draft','Sent','Accepted','Rejected') DEFAULT 'Draft',
  `issueDate` date NOT NULL,
  `validUntil` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `sticky_notes`
--

CREATE TABLE `sticky_notes` (
  `id` int(11) NOT NULL,
  `title` varchar(100) DEFAULT '',
  `content` text DEFAULT NULL,
  `color` varchar(20) DEFAULT '#ffeb3b',
  `position_x` int(11) DEFAULT 0,
  `position_y` int(11) DEFAULT 0,
  `width` int(11) DEFAULT 200,
  `height` int(11) DEFAULT 200,
  `created_at` datetime DEFAULT current_timestamp(),
  `updated_at` datetime DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  `is_deleted` tinyint(1) DEFAULT 0,
  `userId` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `sticky_notes`
--

INSERT INTO `sticky_notes` (`id`, `title`, `content`, `color`, `position_x`, `position_y`, `width`, `height`, `created_at`, `updated_at`, `is_deleted`, `userId`) VALUES
(1, 'זמינות קבלן משנה', 'לבדוק זמינות של קבלן משנה לטיח.', '#8bc34a', 50, 50, 200, 200, '2025-07-11 15:25:21', '2025-12-10 14:41:23', 0, 1),
(2, 'פגישה עם הספק', 'מחר בשעה 10:00 פגישה עם הספק החדש', '#f44336', 316, 51, 200, 200, '2025-07-11 15:25:21', '2026-05-13 12:22:20', 0, 1),
(3, 'התראות', 'להוסיף מערכת התראות למערכת CRM', '#f44336', 72, 530, 200, 200, '2025-07-11 15:25:21', '2026-05-14 13:28:51', 0, 1),
(4, 'פתק חדש', 'כתוב כאן...', '#ffeb3b', 550, 50, 200, 200, '2025-07-11 15:33:56', '2025-07-11 15:34:21', 1, 1),
(6, 'פתק חדש', 'כתוב כאן...', '#ffeb3b', 800, 50, 200, 200, '2025-07-11 16:35:48', '2025-07-11 16:36:02', 1, 1),
(7, 'פתק חדש', 'כתוב כאן...', '#ffeb3b', 831, 279, 163, 213, '2025-07-11 16:38:36', '2025-12-10 14:36:09', 1, 1),
(8, 'אישור מקדמה', 'לבדוק אם התקבל אישור תשלום מקדמה.ן...', '#e91e63', 324, 300, 200, 200, '2025-07-11 16:38:43', '2025-12-10 14:41:04', 0, 1),
(9, 'הצעת מחיר', 'לשלוח הצעת מחיר מעודכנת ללקוח.', '#ffeb3b', 566, 76, 200, 200, '2025-07-17 09:21:40', '2026-05-18 16:56:16', 0, 1),
(10, 'פתק חדש', 'חשוב לזכור!', '#00bcd4', 309, 47, 278, 225, '2025-07-18 09:05:16', '2025-12-10 14:35:59', 1, 1),
(11, 'פתק חדש', 'ן...', '#ffeb3b', 800, 50, 200, 200, '2025-12-10 14:35:35', '2025-12-10 14:36:06', 1, 1),
(12, 'פגישה לקוח', 'כתלתאם פגישה עם הלקוח לפני תחילת העבודותוב כאן...', '#e91e63', 644, 460, 229, 232, '2025-12-10 14:36:11', '2026-05-18 14:29:28', 0, 1),
(13, 'צבע קירות', 'כתוב כאן...לאשר מול הלקוח את צבעי הקירות/ריצוף.', '#8bc34a', 801, 300, 200, 200, '2025-12-10 14:36:12', '2025-12-10 14:40:47', 0, 1),
(14, 'פתק חדש', 'כתוב כאן...', '#00bcd4', 804, 53, 200, 200, '2025-12-10 14:36:13', '2025-12-10 14:36:30', 0, 1),
(15, 'פתק חדש', 'כאן אתה כותב תזכורות..', '#ff9800', 1018, 163, 200, 200, '2025-12-10 15:02:01', '2025-12-10 15:02:29', 1, 1),
(16, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 69, 294, 200, 200, '2026-05-14 11:12:04', '2026-05-14 13:28:44', 0, 1),
(17, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 324, 522, 200, 200, '2026-05-14 11:12:05', '2026-05-14 13:28:59', 0, 1),
(18, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 1550, 50, 200, 200, '2026-05-14 11:12:06', '2026-05-14 11:12:06', 0, 1),
(19, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 1800, 50, 200, 200, '2026-05-14 11:12:06', '2026-05-14 11:12:06', 0, 1),
(20, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 2050, 50, 200, 200, '2026-05-14 11:12:06', '2026-05-14 11:12:06', 0, 1),
(21, 'פתק חדש', 'כתוב כאן...', '#dbeafe', 2300, 50, 200, 200, '2026-05-14 11:12:07', '2026-05-14 11:12:07', 0, 1);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `suppliers`
--

CREATE TABLE `suppliers` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `notes` mediumtext DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT 0,
  `userId` int(11) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- הוצאת מידע עבור טבלה `suppliers`
--

INSERT INTO `suppliers` (`id`, `name`, `phone`, `address`, `email`, `notes`, `is_deleted`, `userId`) VALUES
(1, 'אלקטרה מוצרי חשמל', '03-1234567', 'בית העיר', 'info@electra.co.il', 'מוצרי חשמל בזול', 0, 1),
(2, 'צמרת אספקה', '04-7654321', '??\' ?????? 10, ????', 'info@tsameret.co.il', '????? ?????', 1, 1),
(3, 'טוביה', '02-1112233', '??\' ??? 15, ???????', 'express@build.co.il', '??? ?????? ???', 1, 1),
(4, '????? ???? ?????', '08-3334444', '???\"?, ??? ???', 'tools@center.co.il', '????? ?????? ?? ??? ?????', 1, 1),
(5, '???? ????', '03-5556666', '??\' ????? 20, ??? ???', 'direct@electric.co.il', '?????? ????', 1, 1),
(6, '?????? ????? ????', '03-1234567', '??\' ????? 75, ?? ????', 'info@electra.co.il', '??? ????? ????', 1, 1),
(7, 'אלקטרה מוצרי חשמל', '03-1234567', 'רח\' החשמל 5, תל אביב', 'info@electra.co.il', 'ספק מוצרי חשמל', 1, 1),
(8, 'צמרת אספקה', '04-7654321', 'רח\' האספקה 10, חיפה', 'info@tsameret.co.il', 'חומרי בניין', 0, 1),
(9, 'אקספרס חומרי בניין', '02-1112233', 'רח\' יפו 15, ירושלים', 'express@build.co.il', 'צבע וחומרי גמר', 0, 1),
(10, 'המרכז לכלי עבודה', '08-3334444', 'אזה\"ת, באר שבע', 'tools@center.co.il', 'השכרה ומכירה של כלי עבודה', 0, 1),
(11, 'חשמל ישיר', '03-5556666', 'רח\' החשמל 20, בני ברק', 'direct@electric.co.il', 'אביזרי חשמל', 0, 1),
(12, 'ספק ללא ספק', '05484575998', 'תל ארץ', 'email@gmail.com', '', 0, 1),
(13, 'ספק בסט', '05476878974', 'אבני נזר', 'rfrfrf@gmail.com', 'הערה חשובה', 0, 1),
(14, 'אחד מהעיר', '0899997878', 'ירושלים 12', 'retret@gmail.com', 'זמין רוב היום', 0, 1),
(15, 'ספק חדש', '0998887654', 'מודיעין', '', '', 0, 1);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `supplier_debts`
--

CREATE TABLE `supplier_debts` (
  `id` int(11) NOT NULL,
  `userId` int(11) NOT NULL DEFAULT 1,
  `supplier_id` int(11) NOT NULL,
  `customerId` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `description` mediumtext DEFAULT NULL,
  `created_at` datetime DEFAULT current_timestamp(),
  `payment_status` enum('unpaid','paid') DEFAULT 'unpaid',
  `paid_at` datetime DEFAULT NULL,
  `is_deleted` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- הוצאת מידע עבור טבלה `supplier_debts`
--

INSERT INTO `supplier_debts` (`id`, `userId`, `supplier_id`, `customerId`, `amount`, `description`, `created_at`, `payment_status`, `paid_at`, `is_deleted`) VALUES
(1, 1, 1, 1, 1500.00, '????? ????', '2025-03-30 09:10:11', 'paid', '2025-03-30 09:25:09', 1),
(2, 1, 2, 1, 750.50, '????? ?????', '2025-03-30 09:10:11', 'paid', '2025-07-18 09:17:58', 1),
(3, 1, 3, 2, 3200.75, '??? ?????? ???', '2025-03-30 09:10:11', 'paid', '2025-07-16 05:47:32', 1),
(4, 1, 1, 1, 1500.00, 'רכישת מקרר', '2025-03-30 09:11:48', 'paid', '2025-07-11 10:51:33', 1),
(5, 1, 2, 1, 750.50, 'חומרי בניין', '2025-03-30 09:11:48', 'paid', '2025-07-18 09:18:32', 1),
(6, 1, 3, 2, 3200.75, 'צבע וחומרי גמר', '2025-03-30 09:11:48', 'paid', '2025-07-16 05:47:26', 1),
(7, 1, 1, 2, 750.25, 'רכישת חומרי אינסטלציה', '2025-03-30 09:26:30', 'paid', '2025-07-04 14:43:00', 1),
(8, 1, 1, 1, 1212.00, 'חוב דוגמא', '2025-07-11 12:21:07', 'unpaid', NULL, 0),
(9, 1, 10, 1, 5656.00, 'חוב חוב', '2025-07-11 14:28:12', 'paid', '2025-07-11 16:58:38', 1),
(10, 1, 12, 1, 1234.00, 'חוב קל', '2025-07-14 00:14:06', 'unpaid', NULL, 1),
(11, 1, 10, 1, 1234.00, 'כלי עבודה', '2025-07-17 09:21:13', 'paid', '2025-07-18 09:29:30', 0),
(12, 1, 13, 1, 9070.00, 'חוב ישן', '2025-07-18 09:04:56', 'paid', '2025-07-18 09:29:27', 0),
(13, 1, 14, 1, 5000.00, 'חומרי השלמה לפינישים', '2025-07-18 09:28:36', 'paid', '2025-10-21 21:08:13', 1),
(14, 1, 14, 1, 100.00, 'juc eyi', '2025-12-08 08:41:24', 'paid', '2025-12-08 08:41:28', 1),
(15, 1, 12, 1, 400.00, 'חוב', '2025-12-10 15:01:14', 'paid', '2025-12-10 15:01:18', 1);

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `test`
--

CREATE TABLE `test` (
  `Test` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- מבנה טבלה עבור טבלה `user`
--

CREATE TABLE `user` (
  `userId` int(11) NOT NULL,
  `userName` varchar(15) NOT NULL,
  `password` varchar(60) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- הוצאת מידע עבור טבלה `user`
--

INSERT INTO `user` (`userId`, `userName`, `password`) VALUES
(1, 'yosi', '$2a$10$2s8LfaGWkakofBVECCbQceMrhEWx7VkVGue9bMMxi8C3qpq3X8LOW'),
(2, 'YosefAmrani1', 'YosefAmrani1'),
(3, 'Danss', 'Fuxss'),
(4, 'sara', '$2a$10$WbLEEdbZWrrrHWVdr1AsKu0mKRa1rc4o5U9xolHgK90FwcIuQO4Aq'),
(5, 'אבי', '$2a$10$fcNe9HFYlr9EeR6Ty4yRkOEsXhaqw3wQVu6OJqi5e4aRUS37j3U8u'),
(7, 'popo', '$2a$10$e7Vszr7IHDi/CIikCOfjeuv89WFlWeEwPGmcPeoJ6M0QF4OCe.1zW');

--
-- Indexes for dumped tables
--

--
-- אינדקסים לטבלה `chomarim`
--
ALTER TABLE `chomarim`
  ADD PRIMARY KEY (`chomarimId`),
  ADD KEY `fk_customer` (`customerId`),
  ADD KEY `fk_expenseTypes` (`expenseTypeId`);

--
-- אינדקסים לטבלה `customer`
--
ALTER TABLE `customer`
  ADD PRIMARY KEY (`customerId`),
  ADD KEY `FK_customer_rseId` (`userId`);

--
-- אינדקסים לטבלה `documents`
--
ALTER TABLE `documents`
  ADD PRIMARY KEY (`documentId`),
  ADD KEY `customerId` (`customerId`);

--
-- אינדקסים לטבלה `expensetypes`
--
ALTER TABLE `expensetypes`
  ADD PRIMARY KEY (`expenseTypeId`);

--
-- אינדקסים לטבלה `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`paymentId`),
  ADD KEY `transactionId` (`customerId`),
  ADD KEY `fk_userId` (`userId`);

--
-- אינדקסים לטבלה `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`projectId`),
  ADD KEY `customerId` (`customerId`);

--
-- אינדקסים לטבלה `quotes`
--
ALTER TABLE `quotes`
  ADD PRIMARY KEY (`quoteId`),
  ADD KEY `customerId` (`customerId`),
  ADD KEY `projectId` (`projectId`);

--
-- אינדקסים לטבלה `sticky_notes`
--
ALTER TABLE `sticky_notes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_is_deleted` (`is_deleted`),
  ADD KEY `idx_created_at` (`created_at`),
  ADD KEY `idx_updated_at` (`updated_at`),
  ADD KEY `fk_sticky_notes_userId` (`userId`);

--
-- אינדקסים לטבלה `suppliers`
--
ALTER TABLE `suppliers`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_suppliers_is_deleted` (`is_deleted`),
  ADD KEY `fk_suppliers_userId` (`userId`);

--
-- אינדקסים לטבלה `supplier_debts`
--
ALTER TABLE `supplier_debts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_supplier_debts_userId` (`userId`);

--
-- אינדקסים לטבלה `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`userId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `chomarim`
--
ALTER TABLE `chomarim`
  MODIFY `chomarimId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=38;

--
-- AUTO_INCREMENT for table `customer`
--
ALTER TABLE `customer`
  MODIFY `customerId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=29;

--
-- AUTO_INCREMENT for table `documents`
--
ALTER TABLE `documents`
  MODIFY `documentId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=24;

--
-- AUTO_INCREMENT for table `expensetypes`
--
ALTER TABLE `expensetypes`
  MODIFY `expenseTypeId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `paymentId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=52;

--
-- AUTO_INCREMENT for table `projects`
--
ALTER TABLE `projects`
  MODIFY `projectId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `quotes`
--
ALTER TABLE `quotes`
  MODIFY `quoteId` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `sticky_notes`
--
ALTER TABLE `sticky_notes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `suppliers`
--
ALTER TABLE `suppliers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `supplier_debts`
--
ALTER TABLE `supplier_debts`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `user`
--
ALTER TABLE `user`
  MODIFY `userId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- הגבלות לטבלאות שהוצאו
--

--
-- הגבלות לטבלה `chomarim`
--
ALTER TABLE `chomarim`
  ADD CONSTRAINT `fk_customer` FOREIGN KEY (`customerId`) REFERENCES `customer` (`customerId`),
  ADD CONSTRAINT `fk_expenseTypes` FOREIGN KEY (`expenseTypeId`) REFERENCES `expensetypes` (`expenseTypeId`);

--
-- הגבלות לטבלה `customer`
--
ALTER TABLE `customer`
  ADD CONSTRAINT `FK_customer_rseId` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`) ON DELETE CASCADE;

--
-- הגבלות לטבלה `documents`
--
ALTER TABLE `documents`
  ADD CONSTRAINT `documents_ibfk_1` FOREIGN KEY (`customerId`) REFERENCES `customer` (`customerId`);

--
-- הגבלות לטבלה `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `fk_customer_payment` FOREIGN KEY (`customerId`) REFERENCES `customer` (`customerId`),
  ADD CONSTRAINT `fk_userId` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`);

--
-- הגבלות לטבלה `projects`
--
ALTER TABLE `projects`
  ADD CONSTRAINT `projects_ibfk_1` FOREIGN KEY (`customerId`) REFERENCES `customer` (`customerId`) ON DELETE CASCADE;

--
-- הגבלות לטבלה `quotes`
--
ALTER TABLE `quotes`
  ADD CONSTRAINT `quotes_ibfk_1` FOREIGN KEY (`customerId`) REFERENCES `customer` (`customerId`) ON DELETE CASCADE,
  ADD CONSTRAINT `quotes_ibfk_2` FOREIGN KEY (`projectId`) REFERENCES `projects` (`projectId`) ON DELETE SET NULL;

--
-- הגבלות לטבלה `sticky_notes`
--
ALTER TABLE `sticky_notes`
  ADD CONSTRAINT `fk_sticky_notes_userId` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`) ON DELETE CASCADE,
  ADD CONSTRAINT `sticky_notes_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`);

--
-- הגבלות לטבלה `suppliers`
--
ALTER TABLE `suppliers`
  ADD CONSTRAINT `fk_suppliers_userId` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`) ON DELETE CASCADE,
  ADD CONSTRAINT `suppliers_ibfk_1` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`);

--
-- הגבלות לטבלה `supplier_debts`
--
ALTER TABLE `supplier_debts`
  ADD CONSTRAINT `fk_supplier_debts_userId` FOREIGN KEY (`userId`) REFERENCES `user` (`userId`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
