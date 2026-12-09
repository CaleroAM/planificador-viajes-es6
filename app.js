// app.js - punto de entrada

import { registrarDestino } from './viajes.js';
import { mostrarItinerario } from './ui.js';

const iniciarApp = () => {
  registrarDestino('Paris', '2024-06-15', 'Avión');
  registrarDestino('Londres', '2024-07-01', 'Tren');
  registrarDestino('Cancún', '2024-12-20', 'Autobús', 4); // 10% de descuento
  registrarDestino('Tokio', '2025-03-10', 'Avión', 5);   // 15% de descuento

  mostrarItinerario();
};

iniciarApp();
