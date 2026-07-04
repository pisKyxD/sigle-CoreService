const Usuario = require('../models/Usuario');

const ROLES_VALIDOS = ['PACIENTE', 'ADMINISTRATIVO', 'DIRECCION'];

const obtenerOCrearUsuario = async (firebaseUid, email, nombre) => {
  let usuario = await Usuario.findOne({ where: { firebaseUid } });
  if (!usuario) {
    usuario = await Usuario.create({ firebaseUid, email, nombre, rol: 'PACIENTE' });
  }
  return usuario;
};

const obtenerPorUid = async (uid) => {
  return await Usuario.findOne({ where: { firebaseUid: uid } });
};

const cambiarRol = async (id, rol) => {
  if (!ROLES_VALIDOS.includes(rol)) {
    const e = new Error(`Rol inválido. Debe ser uno de: ${ROLES_VALIDOS.join(', ')}`);
    e.status = 400; throw e;
  }
  const usuario = await Usuario.findByPk(id);
  if (!usuario) { const e = new Error('Usuario no encontrado'); e.status = 404; throw e; }
  await usuario.update({ rol });
  return usuario;
};

module.exports = { obtenerOCrearUsuario, obtenerPorUid, cambiarRol };