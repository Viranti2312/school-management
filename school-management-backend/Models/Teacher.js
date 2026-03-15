const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  nip: { type: String, required: true, unique: true },
});

module.exports = mongoose.model('Teacher', teacherSchema);
