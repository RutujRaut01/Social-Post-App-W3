import React, { useState } from 'react';
import { Card, Button, Form, Badge } from 'react-bootstrap';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const PostCard = ({ post }) => {
    const { user } = useAuth();
    const [likes, setLikes] = useState(post.likes || []);
    const [comments, setComments] = useState(post.comments || []);
    const [commentText, setCommentText] = useState('');
    const [showComments, setShowComments] = useState(false);

    const isLiked = user && likes.some(like => like.userId === user.userId);

    const handleLike = async () => {
        if (!user) return alert("Please login to like");

        // Optimistic update
        const previousLikes = [...likes];
        if (isLiked) {
            setLikes(likes.filter(l => l.userId !== user.userId));
        } else {
            setLikes([...likes, { userId: user.userId, username: user.username }]);
        }

        try {
            await axios.put(`/posts/${post._id}/like`, { userId: user.userId, username: user.username });
        } catch (error) {
            console.error("Like failed", error);
            setLikes(previousLikes); // Revert
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim() || !user) return;

        try {
            const res = await axios.post(`/posts/${post._id}/comment`, {
                userId: user.userId,
                username: user.username,
                text: commentText
            });
            // Update comments from response which is the updated post
            setComments(res.data.comments);
            setCommentText('');
        } catch (error) {
            console.error("Comment failed", error);
            alert("Failed to post comment");
        }
    };

    return (
        <Card className="post-card">
            <Card.Body>
                <div className="d-flex align-items-center mb-3">
                    <div
                        className="rounded-circle bg-secondary d-flex justify-content-center align-items-center text-white me-2"
                        style={{ width: '40px', height: '40px', fontSize: '1.2rem' }}
                    >
                        {post.username.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h6 className="mb-0 fw-bold">{post.username}</h6>
                        <small className="text-muted">{new Date(post.createdAt).toLocaleDateString()}</small>
                    </div>
                </div>

                <Card.Text style={{ whiteSpace: 'pre-wrap' }}>
                    {post.content.text}
                </Card.Text>

                {post.content.image && (
                    <div className="mb-3">
                        <img
                            src={post.content.image}
                            alt="Post content"
                            className="img-fluid rounded"
                            style={{ maxHeight: '400px', width: '100%', objectFit: 'cover' }}
                        />
                    </div>
                )}

                <hr />

                <div className="d-flex justify-content-between align-items-center">
                    <button
                        className={`interaction-btn ${isLiked ? 'liked' : ''}`}
                        onClick={handleLike}
                    >
                        <i className={`bi ${isLiked ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                        {isLiked ? 'Liked' : 'Like'} ({likes.length})
                    </button>

                    <button
                        className="interaction-btn"
                        onClick={() => setShowComments(!showComments)}
                    >
                        <i className="bi bi-chat"></i> Comment ({comments.length})
                    </button>
                </div>

                {showComments && (
                    <div className="mt-3">
                        {comments.map((comment, idx) => (
                            <div key={idx} className="mb-2 bg-light p-2 rounded">
                                <strong>{comment.username}</strong>: {comment.text}
                            </div>
                        ))}

                        {user && (
                            <Form onSubmit={handleComment} className="mt-2 d-flex gap-2">
                                <Form.Control
                                    type="text"
                                    placeholder="Write a comment..."
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                />
                                <Button type="submit" variant="primary" size="sm">Post</Button>
                            </Form>
                        )}
                    </div>
                )}
            </Card.Body>
        </Card>
    );
};

export default PostCard;
