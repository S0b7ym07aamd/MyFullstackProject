const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  res.status(201).json({
    success: true,
    message: 'User registered successfully. Activation email sent!',
    data: {
      name: name || 'Demo User',
      email,
      activationLink: `http://localhost:5000/api/auth/activate/demo_token_123`
    }
  });
};

const loginUser = async (req, res) => {
  const { email } = req.body;
  const token = jwt.sign({ id: 'user_1' }, process.env.JWT_SECRET || 'myproject_jwt_secret_key', { expiresIn: '30d' });
  res.json({
    success: true,
    data: {
      _id: 'user_1',
      name: 'Mohamed Sabry',
      email,
      role: 'admin',
      token
    }
  });
};

const activateAccount = async (req, res) => {
  res.json({ success: true, message: 'Account activated successfully!' });
};

const getMe = async (req, res) => {
  res.json({ success: true, data: { name: 'Mohamed Sabry', email: 'admin@myproject.com', role: 'admin' } });
};

module.exports = { registerUser, loginUser, activateAccount, getMe };
