const router = require('express').Router();
const { body, param, query } = require('express-validator');
const validate = require('../middleware/validate');
const ctrl = require('../controllers/todoController');

const todoValidation = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 500 }),
  body('description').optional().isString(),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']),
  body('due_date').optional({ nullable: true }).isISO8601(),
  body('category').optional().isString().isLength({ max: 100 }),
  body('color').optional({ nullable: true }).matches(/^#[0-9A-Fa-f]{6}$/).withMessage('Color must be a valid hex'),
  body('tags').optional().isArray(),
];

router.get('/stats', ctrl.getStats);
router.get('/', ctrl.getTodos);
router.get('/:id', param('id').isUUID(), validate, ctrl.getTodoById);
router.post('/', todoValidation, validate, ctrl.createTodo);
router.put('/:id', param('id').isUUID(), validate, todoValidation, validate, ctrl.updateTodo);
router.delete('/bulk', ctrl.bulkDelete);
router.delete('/:id', param('id').isUUID(), validate, ctrl.deleteTodo);
router.patch('/:id/toggle', param('id').isUUID(), validate, ctrl.toggleTodo);
router.post('/reorder', body('orderedIds').isArray(), validate, ctrl.reorderTodos);

module.exports = router;
