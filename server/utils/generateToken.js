import jwt from 'jsonwebtoken';

// The token only stores the user id; everything else is looked up on each request
const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

export default generateToken;
