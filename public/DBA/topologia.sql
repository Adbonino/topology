-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS red;
USE red;

-- Tabla de NODOS
CREATE TABLE IF NOT EXISTS nodos (
    id VARCHAR(255) PRIMARY KEY,
    label VARCHAR(255) NOT NULL,
    image VARCHAR(255)
);

-- Tabla de ENLACES
CREATE TABLE IF NOT EXISTS enlaces (
    id INT AUTO_INCREMENT PRIMARY KEY,
    source VARCHAR(255) NOT NULL,
    target VARCHAR(255) NOT NULL,
    sourceLabel VARCHAR(255) NOT NULL,
    targetLabel VARCHAR(255) NOT NULL
);
