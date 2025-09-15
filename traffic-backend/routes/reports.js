const express = require('express');
const Report = require('../models/report');

const router = express.Router();

// Submit new report
router.post('/', async (req, res) => {
  try {
    const { type, location, description } = req.body;
    const newReport = new Report({ type, location, description });
    await newReport.save();
    res.json({ message: "✅ Report submitted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "❌ Failed to submit report" });
  }
});

// Get all reports
router.get('/', async (req, res) => {
  try {
    const reports = await Report.find();
    res.json(reports);
  } catch (err) {
    res.status(500).json({ message: "❌ Failed to fetch reports" });
  }
});

module.exports = router;
