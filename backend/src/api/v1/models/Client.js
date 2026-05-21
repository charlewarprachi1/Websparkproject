const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide client name']
  },
  email: {
    type: String,
    required: [true, 'Please provide client email']
  },
  tenantId: {
    type: String,
    required: true,
    index: true // Efficient querying for multi-tenancy
  },
  address: String,
  phone: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Client = mongoose.model('Client', clientSchema);

module.exports = Client;
