CREATE DATABASE expense_tracker;

USE expense_tracker;
CREATE TABLE expenses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL
);
INSERT INTO expenses (name, amount)
VALUES ('Food', 100.00);
SELECT * FROM expenses;
