const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/', taskController.listTasks);
router.get('/new', taskController.showForm);
router.post('/', taskController.createTask);
router.post('/calculate', taskController.calculatePriority);
router.post('/:id/delete', taskController.deleteTask);

module.exports = router;
