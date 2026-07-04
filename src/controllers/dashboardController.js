const service = require('../services/dashboardService');

const metricas = async (req, res, next) => {
  try { res.json(await service.obtenerMetricas()); } catch (e) { next(e); }
};

module.exports = { metricas };