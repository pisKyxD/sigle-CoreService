const service = require('../services/notificacionConfigService');

const listar = async (req, res, next) => {
  try { res.json(await service.listarActivos()); } catch (e) { next(e); }
};

const obtener = async (req, res, next) => {
  try { res.json(await service.obtenerPorId(req.params.id)); } catch (e) { next(e); }
};

const cambiarEstado = async (req, res, next) => {
  try {
    const activo = req.query.activo === 'true';
    res.json(await service.cambiarEstado(req.params.id, activo));
  } catch (e) { next(e); }
};

module.exports = { listar, obtener, cambiarEstado };