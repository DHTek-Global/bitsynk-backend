const mongoose = require('mongoose');

const projectSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['All Work', 'UI/UX Design', 'Web Development', 'Branding'],
  },
  image: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  link: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Project', projectSchema);
