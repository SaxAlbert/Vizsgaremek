-- Active: 1795128144745@@127.0.0.1@3303@mysql
CREATE DATABASE SAKK

USE SAKK

CREATE TABLE chess_user(
    userId int PRIMARY KEY AUTO_INCREMENT NOT Null,
    name Varchar(30) Not Null,
    elo int NOT Null,
    highestElo int NOT NULL,
    email Varchar(50) UNIQUE NOT Null,
    passwordHash VarChar(100) NOT Null,
    playedGames INT
);

CREATE TABLE club(
    clubId int PRIMARY KEY NOT Null AUTO_INCREMENT,
    clubName VarChar(30) Not Null UNIQUE,
    isPrivate boolean Not Null,
    makerId int,
    
    CONSTRAINT fk_Clubmaker
    FOREIGN KEY (makerId)
    REFERENCES chess_user(userId)
);

CREATE TABLE phantom_user(
    phantomId int Primary Key AUTO_INCREMENT Not Null,
    phantomName varchar(30) NOT Null,
    elo int NOT null,
    clubId int,
    
    CONSTRAINT fk_ClubId
    FOREIGN KEY (clubId)
    REFERENCES club(clubId)
    
);
CREATE Table club_membership(
    userId int,
    clubId int,
    permission BINARY,
    
    CONSTRAINT fk_Membership
    FOREIGN KEY (userId)
    REFERENCES chess_user(userId),
    
    CONSTRAINT fk_Membership2
    FOREIGN KEY (clubId)
    REFERENCES club(clubId) 
);

CREATE Table results(
    resultId int Primary KEY AUTO_INCREMENT,
    playerID int,
    playerPoint float,
    
    CONSTRAINT fk_Player
    FOREIGN KEY (playerID)
    REFERENCES chess_user(userId),
    
    CONSTRAINT fk_Player2
    FOREIGN KEY (playerID)
    REFERENCES phantom_user(phantomId)

);

Create Table tournament(
    tournamentId int Primary KEY AUTO_INCREMENT,
    rounds int,
    clubId int NOT Null,
    resultId int NOT NUll,
    
    CONSTRAINT fk_Club
    FOREIGN KEY (clubId)
    REFERENCES club(clubId),
    
    CONSTRAINT fk_Result
    FOREIGN KEY (resultId)
    REFERENCES results(resultId)
);
