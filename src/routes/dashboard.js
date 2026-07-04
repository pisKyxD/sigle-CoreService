const router = require('express').Router();
const ctrl = require('../controllers/dashboardController');

router.get('/metricas', ctrl.metricas);

module.exports = router;