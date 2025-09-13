const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: 'Access token required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_super_secret_jwt_key_2024');
    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

// Check if user is admin
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// Check if user is delivery boy
const requireDeliveryBoy = (req, res, next) => {
  if (req.user.role !== 'deliveryBoy') {
    return res.status(403).json({ message: 'Delivery boy access required' });
  }
  next();
};

// Check if user is admin or delivery boy
const requireAdminOrDeliveryBoy = (req, res, next) => {
  if (req.user.role !== 'admin' && req.user.role !== 'deliveryBoy') {
    return res.status(403).json({ message: 'Admin or delivery boy access required' });
  }
  next();
};

module.exports = {
  authenticateToken,
  requireAdmin,
  requireDeliveryBoy,
  requireAdminOrDeliveryBoy
};
