import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Spinner, Alert } from 'react-bootstrap';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';
import { useAuth } from '../context/AuthContext';

const Feed = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    const fetchPosts = async () => {
        try {
            const res = await axios.get('/posts');
            setPosts(res.data);
            setLoading(false);
        } catch (err) {
            console.error(err);
            setError('Failed to load posts');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div className="feed-container">
            {user && <CreatePost onPostCreated={fetchPosts} />}

            {loading ? (
                <div className="text-center">
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : (
                <>
                    {posts.length === 0 ? (
                        <div className="text-center text-muted p-5">
                            <h4>No posts yet</h4>
                            <p>Be the first to post something!</p>
                        </div>
                    ) : (
                        posts.map(post => (
                            <PostCard key={post._id} post={post} />
                        ))
                    )}
                </>
            )}
        </div>
    );
};

export default Feed;
