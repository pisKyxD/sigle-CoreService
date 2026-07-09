const Usuario = require('../models/Usuario');

const ROLES_VALIDOS = ['PACIENTE', 'ADMINISTRATIVO', 'DIRECCION', 'MEDICO'];

// Dominios corporativos de RedNorte para personal médico/administrativo.
// Una cuenta que se registre con DOMINIO_MEDICO ingresa automáticamente
// con rol MEDICO, y una que se registre con DOMINIO_ADMIN ingresa con rol
// ADMINISTRATIVO. Un usuario con rol DIRECCION/ADMINISTRATIVO puede luego
// cambiar el rol de cualquier cuenta usando el endpoint cambiarRol.
const DOMINIO_MEDICO = '@rednorte-medico.com';
const DOMINIO_ADMIN = '@rednorte-admin.com';

const esCorreoMedico = (email) => email.toLowerCase().endsWith(DOMINIO_MEDICO);
const esCorreoAdmin = (email) => email.toLowerCase().endsWith(DOMINIO_ADMIN);

const obtenerOCrearUsuario = async (firebaseUid, email, nombre, apellido) => {
  let usuario = await Usuario.findOne({ where: { firebaseUid } });
  if (!usuario) {
    let rol = 'PACIENTE';
    if (esCorreoAdmin(email)) {
      rol = 'ADMINISTRATIVO';
    } else if (esCorreoMedico(email)) {
      rol = 'MEDICO';
    }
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