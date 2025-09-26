const express = require('express');
const router = express.Router();
const controller = require('../controllers/taskController');
const auth = require('../middleware/authMiddleware');

// All routes protected
router.use(auth);

router.post('/', controller.createTask);
router.get('/', controller.getTasks);
router.get('/:id', controller.getTaskById);
router.put('/:id', controller.updateTask);
router.patch('/:id/status', controller.updateStatus);
router.patch('/:id/priority', controller.updatePriority);
router.delete('/:id', controller.deleteTask);

module.exports = router;
