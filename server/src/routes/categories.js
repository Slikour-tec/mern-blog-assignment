const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { body, validationResult } = require('express-validator');

// GET /api/categories
router.get('/', async (req, res, next) => {
  try {
    const cats = await Category.find();
    res.json(cats);
  } catch (err) { next(err); }
});

// POST /api/categories
router.post('/', body('name').isLength({ min: 1 }).trim(), async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const cat = new Category({ name: req.body.name });
    await cat.save();
    res.status(201).json(cat);
  } catch (err) { next(err); }
});

module.exports = router;
