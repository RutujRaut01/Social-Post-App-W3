import React, { useState } from 'react';
import { Card, Form, Button } from 'react-bootstrap';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const CreatePost = ({ onPostCreated }) => {
    const [text, setText] = useState('');
    const [imageUrl, setImageUrl] = useState(''); // Simple URL input for now as per "simple text or image"
    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text && !imageUrl) return;

        try {
            const newPost = {
                userId: user.userId,
                username: user.username,
                content: {
                    text,
                    image: imageUrl
                }
            };

            await axios.post('/posts', newPost);
            setText('');
            setImageUrl('');
            if (onPostCreated) onPostCreated();
        } catch (error) {
            console.error("Error creating post", error);
            alert("Failed to create post");
        }
    };

    if (!user) return null;

    return (
        <Card className="create-post-card">
            <Card.Body>
                <h5 className="mb-3">Create Post</h5>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3">
                        <Form.Control
                            as="textarea"
                            rows={3}
                            placeholder="What's on your mind?"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                    </Form.Group>
                    <Form.Group className="mb-3">
                        <Form.Control
                            type="text"
                            placeholder="Image URL (optional)"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                    </Form.Group>
                    <div className="d-flex justify-content-end">
                        <Button variant="primary" type="submit" disabled={!text && !imageUrl}>
                            Post
                        </Button>
                    </div>
                </Form>
            </Card.Body>
        </Card>
    );
};

export default CreatePost;
