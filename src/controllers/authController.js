const service = require('../services/authService');

const obtenerUsuario = async (req, res, next) => {
  try {
    const usuario = await service.obtenerPorUid(req.params.uid);
    if (!usuario) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(usuario);
  } catch (e) { next(e); }
};

const obtenerOCrear = async (req, res, next) => {
  try {
    const { firebaseUid, email, nombre, apellido } = req.body;
    if (!firebaseUid || !email) return res.status(400).json({ error: 'firebaseUid y email son obligatorios' });
    const usuario = await service.obtenerOCrearUsuario(
      firebaseUid,
      email,
      nombre || email.split('@')[0],
      apellido || ''
    );
    res.json(usuario);
  } catch (e) { next(e); }
};

const cambiarRol = async (req, res, next) => {
  try {
    const usuario = await service.cambiarRol(req.params.id, req.body.rol);
    res.json(usuario);
  } catch (e) { next(e); }
};

module.exports = { obtenerUsuario, obtenerOCrear, cambiarRol };