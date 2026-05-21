const Client = require('../models/Client');

exports.getAllClients = async (req, res) => {
  try {
    // Filter by tenantId
    const clients = await Client.find({ tenantId: req.tenantId });

    res.status(200).json({
      status: 'success',
      results: clients.length,
      data: { clients }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.createClient = async (req, res) => {
  try {
    // Inject tenantId from middleware
    const newClient = await Client.create({
      ...req.body,
      tenantId: req.tenantId
    });

    res.status(201).json({
      status: 'success',
      data: { client: newClient }
    });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.getClient = async (req, res) => {
  try {
    const client = await Client.findOne({
      _id: req.params.id,
      tenantId: req.tenantId
    });

    if (!client) {
      return res.status(404).json({ status: 'fail', message: 'No client found with that ID' });
    }

    res.status(200).json({ status: 'success', data: { client } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.updateClient = async (req, res) => {
  try {
    const client = await Client.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.tenantId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!client) {
      return res.status(404).json({ status: 'fail', message: 'No client found with that ID' });
    }

    res.status(200).json({ status: 'success', data: { client } });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};

exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findOneAndDelete({
      _id: req.params.id,
      tenantId: req.tenantId
    });

    if (!client) {
      return res.status(404).json({ status: 'fail', message: 'No client found with that ID' });
    }

    res.status(204).json({ status: 'success', data: null });
  } catch (err) {
    res.status(400).json({ status: 'fail', message: err.message });
  }
};
