const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
  firebaseUid: { type: DataTypes.STRING, allowNull: false, unique: true, field: 'firebase_uid' },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  rol: {
    type: DataTypes.ENUM('PACIENTE', 'ADMINISTRATIVO', 'DIRECCION'),
    allowNull: false,
    defaultValue: 'PACIENTE'
  },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
  creadoEn: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, field: 'creado_en' },
}, { tableName: 'usuarios', timestamps: false });

module.exports = Usuario;