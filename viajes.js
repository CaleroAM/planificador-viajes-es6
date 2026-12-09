// viajes.js - lógica para gestionar los viajes

// Precios base por destino
const preciosDestino = {
  Paris: 500,
  Londres: 400,
  'New York': 600,
  Tokio: 900,
  Cancún: 350
};

// Costo extra según el transporte
const preciosTransporte = {
  Avión: 200,
  Tren: 100,
  Autobús: 50
};

// const porque el arreglo no se reasigna, solo le agregamos elementos
const destinos = [];

export const calcularCosto = (destino, transporte, personas = 1) => {
  const costoDestino = preciosDestino[destino] ?? 0;
  const costoTransporte = preciosTransporte[transporte] ?? 0;
  let total = (costoDestino + costoTransporte) * personas;

  // Descuento para grupos
  if (personas >= 5) {
    total *= 0.85; // 15% de descuento
  } else if (personas >= 3) {
    total *= 0.9; // 10% de descuento
  }

  return Math.round(total);
};

export const registrarDestino = (destino, fecha, transporte, personas = 1) => {
  const nuevoViaje = {
    destino,
    fecha,
    transporte,
    personas,
    costo: calcularCosto(destino, transporte, personas)
  };

  destinos.push(nuevoViaje);
  return nuevoViaje;
};

export const obtenerDestinos = () => [...destinos];

export const costoTotal = () => destinos.reduce((suma, viaje) => suma + viaje.costo, 0);
