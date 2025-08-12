USE crud_clinic; 

-- 1. TABLA DE PACIENTES
-- Almacena la información de cada paciente.
CREATE TABLE pacientes (
    id_paciente INT AUTO_INCREMENT PRIMARY KEY,
    nombre_paciente VARCHAR(255),
    correo VARCHAR(255) UNIQUE 
);

-- 2. TABLA DE MEDICOS
-- Almacena los nombres de los médicos.
CREATE TABLE medicos (
    id_medico INT AUTO_INCREMENT PRIMARY KEY,
    nombre_medico VARCHAR(255) 
);

-- 3. TABLA DE ESPECIALIDADES
-- Catálogo de todas las especialidades médicas disponibles.
CREATE TABLE especialidades (
    id_especialidad INT AUTO_INCREMENT PRIMARY KEY,
    especialidad VARCHAR(100) UNIQUE 
);

-- 4. TABLA MEDICO_ESPECIALIDAD (TABLA DE UNIÓN)
-- Asigna especialidades a los médicos. Un médico puede tener varias especialidades.
CREATE TABLE medico_especialidad (
    id_medico_especialidad INT AUTO_INCREMENT PRIMARY KEY,
    id_medico INT,
    id_especialidad INT,
    FOREIGN KEY (id_medico) REFERENCES medicos(id_medico) ON DELETE CASCADE,
    FOREIGN KEY (id_especialidad) REFERENCES especialidades(id_especialidad) ON DELETE CASCADE
);

-- 5. TABLA DE CITAS
-- Tabla principal que registra todas las citas, relacionando un paciente
-- con un médico y su especialidad para esa cita específica.
CREATE TABLE citas (
    id_cita INT AUTO_INCREMENT PRIMARY KEY,
    id_paciente INT,
    id_medico_especialidad INT,
    fecha_cita DATE NOT NULL,
    hora_cita TIME NOT NULL,
    motivo VARCHAR(255),
    descripcion TEXT,
    ubicacion VARCHAR(255),
    metodo_pago VARCHAR(50),
    estado_cita VARCHAR(50) DEFAULT 'Programada',
    FOREIGN KEY (id_paciente) REFERENCES pacientes(id_paciente),
    FOREIGN KEY (id_medico_especialidad) REFERENCES medico_especialidad(id_medico_especialidad)
);

SELECT * FROM citas;
SELECT * FROM medicos;
SELECT * FROM pacientes;
SELECT * FROM especialidades;
SELECT * FROM medico_especialidad;
