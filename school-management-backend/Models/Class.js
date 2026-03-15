const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
  nip: { type: String, required: true },
  teacher: { type: String, required: true },
  subject: { type: String, required: true },
});

module.exports = mongoose.model('Class', classSchema);
