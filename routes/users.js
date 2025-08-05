const express = require('express');
const router = express.Router();
const Applicant = require('../models/Applicant');

// POST: Register applicant
router.post('/', async (req, res) => {
    try {
        const applicant = new Applicant(req.body);
        await applicant.save();
        res.status(201).json(applicant);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// GET: All applicants
router.get('/', async (req, res) => {
    try {
        const applicants = await Applicant.find().sort({ date: -1 });
        res.json(applicants);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE: Remove applicant
router.delete('/:id', async (req, res) => {
    try {
        await Applicant.findByIdAndDelete(req.params.id);
        res.json({ message: 'Applicant deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PATCH: Approve applicant
router.patch('/:id/approve', async (req, res) => {
    try {
        const applicant = await Applicant.findByIdAndUpdate(
            req.params.id,
            { approved: true },
            { new: true }
        );
        res.json(applicant);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
