import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';
import { format } from 'date-fns';
import './WriterDashboard.css';

const WriterDashboard = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMyPosts();
    }, []);

    const fetchMyPosts = async () => {
        try {
            setLoading(true);
            const response = await apiClient.get('/posts/user/my-posts');
            setPosts(response.data.posts);
        } catch (error) {
            console.error('Failed to fetch posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this post?')) return;

        try {
            await apiClient.delete(`/posts/${id}`);
            setPosts(posts.filter(post => post.id !== id));
        } catch (error) {
            console.error('Failed to delete post:', error);
            alert('Failed to delete post');
        }
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="dashboard-page">
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1>My Posts</h1>
                        <p className="text-muted">Manage your blog posts</p>
                    </div>
                    <Link to="/create-post" className="btn btn-primary">
                        ✍️ Create New Post
                    </Link>
                </div>

                {posts.length === 0 ? (
                    <div className="empty-state card">
                        <h2>No posts yet</h2>
                        <p>Start writing your first blog post!</p>
                        <Link to="/create-post" className="btn btn-primary">
                            Create Your First Post
                        </Link>
                    </div>
                ) : (
                    <div className="posts-list">
                        {posts.map((post) => (
                            <div key={post.id} className="post-item card fade-in">
                                <div className="post-item-header">
                                    <div>
                                        <div className="post-item-status">
                                            <span className={`status-badge ${post.status}`}>
                                                {post.status === 'published' ? '✓ Published' : '📝 Draft'}
                                            </span>
                                            {post.category && (
                                                <span className="post-item-category">{post.category}</span>
                                            )}
                                        </div>
                                        <h3 className="post-item-title">{post.title}</h3>
                                        <p className="post-item-date">
                                            Created {format(new Date(post.created_at), 'MMM dd, yyyy')}
                                            {post.updated_at !== post.created_at && (
                                                <> • Updated {format(new Date(post.updated_at), 'MMM dd, yyyy')}</>
                                            )}
                                        </p>
                                    </div>
                                    <div className="post-item-actions">
                                        <Link to={`/post/${post.id}`} className="btn btn-secondary btn-sm">
                                            👁️ View
                                        </Link>
                                        <Link to={`/edit-post/${post.id}`} className="btn btn-secondary btn-sm">
                                            ✏️ Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="btn btn-danger btn-sm"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WriterDashboard;
