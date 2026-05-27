const express = require('express');
const Record = require('../models/Record');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const records = await Record.find().sort({ createdAt: -1 });
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch records', error });
  }
});

router.post('/', async (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email || age == null) {
    return res.status(400).json({ message: 'Name, email, and age are required.' });
  }

  try {
    const newRecord = new Record({ name, email, age });
    const saved = await newRecord.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create record', error });
  }
});

router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const updates = req.body;

  try {
    const updatedRecord = await Record.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedRecord) {
      return res.status(404).json({ message: 'Record not found' });
    }

    res.json(updatedRecord);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update record', error });
  }
});

router.delete('/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Record.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Record not found' });
    }
    res.json({ message: 'Record deleted', id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete record', error });
  }
});

module.exports = router;
