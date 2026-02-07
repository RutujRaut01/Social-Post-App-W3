const express = require('express');
const router = express.Router();
const { getPosts, createPost, likePost, commentPost } = require('../controllers/postController');

router.get('/', getPosts);
router.post('/', createPost);
router.put('/:id/like', likePost);
router.post('/:id/comment', commentPost);

module.exports = router;
