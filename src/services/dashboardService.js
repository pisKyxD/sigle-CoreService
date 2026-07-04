const axios = require('axios');

const LISTAS_URL = process.env.LISTAS_SERVICE_URL || 'https://sigle-listasservice-6k3f.onrender.com';
const CITAS_URL = process.env.CITAS_SERVICE_URL || 'https://sigle-citasservice-p5hw.onrender.com';

const obtenerMetricas = async () => {
  const metricas = {};

  try {
    const res = await axios.get(`${LISTAS_URL}/api/listas/metricas`, { timeout: 5000 });
    metricas.listas = res.data;
  } catch {
    metricas.listas = 'no disponible';
  }

  try {
    const res = await axios.get(`${CITAS_URL}/api/citas/metricas`, { timeout: 5000 });
    metricas.citas = res.data;
  } catch {
    metricas.citas = 'no disponible';
  }

  return metricas;
};

module.exports = { obtenerMetricas };