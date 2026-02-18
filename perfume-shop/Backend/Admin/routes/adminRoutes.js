const express = require('express');
const router = express.Router();
const productRoutes = require('./productRoutes');
const authController = require("../controllers/AuthController");
const upload = require("../../config/multer");



router.post("/login",upload.any(), authController.loginAdmin);
router.use('/products', productRoutes);

router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Admin API is running',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;
