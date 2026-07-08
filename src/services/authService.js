const Usuario = require('../models/Usuario');

const ROLES_VALIDOS = ['PACIENTE', 'ADMINISTRATIVO', 'DIRECCION', 'MEDICO'];

// Dominio corporativo de RedNorte para personal médico/administrativo.
// Cualquier cuenta que se registre con este dominio ingresa automáticamente
// con rol MEDICO. Un usuario con rol DIRECCION/ADMINISTRATIVO puede luego
// promoverlo a ADMINISTRATIVO usando el endpoint cambiarRol.
const DOMINIO_MEDICO = '@rednorte-medico.com';
const DOMINIO_ADMIN = '@rednorte-admin.com';

const esCorreoMedico = (email) => email.toLowerCase().endsWith(DOMINIO_MEDICO);

const obtenerOCrearUsuario = async (firebaseUid, email, nombre, apellido) => {
  let usuario = await Usuario.findOne({ where: { firebaseUid } });
  if (!usuario) {
    const rol = esCorreoMedico(email) ? 'MEDICO' : 'PACIENTE';
    usuario = await Usuario.create({ firebaseUid, email, nombre, apellido: apellido || '', rol });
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