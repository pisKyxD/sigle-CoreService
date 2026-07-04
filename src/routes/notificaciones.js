const router = require('express').Router();
const ctrl = require('../controllers/notificacionConfigController');

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.put('/:id/estado', ctrl.cambiarEstado);

module.exports = router;