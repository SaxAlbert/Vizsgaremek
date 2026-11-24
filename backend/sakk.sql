-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Gép: 127.0.0.1
-- Létrehozás ideje: 2026. Nov 24. 09:14
-- Kiszolgáló verziója: 10.4.32-MariaDB
-- PHP verzió: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Adatbázis: `sakk_verseny`
--

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `chess_user`
--

CREATE TABLE `chess_user` (
  `userId` int(11) NOT NULL,
  `name` varchar(30) NOT NULL,
  `elo` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `passwordHash` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `club`
--

CREATE TABLE `club` (
  `clubId` int(11) NOT NULL,
  `clubName` varchar(30) NOT NULL,
  `isPrivate` tinyint(1) NOT NULL,
  `makerId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `club_membership`
--

CREATE TABLE `club_membership` (
  `userId` int(11) DEFAULT NULL,
  `clubId` int(11) DEFAULT NULL,
  `permission` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `phantom_user`
--

CREATE TABLE `phantom_user` (
  `phantomId` int(11) NOT NULL,
  `phantomName` varchar(30) NOT NULL,
  `elo` int(11) NOT NULL,
  `clubId` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

-- --------------------------------------------------------

--
-- Tábla szerkezet ehhez a táblához `results`
--

CREATE TABLE `results` (
  `userId` int(11) DEFAULT NULL,
  `phantomId` int(11) DEFAULT NULL,
  `userPoint` float DEFAULT NULL,
  `phantomPoint` float DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_hungarian_ci;

--
-- Indexek a kiírt táblákhoz
--

--
-- A tábla indexei `chess_user`
--
ALTER TABLE `chess_user`
  ADD PRIMARY KEY (`userId`),
  ADD UNIQUE KEY `email` (`email`);

--
-- A tábla indexei `club`
--
ALTER TABLE `club`
  ADD PRIMARY KEY (`clubId`),
  ADD UNIQUE KEY `clubName` (`clubName`),
  ADD KEY `fk_Clubmaker` (`makerId`);

--
-- A tábla indexei `club_membership`
--
ALTER TABLE `club_membership`
  ADD KEY `fk_Membership` (`userId`),
  ADD KEY `fk_Membership2` (`clubId`);

--
-- A tábla indexei `phantom_user`
--
ALTER TABLE `phantom_user`
  ADD PRIMARY KEY (`phantomId`),
  ADD KEY `fk_ClubId` (`clubId`);

--
-- A tábla indexei `results`
--
ALTER TABLE `results`
  ADD KEY `fk_User` (`userId`),
  ADD KEY `fk_Phantom` (`phantomId`);

--
-- A kiírt táblák AUTO_INCREMENT értéke
--

--
-- AUTO_INCREMENT a táblához `chess_user`
--
ALTER TABLE `chess_user`
  MODIFY `userId` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT a táblához `club`
--
ALTER TABLE `club`
  MODIFY `clubId` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT a táblához `phantom_user`
--
ALTER TABLE `phantom_user`
  MODIFY `phantomId` int(11) NOT NULL AUTO_INCREMENT;

--
-- Megkötések a kiírt táblákhoz
--

--
-- Megkötések a táblához `club`
--
ALTER TABLE `club`
  ADD CONSTRAINT `fk_Clubmaker` FOREIGN KEY (`makerId`) REFERENCES `chess_user` (`userId`);

--
-- Megkötések a táblához `club_membership`
--
ALTER TABLE `club_membership`
  ADD CONSTRAINT `fk_Membership` FOREIGN KEY (`userId`) REFERENCES `chess_user` (`userId`),
  ADD CONSTRAINT `fk_Membership2` FOREIGN KEY (`clubId`) REFERENCES `club` (`clubId`);

--
-- Megkötések a táblához `phantom_user`
--
ALTER TABLE `phantom_user`
  ADD CONSTRAINT `fk_ClubId` FOREIGN KEY (`clubId`) REFERENCES `club` (`clubId`);

--
-- Megkötések a táblához `results`
--
ALTER TABLE `results`
  ADD CONSTRAINT `fk_Phantom` FOREIGN KEY (`phantomId`) REFERENCES `phantom_user` (`phantomId`),
  ADD CONSTRAINT `fk_User` FOREIGN KEY (`userId`) REFERENCES `chess_user` (`userId`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
