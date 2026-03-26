const router  = require('express').Router();
const Book    = require('../models/Book');
const auth    = require('../middleware/auth');

// Get all books (public)
router.get('/', async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single book (public)
router.get('/:id', async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'الكتاب غير موجود' });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add book (admin only)
router.post('/', auth, auth.isAdmin, async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update book (admin only)
router.put('/:id', auth, auth.isAdmin, async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete book (admin only)
router.delete('/:id', auth, auth.isAdmin, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'تم حذف الكتاب' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
