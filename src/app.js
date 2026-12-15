// Capa de infraestructura web: configura Express (JSON, router y manejo de errores) sin levantar el servidor, para poder reutilizarla.
const express = require('express');
const vehiculosRouter = require('./routers/vehiculosRouter');

const app = express();

app.use(express.json());
app.use(vehiculosRouter);

// Manejo de errores: JSON malformado es un dato inválido (400); cualquier otra cosa es un error interno (500).
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ guardado: false });
  }
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno' });
});

module.exports = app;
