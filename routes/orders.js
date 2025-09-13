const express = require('express');
const { body, validationResult } = require('express-validator');
const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const { authenticateToken, requireAdmin, requireDeliveryBoy, requireAdminOrDeliveryBoy } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post('/', authenticateToken, [
  body('shippingAddress.street').trim().notEmpty().withMessage('Street address is required'),
  body('shippingAddress.city').trim().notEmpty().withMessage('City is required'),
  body('shippingAddress.state').trim().notEmpty().withMessage('State is required'),
  body('shippingAddress.zipCode').trim().notEmpty().withMessage('Zip code is required'),
  body('shippingAddress.country').trim().notEmpty().withMessage('Country is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { shippingAddress, notes } = req.body;
    const userId = req.user._id;

    // Get user's cart (you'll need to implement cart storage)
    // For now, we'll expect items to be passed in the request
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Validate items and calculate total
    let total = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product || !product.isActive) {
        return res.status(400).json({ 
          message: `Product ${item.productId} not found or not available` 
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}` 
        });
      }

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price
      });

      total += product.price * item.quantity;

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
    }

    // Create order
    const order = new Order({
      user: userId,
      items: orderItems,
      total,
      shippingAddress,
      notes,
      paymentMethod: 'Cash on Delivery'
    });

    await order.save();

    // Populate order with product details
    await order.populate('items.product', 'name price image');

    res.status(201).json({
      message: 'Order placed successfully',
      order
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Server error while creating order' });
  }
});

// @route   GET /api/orders
// @desc    Get user's orders
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const query = { user: req.user._id };

    if (status && ['Pending', 'Assigned', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(query)
      .populate('items.product', 'name price image')
      .populate('assignedDeliveryBoy', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalOrders: total,
        hasNext: skip + orders.length < total,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
});

// @route   GET /api/orders/:id
// @desc    Get single order
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email phone')
      .populate('items.product', 'name price image description')
      .populate('assignedDeliveryBoy', 'name email phone');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if user has access to this order
    if (req.user.role === 'user' && order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Server error while fetching order' });
  }
});

// @route   GET /api/orders/admin/all
// @desc    Get all orders (Admin only)
// @access  Private (Admin)
router.get('/admin/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { page = 1, limit = 20, status, deliveryBoy } = req.query;
    const query = {};

    if (status && ['Pending', 'Assigned', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
      query.status = status;
    }

    if (deliveryBoy) {
      query.assignedDeliveryBoy = deliveryBoy;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(query)
      .populate('user', 'name email phone')
      .populate('items.product', 'name price image')
      .populate('assignedDeliveryBoy', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalOrders: total,
        hasNext: skip + orders.length < total,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Get admin orders error:', error);
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
});

// @route   GET /api/orders/delivery/assigned
// @desc    Get assigned orders for delivery boy
// @access  Private (Delivery Boy)
router.get('/delivery/assigned', authenticateToken, requireDeliveryBoy, async (req, res) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const query = { assignedDeliveryBoy: req.user._id };

    if (status && ['Pending', 'Assigned', 'Shipped', 'Delivered', 'Cancelled'].includes(status)) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const orders = await Order.find(query)
      .populate('user', 'name email phone address')
      .populate('items.product', 'name price image')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Order.countDocuments(query);

    res.json({
      orders,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalOrders: total,
        hasNext: skip + orders.length < total,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Get delivery orders error:', error);
    res.status(500).json({ message: 'Server error while fetching orders' });
  }
});

// @route   PUT /api/orders/:id/assign
// @desc    Assign order to delivery boy (Admin only)
// @access  Private (Admin)
router.put('/:id/assign', authenticateToken, requireAdmin, [
  body('deliveryBoyId').isMongoId().withMessage('Valid delivery boy ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { deliveryBoyId } = req.body;

    // Check if delivery boy exists and has correct role
    const deliveryBoy = await User.findById(deliveryBoyId);
    if (!deliveryBoy || deliveryBoy.role !== 'deliveryBoy') {
      return res.status(400).json({ message: 'Invalid delivery boy' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { 
        assignedDeliveryBoy: deliveryBoyId,
        status: 'Assigned' // Automatically change status to Assigned when delivery boy is assigned
      },
      { new: true }
    ).populate('assignedDeliveryBoy', 'name email phone');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json({
      message: 'Order assigned successfully',
      order
    });
  } catch (error) {
    console.error('Assign order error:', error);
    res.status(500).json({ message: 'Server error while assigning order' });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private (Admin or Delivery Boy)
router.put('/:id/status', authenticateToken, requireAdminOrDeliveryBoy, [
  body('status').isIn(['Pending', 'Assigned', 'Shipped', 'Delivered', 'Cancelled']).withMessage('Invalid status')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { status } = req.body;
    const orderId = req.params.id;

    // Check if order exists
    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check permissions
    if (req.user.role === 'deliveryBoy') {
      // Delivery boy can only update orders assigned to them
      if (order.assignedDeliveryBoy.toString() !== req.user._id.toString()) {
        return res.status(403).json({ message: 'You can only update orders assigned to you' });
      }
    }

    // Update order status
    const updateData = { status };
    
    // Set delivery date when order is delivered
    if (status === 'Delivered') {
      updateData.deliveryDate = new Date();
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      updateData,
      { new: true }
    ).populate('assignedDeliveryBoy', 'name email phone');

    res.json({
      message: 'Order status updated successfully',
      order: updatedOrder
    });
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Server error while updating order status' });
  }
});

// @route   GET /api/orders/delivery/boys
// @desc    Get all delivery boys (Admin only)
// @access  Private (Admin)
router.get('/delivery/boys', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const deliveryBoys = await User.find({ role: 'deliveryBoy' })
      .select('name email phone')
      .sort({ name: 1 });

    res.json(deliveryBoys);
  } catch (error) {
    console.error('Get delivery boys error:', error);
    res.status(500).json({ message: 'Server error while fetching delivery boys' });
  }
});

module.exports = router;
