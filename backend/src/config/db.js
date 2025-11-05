import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

// Create sequelize instance using env vars
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 3306,
    logging: false,
    define: {
      timestamps: true,
      underscored: true
    }
  }
);

export default sequelize;