const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Establecimiento = sequelize.define('Establecimiento', {
  id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
  nombre: { type: DataTypes.STRING, allowNull: false },
  tipo: { type: DataTypes.ENUM('HOSPITAL_ALTA', 'HOSPITAL_COM', 'CAP'), allowNull: false },
  region: { type: DataTypes.STRING, allowNull: false },
  direccion: { type: DataTypes.STRING },
  telefono: { type: DataTypes.STRING },
  activo: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'establecimientos', timestamps: false });

module.exports = Establecimiento;