import { Rating, Store, User } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { validateRating } from '../utils/validators.js';

// POST /api/ratings
// Create or update a user's rating for a store
export const upsertRating = asyncHandler(async (req, res) => {
  const { store_id, value } = req.body;
  const { valid, errors } = validateRating({ store_id, value });
  if (!valid) return res.status(400).json({ errors });

  // Check store existence
  const store = await Store.findByPk(store_id);
  if (!store) return res.status(404).json({ message: 'Store not found' });

  // Check if user already rated
  const existing = await Rating.findOne({
    where: { store_id, user_id: req.user.id }
  });

  if (existing) {
    existing.value = value;
    await existing.save();
    return res.json({ message: 'Rating updated successfully' });
  }

  await Rating.create({ store_id, user_id: req.user.id, value });
  return res.status(201).json({ message: 'Rating created successfully' });
});

// GET /api/ratings/store/:id
// Fetch average rating and individual user ratings for a store
export const getStoreRatings = asyncHandler(async (req, res) => {
  const storeId = parseInt(req.params.id, 10);
  if (isNaN(storeId)) return res.status(400).json({ message: 'Invalid store id' });

  const store = await Store.findByPk(storeId);
  if (!store) return res.status(404).json({ message: 'Store not found' });

  const ratings = await Rating.findAll({
    where: { store_id: storeId },
    include: [{ model: User, attributes: ['id', 'name', 'email'] }]
  });

  // Compute average rating
  const avg =
    ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length).toFixed(2)
      : null;

  return res.json({
    store: { id: store.id, name: store.name },
    average_rating: avg,
    total_ratings: ratings.length,
    ratings
  });
});