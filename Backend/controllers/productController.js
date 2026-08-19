const mockProducts = [
  { _id: '1', name: 'Pro Laptop X15', price: 24999, category: 'Electronics', description: 'Intel i7 13th Gen, 16GB RAM, 512GB SSD', image: 'laptop.jpg', stock: 10 },
  { _id: '2', name: 'SmartPhone Ultra', price: 12500, category: 'Mobile', description: '200MP Camera, AMOLED 120Hz, 5000mAh', image: 'phone.jpg', stock: 25 },
  { _id: '3', name: 'ProSound Headphones', price: 3200, category: 'Audio', description: 'Active Noise Cancelling, 40hr Battery', image: 'headphones.jpg', stock: 15 },
  { _id: '4', name: 'FitWatch Pro', price: 4800, category: 'Wearables', description: 'SpO2 & Heart Rate Tracker, GPS', image: 'watch.jpg', stock: 20 }
];

const getProducts = async (req, res) => {
  res.json({ success: true, data: mockProducts });
};

const getProductById = async (req, res) => {
  const product = mockProducts.find(p => p._id === req.params.id) || mockProducts[0];
  res.json({ success: true, data: product });
};

const createProduct = async (req, res) => {
  const newProduct = { _id: String(Date.now()), ...req.body };
  mockProducts.push(newProduct);
  res.status(201).json({ success: true, data: newProduct });
};

const updateProduct = async (req, res) => {
  res.json({ success: true, data: { _id: req.params.id, ...req.body } });
};

const deleteProduct = async (req, res) => {
  res.json({ success: true, message: 'Product deleted successfully' });
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
