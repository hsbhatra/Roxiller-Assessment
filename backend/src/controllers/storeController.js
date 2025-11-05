import { Store, Rating } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';

// POST /api/stores  (Admin only)
export const createStore = asyncHandler(async (req, res) => {
  const { name, email, address } = req.body;
  if (!name || name.length < 3) {
    return res.status(400).json({ message: 'Store name is required (min 3 chars)' });
  }

  const store = await Store.create({ name, email, address });
  return res.status(201).json({ message: 'Store created', store });
});

// GET /api/stores (All logged-in users)
export const listStores = asyncHandler(async (req, res) => {
  const stores = await Store.findAll({
    include: [{
      model: Rating,
      attributes: []
    }],
    order: [['id', 'ASC']]
  });

  return res.json(stores);
});