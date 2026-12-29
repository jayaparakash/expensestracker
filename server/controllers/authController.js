import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

// Shape of the user object we send to the client (never includes the password)
const toUserResponse = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  monthlyBudget: user.monthlyBudget,
});

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      res.status(409);
      throw new Error('Email is already registered');
    }

    const user = await User.create({ name, email, password });
    res.status(201).json({ user: toUserResponse(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
};

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Password has select:false on the schema, so ask for it explicitly
    const user = await User.findOne({ email }).select('+password');

    // Same message for both cases so attackers can't tell which emails exist
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      throw new Error('Invalid email or password');
    }

    res.json({ user: toUserResponse(user), token: generateToken(user._id) });
  } catch (error) {
    next(error);
  }
};

// GET /api/auth/me  (protected)
export const getMe = async (req, res, next) => {
  try {
    res.json({ user: toUserResponse(req.user) });
  } catch (error) {
    next(error);
  }
};
