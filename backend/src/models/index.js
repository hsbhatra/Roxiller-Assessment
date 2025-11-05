import sequelize from '../config/db.js';
import User from './user.js';
import Store from './store.js';
import Rating from './rating.js';

// Associations:
// Store belongsTo User (owner), User hasMany Store
Store.belongsTo(User, { as: 'owner', foreignKey: 'owner_id' });
User.hasMany(Store, { foreignKey: 'owner_id' });

// Rating belongsTo User and Store, and reverse
Rating.belongsTo(User, { foreignKey: 'user_id' });
User.hasMany(Rating, { foreignKey: 'user_id' });

Rating.belongsTo(Store, { foreignKey: 'store_id' });
Store.hasMany(Rating, { foreignKey: 'store_id' });

export { sequelize, User, Store, Rating };