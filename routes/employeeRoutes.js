const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

// Define routes
// Important: Place /high-salary before /:id to prevent the router from treating 'high-salary' as an 'id'
router.get('/high-salary', employeeController.getHighSalaryEmployees);

router.post('/', employeeController.createEmployee);
router.get('/', employeeController.getAllEmployees);
router.get('/:id', employeeController.getEmployeeById);
router.put('/:id', employeeController.updateEmployee);
router.delete('/:id', employeeController.deleteEmployee);

module.exports = router;
