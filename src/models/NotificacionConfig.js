const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const NotificacionConfig = sequelize.define('NotificacionConfig', {
  id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
  tipo: { type: DataTypes.ENUM('EMAIL', 'SMS'), allowNull: false },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
  actualizadoEn: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, field: 'actualizado_en' },
}, { tableName: 'notificaciones_config', timestamps: false });

module.exports = NotificacionConfig;