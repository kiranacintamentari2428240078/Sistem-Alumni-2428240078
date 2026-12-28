const Prodi = require('../models/prodiModel');

exports.create = async (req, res) => {
  try {
    const prodi = await Prodi.create(req.body);
    res.status(201).json(prodi);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getAll = async (req, res) => {
  res.json(await Prodi.find());
};

exports.getById = async (req, res) => {
  try {
    const prodi = await Prodi.findById(req.params.id);
    if (!prodi) return res.status(404).json({ message: 'Prodi tidak ditemukan' });
    res.json(prodi);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const prodi = await Prodi.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!prodi) return res.status(404).json({ message: 'Prodi tidak ditemukan' });
    res.json(prodi);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const prodi = await Prodi.findByIdAndDelete(req.params.id);
    if (!prodi) return res.status(404).json({ message: 'Prodi tidak ditemukan' });
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};