const Invoice = require('../models/Invoice');

exports.getAllInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ tenantId: req.tenantId }).populate('clientId', 'name email');

    res.status(200).json({
      status: 'success',
      results: invoices.length,
      data: { invoices }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.createInvoice = async (req, res) => {
  try {
    const { items, clientId, invoiceNumber, dueDate } = req.body;

    // Calculate totals and GST
    let subTotal = 0;
    let totalGst = 0;

    const processedItems = items.map(item => {
      const amount = item.quantity * item.unitPrice;
      const gstAmount = (amount * (item.gstRate || 0)) / 100;
      
      subTotal += amount;
      totalGst += gstAmount;

      return {
        ...item,
        amount
      };
    });

    const totalAmount = subTotal + totalGst;

    const newInvoice = await Invoice.create({
      invoiceNumber,
      clientId,
      tenantId: req.tenantId,
      items: processedItems,
      subTotal,
      totalGst,
      totalAmount,
      dueDate
    });

    res.status(201).json({
      status: 'success',
      data: { invoice: newInvoice }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.getInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOne({
      _id: req.params.id,
      tenantId: req.tenantId
    }).populate('clientId');

    if (!invoice) {
      return res.status(404).json({ status: 'fail', message: 'No invoice found with that ID' });
    }

    res.status(200).json({ status: 'success', data: { invoice } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.updateInvoiceStatus = async (req, res) => {
  try {
    const invoice = await Invoice.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.tenantId },
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!invoice) {
      return res.status(404).json({ status: 'fail', message: 'No invoice found with that ID' });
    }

    res.status(200).json({ status: 'success', data: { invoice } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.tenantId
    });

    if (!invoice) {
      return res.status(404).json({ status: 'fail', message: 'No invoice found with that ID' });
    }

    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
