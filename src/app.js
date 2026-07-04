require('dotenv').config();
const express = require('express');

const app = express();
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/establecimientos', require('./routes/establecimientos'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/notificaciones/config', require('./routes/notificaciones'));

app.get('/actuator/health', (req, res) => res.json({ status: 'UP', service: 'core-service' }));

app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Error interno del servidor' });
});

module.exports = app;