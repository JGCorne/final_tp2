// Capa de modelos (dominio): funciones puras de cálculo, sin estado ni dependencias, fáciles de testear.
const distancia = (x1, y1, x2, y2) => Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);

const autonomia = (bateria) => (200 * bateria) / 100;

module.exports = { distancia, autonomia };
