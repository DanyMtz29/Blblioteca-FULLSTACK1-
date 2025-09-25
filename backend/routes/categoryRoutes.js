const express = require('express');
const router = express.Router();
const {
  createCategory,
  getCategories,
  deleteCategory,
  updateCategory
} = require('../controllers/categoryController');
//const { protect } = require('../middleware/authMiddleware');

router.post('/', /*protect,*/ createCategory);
router.get('/', getCategories);
router.put('/:id', /*protect,*/ updateCategory);
router.delete('/:id', /*protect,*/ deleteCategory);

module.exports = router;