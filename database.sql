-- Ejecuta este script en tu base de datos PostgreSQL de Render

CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS peliculas (
  id SERIAL PRIMARY KEY,
  titulo VARCHAR(200) NOT NULL,
  director VARCHAR(150) NOT NULL,
  anio INTEGER NOT NULL,
  genero VARCHAR(100) NOT NULL,
  duracion VARCHAR(10) NOT NULL,
  calificacion NUMERIC(3,1) CHECK (calificacion >= 0 AND calificacion <= 10),
  created_at TIMESTAMP DEFAULT NOW()
);
