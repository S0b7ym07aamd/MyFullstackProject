const express = require('express');
const router = express.Router();

router.get('/stats', (req, res) => {
  res.json({
    success: true,
    data: {
      totalRevenue: 847320,
      totalOrders: 1248,
      totalProducts: 64,
      totalCustomers: 3842
    }
  });
});

module.exports = router;
