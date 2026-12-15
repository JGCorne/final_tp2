// Punto de entrada (infraestructura): solo levanta el servidor HTTP en el puerto configurado.
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
