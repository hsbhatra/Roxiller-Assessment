export function validateSignup({ name, email, password, address }) {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 20 || name.trim().length > 60) {
    errors.push('name must be a string between 20 and 60 characters');
  }

  if (!email || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email)) {
    errors.push('email must be a valid email address');
  }

  // Password: 8-16 chars, at least one uppercase, at least one special char
  if (!password || typeof password !== 'string' || !/^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/.test(password)) {
    errors.push('password must be 8-16 chars, include at least one uppercase and one special character');
  }

  if (address && address.length > 400) {
    errors.push('address must be at most 400 characters');
  }

  return { valid: errors.length === 0, errors };
}

export function validateRating({ store_id, value }) {
  const errors = [];
  if (!Number.isInteger(store_id) || store_id <= 0) errors.push('store_id must be a positive integer');
  if (!Number.isInteger(value) || value < 1 || value > 5) errors.push('value must be integer between 1 and 5');
  return { valid: errors.length === 0, errors };
}