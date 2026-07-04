const router = require('express').Router();
const ctrl = require('../controllers/authController');

router.get('/usuario/:uid', ctrl.obtenerUsuario);
router.post('/usuario', ctrl.obtenerOCrear);
router.put('/usuario/:id/rol', ctrl.cambiarRol);

module.exports = router;