const Post = require('../models/Post');

const getPosts = async (req, res) => {
    try {
        const posts = await Post.find().sort({ createdAt: -1 }); // Newest first
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching posts', error: error.message });
    }
};

const createPost = async (req, res) => {
    try {
        // userId and username should come from the frontend (stored in localstorage/context)
        // In a real app, userId comes from the token.
        const { userId, username, content } = req.body;

        if (!content || (!content.text && !content.image)) {
            return res.status(400).json({ message: 'Post must contain text or image' });
        }

        const newPost = new Post({
            userId,
            username,
            content
        });

        await newPost.save();
        res.status(201).json(newPost);
    } catch (error) {
        res.status(500).json({ message: 'Error creating post', error: error.message });
    }
};

const likePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId, username } = req.body;

        const post = await Post.findById(id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        const alreadyLiked = post.likes.find(like => like.userId.toString() === userId);

        if (alreadyLiked) {
            // Unlike
            post.likes = post.likes.filter(like => like.userId.toString() !== userId);
        } else {
            // Like
            post.likes.push({ userId, username });
        }

        await post.save();
        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Error updating likes', error: error.message });
    }
};

const commentPost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId, username, text } = req.body;

        if (!text) return res.status(400).json({ message: 'Comment text is required' });

        const post = await Post.findById(id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        post.comments.push({ userId, username, text });
        await post.save();

        res.status(200).json(post);
    } catch (error) {
        res.status(500).json({ message: 'Error adding comment', error: error.message });
    }
};

module.exports = { getPosts, createPost, likePost, commentPost };
