import { User, Store, Rating } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { Op, fn, col } from 'sequelize';
import bcrypt from 'bcrypt';

/* ===========================================================
   GET /api/admin/dashboard
   → Summary: total users, total stores, total ratings
=========================================================== */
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

/* ===========================================================
   GET /api/admin/stores
   → List of stores with average ratings, supports:
     ?search=&sortBy=&order=&page=&limit=
=========================================================== */
export const getStoresList = asyncHandler(async (req, res) => {
  const {
    search = '',
    sortBy = 'name',
    order = 'ASC',
    page = 1,
    limit = 20
  } = req.query;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { address: { [Op.like]: `%${search}%` } }
    ];
  }

  const offset = (Math.max(parseInt(page, 10), 1) - 1) * parseInt(limit, 10);

  const stores = await Store.findAll({
    where,
    order: [[sortBy, order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC']],
    attributes: ['id', 'name', 'email', 'address', 'owner_id'],
    limit: parseInt(limit, 10),
    offset
  });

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
        owner_id: store.owner_id,
        average_rating: avg?.get('avgRating')
          ? parseFloat(avg.get('avgRating')).toFixed(2)
          : null
      };
    })
  );

  const total = await Store.count({ where });

  return res.json({
    stores: result,
    total,
    page: parseInt(page, 10),
    limit: parseInt(limit, 10)
  });
});

/* ===========================================================
   POST /api/admin/users
   → Admin adds a new user (normal/admin/store_owner)
   Body: { name, email, password, address, role }
=========================================================== */
export const createUserByAdmin = asyncHandler(async (req, res) => {
  const { name, email, password, address, role = 'user' } = req.body;

  // --- Validation ---
  if (!name || name.trim().length < 20 || name.trim().length > 60) {
    return res
      .status(400)
      .json({ message: 'Name must be between 20 and 60 characters' });
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }
  if (!password || !/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(password)) {
    return res.status(400).json({
      message:
        'Password must be 8-16 characters, include 1 uppercase and 1 special character'
    });
  }
  if (address && address.length > 400) {
    return res.status(400).json({ message: 'Address too long (max 400)' });
  }
  if (!['admin', 'user', 'store_owner'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  // --- Uniqueness check ---
  const existing = await User.findOne({ where: { email } });
  if (existing)
    return res.status(400).json({ message: 'Email already registered' });

  // --- Hash password & save ---
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    password: hashed,
    address,
    role
  });

  return res.status(201).json({
    message: 'User created successfully',
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

/* ===========================================================
   GET /api/admin/users
   → List users with optional filters/sorting/pagination
     ?search=&role=&sortBy=&order=&page=&limit=
=========================================================== */
export const getUsersList = asyncHandler(async (req, res) => {
  const {
    search = '',
    role = '',
    sortBy = 'name',
    order = 'ASC',
    page = 1,
    limit = 20
  } = req.query;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { email: { [Op.like]: `%${search}%` } },
      { address: { [Op.like]: `%${search}%` } }
    ];
  }
  if (role) where.role = role;

  const offset = (Math.max(parseInt(page, 10), 1) - 1) * parseInt(limit, 10);

  const users = await User.findAll({
    where,
    order: [[sortBy, order.toUpperCase() === 'DESC' ? 'DESC' : 'ASC']],
    attributes: ['id', 'name', 'email', 'address', 'role'],
    limit: parseInt(limit, 10),
    offset
  });

  const total = await User.count({ where });

  return res.json({
    users,
    total,
    page: parseInt(page, 10),
    limit: parseInt(limit, 10)
  });
});

/* ===========================================================
   GET /api/admin/users/:id
   → View user details (if store_owner, include their store & avg rating)
=========================================================== */
export const getUserDetails = asyncHandler(async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) return res.status(400).json({ message: 'Invalid user ID' });

  const user = await User.findByPk(id, {
    attributes: ['id', 'name', 'email', 'address', 'role']
  });
  if (!user) return res.status(404).json({ message: 'User not found' });

  const result = { user };

  // If the user is a store owner → include their store info
  if (user.role === 'store_owner') {
    const store = await Store.findOne({
      where: { owner_id: user.id },
      attributes: ['id', 'name', 'email', 'address']
    });

    if (store) {
      const avg = await Rating.findOne({
        where: { store_id: store.id },
        attributes: [[fn('AVG', col('value')), 'avgRating']]
      });

      result.store = {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        average_rating: avg?.get('avgRating')
          ? parseFloat(avg.get('avgRating')).toFixed(2)
          : null
      };
    } else {
      result.store = null;
    }
  }

  return res.json(result);
});
