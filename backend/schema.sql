CREATE DATABASE IF NOT EXISTS kiddy_palace;
USE kiddy_palace;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(80) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Password for sample users: Password@123
INSERT INTO users (name, email, password, role) VALUES
  ('Admin User', 'admin@kiddypalace.com', '$2b$10$mnxK6G6INm5Vw5s4s1f3TuUI7Vw6nfx0h4US7qETr9nLMGmk1GYi2', 'admin'),
  ('Regular User', 'user@kiddypalace.com', '$2b$10$mnxK6G6INm5Vw5s4s1f3TuUI7Vw6nfx0h4US7qETr9nLMGmk1GYi2', 'user');

INSERT INTO products (name, category, price) VALUES
  ('Soft Building Blocks', 'Toys', 899.00),
  ('Kids Sipper Bottle', 'Feeding', 499.00),
  ('Baby Body Wash', 'Baby Care', 349.00),
  ('Color Pencil Kit', 'School Supplies', 299.00);
