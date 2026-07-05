// Importar Express
const express = require("express");

// Crear la aplicación
const app = express();

// Puerto del servidor
const PORT = 3000;

// Permitir recibir datos en formato JSON
app.use(express.json());

// Base de datos temporal en memoria
let usuarios = [];

/**
 * Registro de usuario
 */
app.post("/registro", (req, res) => {
  const { usuario, contrasena } = req.body;

  // Verificar si el usuario ya existe
  const existe = usuarios.find(u => u.usuario === usuario);

  if (existe) {
    return res.status(400).json({
      mensaje: "El usuario ya existe."
    });
  }

  usuarios.push({ usuario, contrasena });

  res.json({
    mensaje: "Usuario registrado correctamente."
  });
});

/**
 * Inicio de sesión
 */
app.post("/login", (req, res) => {
  const { usuario, contrasena } = req.body;

  const encontrado = usuarios.find(
    u => u.usuario === usuario && u.contrasena === contrasena
  );

  if (encontrado) {
    return res.json({
      mensaje: "Autenticación satisfactoria."
    });
  }

  res.status(401).json({
    mensaje: "Error en la autenticación."
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});