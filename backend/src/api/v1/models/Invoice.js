const mongoose = require('mongoose');

const invoiceItemSchema = new mongoose.Schema({
  description: { type: String, required: true },
  quantity: { type: Number, required: true },
  unitPrice: { type: Number, required: true },
  gstRate: { type: Number, default: 0 },
  amount: { type: Number, required: true }
});

const invoiceSchema = new mongoose.Schema({
  invoiceNumber: {
    type: String,
    required: true
  },
  clientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  tenantId: {
    type: String,
    required: true,
    index: true
  },
  items: [invoiceItemSchema],
  subTotal: {
    type: Number,
    required: true
  },
  totalGst: {
    type: Number,
    required: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'sent', 'paid', 'cancelled'],
    default: 'draft'
  },
  dueDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Compound index for unique invoice number per tenant
invoiceSchema.index({ invoiceNumber: 1, tenantId: 1 }, { unique: true });

const Invoice = mongoose.model('Invoice', invoiceSchema);

module.exports = Invoice;
