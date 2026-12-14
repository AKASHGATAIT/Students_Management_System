CREATE DATABASE StudentManagementDb;
USE StudentManagementDB;
USE StudentManagementDB;

SELECT * FROM Students;

CREATE TABLE user_login(
    UserId INT IDENTITY(1,1) PRIMARY KEY,
    Username VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    mobile_number VARCHAR(15) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255) NOT NULL,
    Role VARCHAR(20) NOT NULL,
    admit_date DATE NULL,
    CONSTRAINT CK_user_login_Role CHECK (Role IN ('Student', 'Admin'))
);
SELECT * FROM user_login;
DELETE FROM user_login WHERE UserId = 8;

SELECT UserId, Username, email, PasswordHash, Role
FROM user_login
WHERE email = 'admin@gmail.com';


USE StudentManagementDB;

SELECT COLUMN_NAME, DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'Students';

UPDATE s
SET s.UserId = u.UserId
FROM Students s
INNER JOIN user_login u
    ON s.Email = u.email
WHERE s.UserId IS NULL;

USE master;
GO

ALTER DATABASE StudentManagementDB
SET OFFLINE WITH ROLLBACK IMMEDIATE;
GO