CREATE DATABASE IF NOT EXISTS ggroup_db;
USE ggroup_db;

-- Tabla Clientes
CREATE TABLE IF NOT EXISTS clientes (
    id_cliente INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100)
);

-- Tabla Empleados
CREATE TABLE IF NOT EXISTS empleados (
    id_empleado INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    puesto VARCHAR(50),
    telefono VARCHAR(20),
    email VARCHAR(100)
);

-- Tabla Obras
CREATE TABLE IF NOT EXISTS obras (
    id_obra INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    ubicacion VARCHAR(200),
    fecha_inicio DATE,
    id_cliente INT,
    FOREIGN KEY (id_cliente) REFERENCES clientes(id_cliente) ON DELETE SET NULL
);

-- Tabla Materiales
CREATE TABLE IF NOT EXISTS materiales (
    id_material INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    unidad VARCHAR(20),
    precio_unitario DECIMAL(10, 2)
);

-- Tabla Reportes
CREATE TABLE IF NOT EXISTS reportes (
    id_reporte INT AUTO_INCREMENT PRIMARY KEY,
    id_obra INT,
    descripcion TEXT,
    fecha DATE,
    FOREIGN KEY (id_obra) REFERENCES obras(id_obra) ON DELETE CASCADE
);

-- Datos de prueba
INSERT INTO clientes (nombre, telefono, email) VALUES 
('Constructora ABC', '555-1234', 'contacto@abc.com'),
('Desarrollos Inmobiliarios XYZ', '555-5678', 'info@xyz.com'),
('Gobierno Municipal', '555-9012', 'obras@municipio.gob.mx');

INSERT INTO empleados (nombre, puesto, telefono, email) VALUES 
('Juan Perez', 'Ingeniero Civil', '555-1111', 'juan.perez@ggroup.com'),
('Maria Lopez', 'Arquitecta', '555-2222', 'maria.lopez@ggroup.com'),
('Carlos Sanchez', 'Maestro de Obra', '555-3333', 'carlos.sanchez@ggroup.com');

INSERT INTO obras (nombre, ubicacion, fecha_inicio, id_cliente) VALUES 
('Edificio Centro', 'Av. Central 123', '2023-01-15', 1),
('Residencial Las Palmas', 'Calle Palma 45', '2023-03-10', 2),
('Pavimentacion Calle 5', 'Calle 5 Norte', '2023-05-20', 3);

INSERT INTO materiales (nombre, unidad, precio_unitario) VALUES 
('Cemento', 'Bulto 50kg', 150.00),
('Arena', 'm3', 450.00),
('Varilla 3/8', 'Pieza', 120.00),
('Ladrillo Rojo', 'Millar', 3500.00);

INSERT INTO reportes (id_obra, descripcion, fecha) VALUES 
(1, 'Inicio de cimentación', '2023-01-20'),
(1, 'Colado de losa primer piso', '2023-02-15'),
(2, 'Limpieza de terreno', '2023-03-12');
