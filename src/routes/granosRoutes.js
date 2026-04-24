const router = require('express').Router();
const {
  getGranos, getGranoById, createGrano, updateGrano, deleteGrano,
} = require('../controllers/granosController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getGranos);
router.get('/:id', getGranoById);
router.post('/', protect, adminOnly, createGrano);
router.put('/:id', protect, adminOnly, updateGrano);
router.delete('/:id', protect, adminOnly, deleteGrano);

module.exports = router;
