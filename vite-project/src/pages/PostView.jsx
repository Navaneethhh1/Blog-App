import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import apiClient from '../api/client';
import { useAuth } from '../context/AuthContext';
import { format } from 'date-fns';
import './PostView.css';

const PostView = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        fetchPost();
    }, [id]);

    const fetchPost = async () => {
        try {
            setLoading(true);
            const response = await apiClient.get(`/posts/${id}`);
            setPost(response.data.post);
        } catch (error) {
            console.error('Failed to fetch post:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete this post?')) return;

        try {
            setDeleting(true);
            await apiClient.delete(`/posts/${id}`);
            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to delete post:', error);
            alert('Failed to delete post');
        } finally {
            setDeleting(false);
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="container">
                <div className="empty-state">
                    <h2>Post not found</h2>
                    <Link to="/" className="btn btn-primary">Go Home</Link>
                </div>
            </div>
        );
    }

    const isAuthor = user?.id === post.author_id;

    return (
        <div className="post-view">
            <div className="container">
                <article className="post-content card fade-in">
                    <div className="post-header">
                        {post.category && (
                            <span className="post-category">{post.category}</span>
                        )}
                        <h1 className="post-title">{post.title}</h1>

                        <div className="post-meta">
                            <div className="author-info">
                                <div className="author-avatar">
                                    {post.author_name?.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <div className="author-name">{post.author_name}</div>
                                    <div className="post-date">
                                        {format(new Date(post.created_at), 'MMMM dd, yyyy')}
                                    </div>
                                </div>
                            </div>

                            {isAuthor && (
                                <div className="post-actions">
                                    <Link to={`/edit-post/${post.id}`} className="btn btn-secondary btn-sm">
                                        ✏️ Edit
                                    </Link>
                                    <button
                                        onClick={handleDelete}
                                        className="btn btn-danger btn-sm"
                                        disabled={deleting}
                                    >
                                        🗑️ {deleting ? 'Deleting...' : 'Delete'}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <div
                        className="post-body"
                        dangerouslySetInnerHTML={{ __html: post.content }}
                    />
                </article>

                <div className="post-footer">
                    <Link to="/" className="btn btn-secondary">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PostView;
