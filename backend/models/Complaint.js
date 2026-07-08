const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      unique: true,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      default: 'Not specified',
    },
    image: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      default: 'Pending',
    },
  },
  {
    collection: 'complaints',
    timestamps: true,
  }
);

module.exports = mongoose.model('Complaint', complaintSchema, 'complaints');
