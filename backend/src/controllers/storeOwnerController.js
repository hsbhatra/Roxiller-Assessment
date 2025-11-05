import { Store, Rating, User } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { fn, col } from 'sequelize';

/* ---------- GET /api/owner/dashboard ----------
   Returns store info, average rating, and list of users who rated it.
   Accessible only to store owners.
*/
export const getOwnerDashboard = asyncHandler(async (req, res) => {
  // Find store owned by the logged-in user
  const store = await Store.findOne({ where: { owner_id: req.user.id } });
  if (!store) return res.status(404).json({ message: 'Store not found for this owner' });

  // Get ratings with user details
  const ratings = await Rating.findAll({
    where: { store_id: store.id },
    include: [{ model: User, attributes: ['id', 'name', 'email'] }]
  });

  // Calculate average rating
  const avg =
    ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length).toFixed(2)
      : null;

  return res.json({
    store: {
      id: store.id,
      name: store.name,
      email: store.email,
      address: store.address
    },
    average_rating: avg,
    total_ratings: ratings.length,
    rated_users: ratings.map((r) => ({
      id: r.User.id,
      name: r.User.name,
      email: r.User.email,
      rating_value: r.value
    }))
  });
});