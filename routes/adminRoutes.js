const express = require('express');
const router = express.Router();
const admin = require('../middleware/adminMiddleware');
const auth = require('../middleware/authMiddleware');
const ctrl = require('../controllers/adminController');

// All admin routes require auth + admin role
router.use(auth);
router.use(admin);

router.get('/users', ctrl.listUsers);
router.post('/users', ctrl.createUser);
router.delete('/users/:id', ctrl.deleteUser);
router.patch('/users/:id/role', ctrl.updateUserRole);

// assign a task to a user
router.patch('/tasks/:taskId/assign', ctrl.assignTask);

module.exports = router;
