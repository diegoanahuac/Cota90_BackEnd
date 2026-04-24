const router = require('express').Router();
const { body } = require('express-validator');
const { createContacto, getContactos, markAsRead } = require('../controllers/contactosController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/', [
  body('name').notEmpty().withMessage('El nombre es obligatorio'),
  body('email').isEmail().withMessage('Email inválido'),
  body('subject').isIn(['info-granos', 'mayoreo', 'suscripcion', 'envios', 'otro'])
    .withMessage('Asunto inválido'),
  body('message').notEmpty().withMessage('El mensaje es obligatorio'),
], createContacto);

router.get('/', protect, adminOnly, getContactos);
router.patch('/:id/read', protect, adminOnly, markAsRead);

module.exports = router;
