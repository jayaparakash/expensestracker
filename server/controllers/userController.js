import User from '../models/User.js';

// PUT /api/users/budget
export const updateBudget = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { monthlyBudget: req.body.monthlyBudget },
      { new: true, runValidators: true }
    );

    res.json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        monthlyBudget: user.monthlyBudget,
      },
    });
  } catch (error) {
    next(error);
  }
};
