INSERT INTO students (name, email)
VALUES
('Ayaan Mohamed', 'ayaan@gmail.com'),
('Khalid Said', 'khalid@yahoo.com'),
('Nasteexo Abdi', 'nasteexo@gmail.com'),
('Sagal Osman', 'sagal@live.com'),
('Max Jones', 'max@dugsiiye.com'),
('Layla Ahmed', 'layla123@gmail.com'),
('Mohamed Ibrahim', 'moha@backend.com'),
('Zahra Hassan', 'zahra@outlook.com');


SELECT * FROM students ;

DELETE FROM students ;


select * FROM students ORDER by id DESC LIMIT 2;

select * FROM students WHERE  email LIKE '%@gmail.com' ORDER by name ASC ;

SELECT name AS 'Student Name', email AS 'Email Address' FROM students ORDER BY id ASC LIMIT 1;

SELECT  id AS 'Student ID', email AS 'Stundet Name', name AS 'Email Address' FROM students ORDER BY id LIMIT 5;

