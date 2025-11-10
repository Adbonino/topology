-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS network_topology;
USE network_topology;

-- Crear la tabla de nodos
CREATE TABLE IF NOT EXISTS nodes (
    id INT AUTO_INCREMENT PRIMARY KEY,              -- Identificador único para la base de datos
    node_id VARCHAR(255) NOT NULL UNIQUE,            -- ID único del nodo (ej. 'router1')
    label VARCHAR(255),                              -- Nombre o etiqueta del nodo (ej. 'Router1')
    type VARCHAR(50),                                -- Tipo de dispositivo (ej. 'Router', 'Switch', 'PC')
    ip VARCHAR(15),                                  -- Dirección IP del nodo (ej. '192.168.1.1')
    status VARCHAR(50),                              -- Estado del nodo (ej. 'activo', 'inactivo')
    model VARCHAR(255),                              -- Modelo del dispositivo (ej. 'Cisco 2900')
    location VARCHAR(255),                           -- Ubicación física del dispositivo (ej. 'Sala 1')
    capacity VARCHAR(50),                            -- Capacidad del dispositivo (ej. '10Gbps')
    owner VARCHAR(255),                              -- Propietario o equipo responsable del nodo (ej. 'Equipo de Infraestructura')
    description TEXT,                                -- Descripción del nodo (ej. 'Router en el centro de datos')
    os VARCHAR(255),                                 -- Sistema operativo (ej. 'Cisco IOS', 'Linux')
    version VARCHAR(50),                             -- Versión del sistema operativo o firmware
    vendor VARCHAR(255),                             -- Fabricante del dispositivo (ej. 'Cisco')
    last_updated DATETIME,                           -- Fecha de la última actualización de estado
    hostname VARCHAR(255),                           -- Nombre del host (ej. 'router1.local')
    serial_number VARCHAR(255),                      -- Número de serie del dispositivo
    temperature DECIMAL(5, 2),                       -- Temperatura del dispositivo en grados Celsius
    power_status VARCHAR(50),                        -- Estado de encendido (ej. 'encendido', 'apagado')
    power_consumption DECIMAL(10, 2),                -- Consumo de energía en vatios (ej. '60W')
    uptime INT,                                      -- Tiempo de actividad en segundos
    image_url VARCHAR(255),                          -- URL de la imagen del dispositivo (opcional)
    network_type VARCHAR(50),                        -- Tipo de red o conexión (ej. 'LAN', 'WAN')
    pos_x DECIMAL(10, 2),                            -- Coordenada X del nodo en el gráfico (opcional)
    pos_y DECIMAL(10, 2)                             -- Coordenada Y del nodo en el gráfico (opcional)
);

-- Crear la tabla de enlaces
CREATE TABLE IF NOT EXISTS links (
    id INT AUTO_INCREMENT PRIMARY KEY,              -- Identificador único del enlace
    link_id VARCHAR(255) NOT NULL UNIQUE,            -- ID único del enlace (ej. 'link1')
    source_node_id VARCHAR(255) NOT NULL,            -- ID del nodo de origen (referencia a `nodes.node_id`)
    target_node_id VARCHAR(255) NOT NULL,            -- ID del nodo de destino (referencia a `nodes.node_id`)
    bandwidth VARCHAR(50),                           -- Ancho de banda de la conexión (ej. '1Gbps')
    latency VARCHAR(50),                             -- Latencia de la conexión (ej. '10ms')
    status VARCHAR(50),                              -- Estado de la conexión (ej. 'activo', 'caído')
    protocol VARCHAR(50),                            -- Protocolo utilizado (ej. 'TCP/IP', 'UDP')
    security VARCHAR(255),                           -- Nivel de seguridad de la conexión (ej. 'VPN', 'sin encriptación')
    connection_type VARCHAR(50),                     -- Tipo de tecnología de la conexión (ej. 'Ethernet', 'Fibra óptica')
    description TEXT,                                -- Descripción de la conexión
    route VARCHAR(255),                              -- Ruta de la conexión (ej. 'Ruta principal')
    load_value DECIMAL(5, 2),                        -- Carga de la conexión (ej. '50%')
    error_rate DECIMAL(5, 2),                        -- Tasa de errores (ej. '0.1%', '0.5%')
    created_at DATETIME,                             -- Fecha de creación del enlace
    updated_at DATETIME                              -- Fecha de última actualización del enlace
);

-- Crear la tabla de relación entre nodos y enlaces
CREATE TABLE IF NOT EXISTS node_links (
    node_id VARCHAR(255) NOT NULL,                   -- ID del nodo
    link_id VARCHAR(255) NOT NULL,                   -- ID del enlace
    PRIMARY KEY (node_id, link_id),                  -- Llave primaria compuesta por nodo y enlace
    FOREIGN KEY (node_id) REFERENCES nodes(node_id),  -- Relación con la tabla de nodos
    FOREIGN KEY (link_id) REFERENCES links(link_id)   -- Relación con la tabla de enlaces
);

-- Crear índices para optimizar el rendimiento de las consultas

-- Índices en la tabla `nodes`
CREATE INDEX idx_node_id ON nodes(node_id);         -- Índice en el campo node_id
CREATE INDEX idx_ip ON nodes(ip);                   -- Índice en el campo ip
CREATE INDEX idx_status ON nodes(status);           -- Índice en el campo status
CREATE INDEX idx_type ON nodes(type);               -- Índice en el campo type
CREATE INDEX idx_location ON nodes(location);       -- Índice en el campo location

-- Índices en la tabla `links`
CREATE INDEX idx_source_node ON links(source_node_id);  -- Índice en source_node_id
CREATE INDEX idx_target_node ON links(target_node_id);  -- Índice en target_node_id
CREATE INDEX idx_protocol ON links(protocol);           -- Índice en protocolo
CREATE INDEX idx_status_link ON links(status);          -- Índice en status
CREATE INDEX idx_bandwidth ON links(bandwidth);         -- Índice en bandwidth

-- Índices en la tabla `node_links`
CREATE INDEX idx_node_link ON node_links(node_id, link_id);  -- Índice compuesto para la relación entre nodos y enlaces
