import { User, Store, Rating } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { Op, fn, col } from 'sequelize';

/* ---------- Dashboard Summary ----------
   GET /api/admin/dashboard
   Returns total users, total stores, total ratings
*/
export const getDashboardStats = asyncHandler(async (req, res) => {
  const [users, stores, ratings] = await Promise.all([
    User.count(),
    Store.count(),
    Rating.count()
  ]);

  return res.json({
    total_users: users,
    total_stores: stores,
    total_ratings: ratings
  });
});

/* ---------- Stores List with Average Ratings ----------
   GET /api/admin/stores?search=&sortBy=&order=
   Allows filtering by name/email/address
*/
export const getStoresList = asyncHandler(async (req, res) => {
  const { search = '', sortBy = 'name', order = 'ASC' } = req.query;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { address: { [Op.like]: `%${search}%` } }
    ];
  }

  const stores = await Store.findAll({
    where,
    order: [[sortBy, order]],
    attributes: ['id', 'name', 'email', 'address'],
    include: [
      {
        model: Rating,
        attributes: []
      }
    ]
  });

  // compute average ratings manually
  const result = await Promise.all(
    stores.map(async (store) => {
      const avg = await Rating.findOne({
        where: { store_id: store.id },
        attributes: [[fn('AVG', col('value')), 'avgRating']]
      });
      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        average_rating: avg?.get('avgRating')
          ? parseFloat(avg.get('avgRating')).toFixed(2)
          : null
      };
    })
  );

  return res.json(result);
});

/* ---------- Users List ----------
   GET /api/admin/users?search=&role=&sortBy=&order=
   Allows filtering by name/email/address/role
*/
export const getUsersList = asyncHandler(async (req, res) => {
  const { search = '', role = '', sortBy = 'name', order = 'ASC' } = req.query;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { address: { [Op.like]: `%${search}%` } }
    ];
  }
  if (role) where.role = role;

  const users = await User.findAll({
    where,
    order: [[sortBy, order]],
    attributes: ['id', 'name', 'email', 'address', 'role']
  });

  return res.json(users);
});