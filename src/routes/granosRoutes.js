const router = require('express').Router();
const {
  getGranos, getGranoById, createGrano, updateGrano, deleteGrano, hardDeleteGrano,
} = require('../controllers/granosController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', getGranos);
router.get('/:id', getGranoById);
router.post('/', protect, adminOnly, createGrano);
router.put('/:id', protect, adminOnly, updateGrano);
router.delete('/:id', protect, adminOnly, deleteGrano);
router.delete('/:id/permanent', protect, adminOnly, hardDeleteGrano);

module.exports = router;
