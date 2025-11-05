import bcrypt from 'bcrypt';
import { User } from '../models/index.js';
import { asyncHandler } from '../middlewares/errorHandler.js';
import { validateSignup } from '../utils/validators.js'; // we'll reuse password regex

/* ---------- PUT /api/auth/update-password ----------
   Allows any logged-in user to change their password.
   Required fields: oldPassword, newPassword
*/
export const updatePassword = asyncHandler(async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword)
    return res.status(400).json({ message: 'Both oldPassword and newPassword are required' });

  // Validate new password strength (reuse regex from validateSignup)
  const passwordRegex = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;
  if (!passwordRegex.test(newPassword)) {
    return res.status(400).json({
      message: 'New password must be 8-16 chars, include at least one uppercase and one special character'
    });
  }

  // Find the logged-in user
  const user = await User.findByPk(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  // Verify old password
  const isMatch = await bcrypt.compare(oldPassword, user.password);
  if (!isMatch) return res.status(400).json({ message: 'Old password is incorrect' });

  // Hash and update
  const hashed = await bcrypt.hash(newPassword, 10);
  user.password = hashed;
  await user.save();

  return res.json({ message: 'Password updated successfully' });
});