if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
const app = require('./app');
const sequelize = require('./config/database');

require('./models/Usuario');
require('./models/Establecimiento');
require('./models/NotificacionConfig');

const PORT = process.env.PORT || 8080;

sequelize.sync({ force: false })
  .then(() => {
    console.log('[DB] Conectado y sincronizado.');
    app.listen(PORT, () => console.log(`[Server] core-service corriendo en puerto ${PORT}`));
  })
  .catch((err) => {
    console.error('[DB] Error al conectar:', err.message);
    process.exit(1);
  });