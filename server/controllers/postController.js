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

        console.log(`Like request for post ${id} by user ${userId} (${username})`);

        const post = await Post.findById(id);
        if (!post) {
            console.log('Post not found');
            return res.status(404).json({ message: 'Post not found' });
        }

        // Ensure likes array exists
        if (!post.likes) post.likes = [];

        const alreadyLiked = post.likes.find(like => like.userId.toString() === userId);

        if (alreadyLiked) {
            // Unlike
            console.log('Unliking post');
            post.likes = post.likes.filter(like => like.userId.toString() !== userId);
        } else {
            // Like
            console.log('Liking post');
            post.likes.push({ userId, username });
        }

        await post.save();
        console.log('Post saved with new likes count:', post.likes.length);
        res.status(200).json(post);
    } catch (error) {
        console.error('Error in likePost:', error);
        res.status(500).json({ message: 'Error updating likes', error: error.message });
    }
};

const commentPost = async (req, res) => {
    try {
        const { id } = req.params;
        const { userId, username, text } = req.body;

        console.log(`Comment request for post ${id} by user ${userId}: ${text}`);

        if (!text) return res.status(400).json({ message: 'Comment text is required' });

        const post = await Post.findById(id);
        if (!post) return res.status(404).json({ message: 'Post not found' });

        post.comments.push({ userId, username, text });
        await post.save();

        console.log('Comment saved. Total comments:', post.comments.length);

        res.status(200).json(post);
    } catch (error) {
        console.error('Error in commentPost:', error);
        res.status(500).json({ message: 'Error adding comment', error: error.message });
    }
};

module.exports = { getPosts, createPost, likePost, commentPost };
