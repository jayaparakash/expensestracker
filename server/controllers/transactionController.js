import Transaction from '../models/Transaction.js';

// Whitelisted sort options -> MongoDB sort objects (never pass user input straight in)
const SORT_OPTIONS = {
  newest: { date: -1, createdAt: -1 },
  oldest: { date: 1, createdAt: 1 },
  'amount-high': { amount: -1 },
  'amount-low': { amount: 1 },
};

// Escape regex special characters so a search like "a+b" doesn't break the query
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/transactions?search=&type=&category=&startDate=&endDate=&sort=&page=&limit=
export const getTransactions = async (req, res, next) => {
  try {
    // Only accept plain strings from the query (blocks payloads like ?type[$ne]=x)
    const str = (value) => (typeof value === 'string' ? value.trim() : '');
    const search = str(req.query.search);
    const type = str(req.query.type);
    const category = str(req.query.category);
    const startDate = str(req.query.startDate);
    const endDate = str(req.query.endDate);
    const sort = str(req.query.sort) || 'newest';
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 1000);

    // Always scope to the logged-in user
    const filter = { user: req.user._id };

    if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };
    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      // Include the whole end day
      if (endDate) filter.date.$lte = new Date(`${endDate}T23:59:59.999Z`);
    }

    // Run the page query and the count in parallel
    const [transactions, total] = await Promise.all([
      Transaction.find(filter)
        .sort(SORT_OPTIONS[sort] || SORT_OPTIONS.newest)
        .skip((page - 1) * limit)
        .limit(limit),
      Transaction.countDocuments(filter),
    ]);

    res.json({
      transactions,
      page,
      pages: Math.max(Math.ceil(total / limit), 1),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/transactions
export const createTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, note } = req.body;
    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      date,
      note,
    });
    res.status(201).json(transaction);
  } catch (error) {
    next(error);
  }
};

// PUT /api/transactions/:id
export const updateTransaction = async (req, res, next) => {
  try {
    const { title, amount, type, category, date, note } = req.body;

    // Filtering by both _id AND user means you can't edit someone else's data
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { title, amount, type, category, date, note },
      { new: true, runValidators: true }
    );

    if (!transaction) {
      res.status(404);
      throw new Error('Transaction not found');
    }

    res.json(transaction);
  } catch (error) {
    next(error);
  }
};

// DELETE /api/transactions/:id
export const deleteTransaction = async (req, res, next) => {
  try {
    const transaction = await Transaction.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!transaction) {
      res.status(404);
      throw new Error('Transaction not found');
    }

    res.json({ message: 'Transaction deleted', id: transaction._id });
  } catch (error) {
    next(error);
  }
};

// GET /api/transactions/summary
// One aggregation with $facet returns totals, category breakdown and monthly data together.
export const getSummary = async (req, res, next) => {
  try {
    const now = new Date();
    // First day of the month, 5 months ago -> gives 6 months including the current one
    const sixMonthsAgo = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1));
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));

    const [result] = await Transaction.aggregate([
      // req.user._id is already an ObjectId, which aggregate() requires
      { $match: { user: req.user._id } },
      {
        $facet: {
          totals: [{ $group: { _id: '$type', total: { $sum: '$amount' } } }],

          byCategory: [
            { $match: { type: 'expense' } },
            { $group: { _id: '$category', total: { $sum: '$amount' } } },
            { $sort: { total: -1 } },
          ],

          monthly: [
            { $match: { date: { $gte: sixMonthsAgo } } },
            {
              $group: {
                _id: { month: { $dateToString: { format: '%Y-%m', date: '$date' } }, type: '$type' },
                total: { $sum: '$amount' },
              },
            },
          ],

          currentMonthExpense: [
            { $match: { type: 'expense', date: { $gte: monthStart } } },
            { $group: { _id: null, total: { $sum: '$amount' } } },
          ],
        },
      },
    ]);

    const income = result.totals.find((t) => t._id === 'income')?.total || 0;
    const expense = result.totals.find((t) => t._id === 'expense')?.total || 0;

    // Build all 6 months so months with no data still show as 0 on the chart
    const monthly = [];
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1));
      const key = d.toISOString().slice(0, 7); // "YYYY-MM"
      const find = (type) =>
        result.monthly.find((m) => m._id.month === key && m._id.type === type)?.total || 0;
      monthly.push({
        month: d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' }),
        key,
        income: find('income'),
        expense: find('expense'),
      });
    }

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      byCategory: result.byCategory.map((c) => ({ category: c._id, total: c.total })),
      monthly,
      currentMonthExpense: result.currentMonthExpense[0]?.total || 0,
      monthlyBudget: req.user.monthlyBudget,
    });
  } catch (error) {
    next(error);
  }
};
