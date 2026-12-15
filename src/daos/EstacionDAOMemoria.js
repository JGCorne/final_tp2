// Capa de acceso a datos (DAO): provee las estaciones precargadas en memoria; sin endpoint porque solo las consume el caso de uso.
const Estacion = require('../models/Estacion');

class EstacionDAOMemoria {
  constructor() {
    this.estaciones = [
      new Estacion({ idEstacion: 'E01', nombre: 'Centro', x: 15, y: 25, conector: 'Tipo2' }),
      new Estacion({ idEstacion: 'E02', nombre: 'Norte', x: 22, y: 30, conector: 'CCS' }),
      new Estacion({ idEstacion: 'E03', nombre: 'Sur', x: 8, y: 12, conector: 'CCS' }),
      new Estacion({ idEstacion: 'E04', nombre: 'Oeste', x: 50, y: 20, conector: 'Tipo2' }),
    ];
  }

  listar() {
    return [...this.estaciones];
  }
}

module.exports = EstacionDAOMemoria;
