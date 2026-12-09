CREATE TABLE score (
id int Primary key
AUTO_INCREMENT,
name varchar(100),
email varchar(100),
score int);

insert into score(name, email, score) values
('Ayaan Mohamed', 'ayaan@gmail.com',88),
('Khalid Said', 'khalid@yahoo.com',95),
('Nasteexo Abdi', 'nasteexo@gmail.com',75),
('Sagal Osman', 'sagal@live.com',69),
('Max Jones', 'max@dugsiiye.com',88),
('Layla Ahmed', 'layla123@gmail.com',77),
('Mohamed Ibrahim', 'moha@backend.com',99),
('Zahra Hassan', 'zahra@outlook.com',85);

SELECT * FROM score;

SELECT * FROM score ORDER BY score DESC;

SELECT AVG(score) FROM score

SELECT MAX(score) FROM score

SELECT MIN(score) FROM score

SELECT MAX(score) 'Top score',  Min(score) 'Min Score' FROM score

SELECT SUBSTRING_INDEX(email, '@', -1) AS domain FROM score;

SELECT SUBSTRING_INDEX(email, '@', -1) AS domain, COUNT(*) Total FROM score group BY Domain;

 SELECT SUBSTRING_INDEX(email, '@', -1) AS domain, COUNT(*) Total FROM score group BY domain ORDER BY Domain;
 
 

 





