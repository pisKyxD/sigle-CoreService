const service = require('../services/establecimientoService');

const listar = async (req, res, next) => {
  try { res.json(await service.listarActivos()); } catch (e) { next(e); }
};

const obtener = async (req, res, next) => {
  try { res.json(await service.obtenerPorId(req.params.id)); } catch (e) { next(e); }
};

const crear = async (req, res, next) => {
  try { res.json(await service.guardar(req.body)); } catch (e) { next(e); }
};

const eliminar = async (req, res, next) => {
  try { await service.eliminar(req.params.id); res.json({ message: 'Establecimiento eliminado' }); } catch (e) { next(e); }
};

module.exports = { listar, obtener, crear, eliminar };