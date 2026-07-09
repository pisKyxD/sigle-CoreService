if (process.env.NODE_ENV !== 'production') {
  require('dotenv').config();
}
const app = require('./app');
const sequelize = require('./config/database');
const eurekaClient = require('./config/eureka');

require('./models/Usuario');
require('./models/Establecimiento');
require('./models/NotificacionConfig');

const PORT = process.env.PORT || 8080;

sequelize.sync({ force: false })
  .then(() => {
    console.log('[DB] Conectado y sincronizado.');
    app.listen(PORT, () => {
      console.log(`[Server] core-service corriendo en puerto ${PORT}`);
      eurekaClient.start((error) => {
        if (error) {
          console.error('[Eureka] Error al registrar:', error);
        } else {
          console.log('[Eureka] core-service registrado correctamente');
        }
      });
    });
  })
  .catch((err) => {
    console.error('[DB] Error al conectar:', err.message);
    process.exit(1);
  });

process.on('SIGINT', () => {
  eurekaClient.stop(() => {
    console.log('[Eureka] Desregistrado');
    process.exit(0);
  });
});