const Subscription = require('../models/Subscription');

function calculateNextRenewalDate(fromDate, frequency, intervalCount = 1) {
  const date = new Date(fromDate);
  const count = Math.max(1, Number(intervalCount || 1));
  switch (frequency) {
    case 'daily':
      date.setDate(date.getDate() + count);
      break;
    case 'weekly':
      date.setDate(date.getDate() + 7 * count);
      break;
    case 'monthly':
      date.setMonth(date.getMonth() + count);
      break;
    case 'quarterly':
      date.setMonth(date.getMonth() + 3 * count);
      break;
    case 'yearly':
      date.setFullYear(date.getFullYear() + count);
      break;
    case 'custom':
      date.setMonth(date.getMonth() + count);
      break;
    default:
      date.setMonth(date.getMonth() + 1);
  }
  return date;
}

exports.getAll = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Subscription.find({ user: req.user.id }).sort({ nextRenewalDate: 1 }).skip(skip).limit(limit),
      Subscription.countDocuments({ user: req.user.id })
    ]);

    res.json({ success: true, items, page, limit, total });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch subscriptions', error: error.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const item = await Subscription.findOne({ _id: req.params.id, user: req.user.id });
    if (!item) return res.status(404).json({ success: false, message: 'Subscription not found' });
    res.json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch subscription', error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { name, amount, currency, frequency, intervalCount, startDate, category, paymentMode, notes, status } = req.body;
    if (!name || amount == null || !frequency || !startDate) {
      return res.status(400).json({ success: false, message: 'name, amount, frequency, startDate are required' });
    }
    const nextRenewalDate = calculateNextRenewalDate(startDate, frequency, intervalCount);
    const created = await Subscription.create({
      user: req.user.id,
      name,
      amount,
      currency,
      frequency,
      intervalCount,
      startDate,
      nextRenewalDate,
      category,
      paymentMode,
      notes,
      status
    });
    res.status(201).json({ success: true, item: created });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create subscription', error: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.startDate || updates.frequency || updates.intervalCount) {
      const base = updates.startDate || new Date();
      updates.nextRenewalDate = calculateNextRenewalDate(base, updates.frequency || 'monthly', updates.intervalCount || 1);
    }
    const item = await Subscription.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      updates,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ success: false, message: 'Subscription not found' });
    res.json({ success: true, item });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update subscription', error: error.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Subscription.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!item) return res.status(404).json({ success: false, message: 'Subscription not found' });
    res.json({ success: true, message: 'Subscription deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete subscription', error: error.message });
  }
};

exports.getStats = async (req, res) => {
  try {
    const items = await Subscription.find({ user: req.user.id });

    const monthlyEquivalent = (s) => {
      const amount = Number(s.amount || 0);
      const count = Math.max(1, Number(s.intervalCount || 1));
      switch (s.frequency) {
        case 'daily':
          return amount * (365 / 12);
        case 'weekly':
          return amount * (52 / 12);
        case 'monthly':
          return amount / 1;
        case 'quarterly':
          return amount / 3;
        case 'yearly':
          return amount / 12;
        case 'custom':
          return amount / count; // custom interpreted as N months
        default:
          return amount;
      }
    };

    const totalMonthly = items.reduce((sum, s) => sum + monthlyEquivalent(s), 0);
    const totalYearly = totalMonthly * 12;
    const now = new Date();
    const activeCount = items.filter(s => s.status === 'active').length;
    const expiredCount = items.filter(s => s.status === 'active' && s.nextRenewalDate && new Date(s.nextRenewalDate) < now).length;

    const byCategory = items.reduce((acc, s) => {
      const key = s.category || 'other';
      acc[key] = acc[key] || { count: 0, monthly: 0 };
      acc[key].count += 1;
      acc[key].monthly += monthlyEquivalent(s);
      return acc;
    }, {});

    // 6-month trend (count of renewals due per month)
    const trend = [];
    const start = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    for (let i = 0; i < 6; i++) {
      const ref = new Date(start.getFullYear(), start.getMonth() + i, 1);
      const month = ref.getMonth();
      const year = ref.getFullYear();
      const nextMonth = new Date(year, month + 1, 1);
      const count = items.filter(s => s.nextRenewalDate && new Date(s.nextRenewalDate) >= ref && new Date(s.nextRenewalDate) < nextMonth).length;
      trend.push({ label: `${year}-${String(month + 1).padStart(2, '0')}`, renewals: count });
    }

    res.json({ success: true, stats: { totalMonthly, totalYearly, activeCount, expiredCount, byCategory, trend } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get stats', error: error.message });
  }
};


