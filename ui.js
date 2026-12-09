// ui.js - todo lo que se muestra al usuario

import { obtenerDestinos, costoTotal } from './viajes.js';

export const mostrarItinerario = () => {
  const viajes = obtenerDestinos();

  if (viajes.length === 0) {
    console.log('No hay viajes registrados.');
    return;
  }

  console.log('===== ITINERARIO =====');
  viajes.forEach(({ destino, fecha, transporte, personas, costo }, i) => {
    console.log(`Viaje ${i + 1}`);
    console.log(`Destino: ${destino}`);
    console.log(`Fecha: ${fecha}`);
    console.log(`Transporte: ${transporte}`);
    console.log(`Personas: ${personas}`);
    console.log(`Costo: $${costo}`);
    console.log('---------------------------');
  });
  console.log(`Costo total de todos los viajes: $${costoTotal()}`);
};
