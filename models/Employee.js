const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required']
  },
  department: {
    type: String,
    required: [true, 'Department is required']
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required'],
    min: [1, 'Salary must be greater than 0']
  }
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
