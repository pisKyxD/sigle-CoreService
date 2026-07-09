const Establecimiento = require('../models/Establecimiento');

const listarActivos = async () => await Establecimiento.findAll({ where: { activo: true } });

const obtenerPorId = async (id) => {
  const e = await Establecimiento.findByPk(id);
  if (!e) { const err = new Error('Establecimiento no encontrado'); err.status = 404; throw err; }
  return e;
};

const guardar = async (data) => {
  if (!data.nombre || !data.tipo || !data.region) {
    const e = new Error('nombre, tipo y region son obligatorios'); e.status = 400; throw e;
  }
  return await Establecimiento.create(data);
};

const eliminar = async (id) => {
  const e = await obtenerPorId(id);
  await e.update({ activo: false });
};

module.exports = { listarActivos, obtenerPorId, guardar, eliminar };