const express = require('express');
const router = express.Router();
const { registerUser, loginUser, activateAccount, getMe } = require('../controllers/authController');
const { protect } = require('../middelwares/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/activate/:token', activateAccount);
router.get('/me', protect, getMe);

module.exports = router;
