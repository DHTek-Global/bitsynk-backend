const mongoose = require('mongoose');

const contactSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
  },
  projectType: {
    type: String,
    enum: ['web dev', 'mobile app', 'Ui/ux', 'branding'],
  },
  timeline: {
    type: String,
    enum: ['1-2', '3-6', '6+'],
  },
  contactPreference: {
    type: String,
    enum: ['email', 'phone', 'either'],
  },
  description: {
    type: String,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Contact', contactSchema);
