import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const User = sequelize.define('User', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING(60), allowNull: false },
  email: { type: DataTypes.STRING(120), allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false }, // hashed password
  address: { type: DataTypes.STRING(400) },
  role: { type: DataTypes.ENUM('admin', 'user', 'store_owner'), defaultValue: 'user' }
}, {
  tableName: 'users'
});

export default User;