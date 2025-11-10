-- crear_topologia_red.sql

-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS topologia_red;
USE topologia_red;

-- Crear la tabla de nodos
CREATE TABLE IF NOT EXISTS nodos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    ip_address VARCHAR(45) NOT NULL UNIQUE,
    tipo VARCHAR(100),
    descripcion TEXT
);

-- Crear la tabla de aristas (conexiones)
CREATE TABLE IF NOT EXISTS aristas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nodo_origen INT NOT NULL,
    nodo_destino INT NOT NULL,
    tipo_conexion VARCHAR(100),
    FOREIGN KEY (nodo_origen) REFERENCES nodos(id) ON DELETE CASCADE,
    FOREIGN KEY (nodo_destino) REFERENCES nodos(id) ON DELETE CASCADE
);
