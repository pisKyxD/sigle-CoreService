const NotificacionConfig = require('../models/NotificacionConfig');

const listarActivos = async () => await NotificacionConfig.findAll({ where: { activo: true } });

const obtenerPorId = async (id) => {
  const c = await NotificacionConfig.findByPk(id);
  if (!c) { const e = new Error('Configuración no encontrada'); e.status = 404; throw e; }
  return c;
};

const cambiarEstado = async (id, activo) => {
  const c = await obtenerPorId(id);
  await c.update({ activo, actualizadoEn: new Date() });
  return c;
};

module.exports = { listarActivos, obtenerPorId, cambiarEstado };