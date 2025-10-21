const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Comment = require('../models/Comment');
const { body, validationResult } = require('express-validator');
const authMiddleware = require('../middleware/authMiddleware');

// GET /api/posts?search=&page=&limit=&category=
router.get('/', async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', category } = req.query;
    const query = {};
    if (search) query.$or = [{ title: new RegExp(search, 'i') }, { content: new RegExp(search, 'i') }];
    if (category) query.category = category;
    const skip = (Number(page) - 1) * Number(limit);
    const [posts, total] = await Promise.all([
      Post.find(query).populate('category').sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Post.countDocuments(query),
    ]);
    res.json({ data: posts, meta: { total, page: Number(page), limit: Number(limit) } });
  } catch (err) { next(err); }
});

// GET /api/posts/:id
router.get('/:id', async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id).populate('category');
    if (!post) return res.status(404).json({ message: 'Not found' });
    const comments = await Comment.find({ post: post._id }).sort({ createdAt: -1 });
    res.json({ post, comments });
  } catch (err) { next(err); }
});

// POST /api/posts
router.post('/', authMiddleware, [
  body('title').notEmpty(),
  body('content').notEmpty(),
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    const post = new Post({
      title: req.body.title,
      content: req.body.content,
      category: req.body.category,
      featuredImage: req.body.featuredImage,
      author: req.user.id,
    });
    await post.save();
    res.status(201).json(post);
  } catch (err) { next(err); }
});

// PUT /api/posts/:id
router.put('/:id', authMiddleware, [body('title').optional().notEmpty(), body('content').optional().notEmpty()], async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (String(post.author) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    ['title','content','category','featuredImage'].forEach((k) => { if (req.body[k] !== undefined) post[k] = req.body[k]; });
    await post.save();
    res.json(post);
  } catch (err) { next(err); }
});

// DELETE /api/posts/:id
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    if (String(post.author) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await post.remove();
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
});

// Comments — POST /api/posts/:id/comments
router.post('/:id/comments', [body('content').notEmpty(), body('authorName').optional().trim()], async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    const comment = new Comment({ post: post._id, authorName: req.body.authorName || 'Anonymous', content: req.body.content });
    await comment.save();
    res.status(201).json(comment);
  } catch (err) { next(err); }
});

module.exports = router;
