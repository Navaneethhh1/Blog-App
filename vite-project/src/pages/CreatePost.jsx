import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import apiClient from '../api/client';
import './CreatePost.css';

const CreatePost = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: '',
        status: 'draft'
    });
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchCategories();
        if (isEditing) {
            fetchPost();
        }
    }, [id]);

    const fetchCategories = async () => {
        try {
            const response = await apiClient.get('/categories');
            setCategories(response.data.categories);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const fetchPost = async () => {
        try {
            const response = await apiClient.get(`/posts/${id}`);
            const post = response.data.post;
            setFormData({
                title: post.title,
                content: post.content,
                category: post.category || '',
                status: post.status
            });
        } catch (error) {
            console.error('Failed to fetch post:', error);
            setError('Failed to load post');
        }
    };

    const handleSubmit = async (e, publishStatus) => {
        e.preventDefault();
        setError('');

        if (!formData.title.trim()) {
            setError('Title is required');
            return;
        }

        if (!formData.content.trim()) {
            setError('Content is required');
            return;
        }

        setLoading(true);

        try {
            const postData = {
                ...formData,
                status: publishStatus || formData.status
            };

            if (isEditing) {
                await apiClient.put(`/posts/${id}`, postData);
            } else {
                await apiClient.post('/posts', postData);
            }

            navigate('/dashboard');
        } catch (error) {
            setError(error.response?.data?.error || 'Failed to save post');
        } finally {
            setLoading(false);
        }
    };

    // Simple formatting functions
    const insertFormatting = (before, after = before) => {
        const textarea = document.getElementById('content');
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const selectedText = formData.content.substring(start, end);
        const newText =
            formData.content.substring(0, start) +
            before + selectedText + after +
            formData.content.substring(end);

        setFormData({ ...formData, content: newText });

        // Restore cursor position
        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + before.length, end + before.length);
        }, 0);
    };

    return (
        <div className="create-post-page">
            <div className="container">
                <div className="create-post-header">
                    <h1>{isEditing ? 'Edit Post' : 'Create New Post'}</h1>
                    <p className="text-muted">
                        {isEditing ? 'Update your blog post' : 'Share your thoughts with the world'}
                    </p>
                </div>

                <form onSubmit={(e) => handleSubmit(e, 'published')} className="create-post-form">
                    {error && <div className="alert alert-error">{error}</div>}

                    <div className="form-row">
                        <div className="form-group" style={{ flex: 2 }}>
                            <label htmlFor="title">Title *</label>
                            <input
                                type="text"
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                placeholder="Enter an engaging title..."
                                required
                            />
                        </div>

                        <div className="form-group" style={{ flex: 1 }}>
                            <label htmlFor="category">Category</label>
                            <select
                                id="category"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            >
                                <option value="">Select category</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.slug}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Content *</label>

                        {/* Simple formatting toolbar */}
                        <div className="editor-toolbar">
                            <button type="button" onClick={() => insertFormatting('**')} title="Bold">
                                <strong>B</strong>
                            </button>
                            <button type="button" onClick={() => insertFormatting('*')} title="Italic">
                                <em>I</em>
                            </button>
                            <button type="button" onClick={() => insertFormatting('# ', '')} title="Heading">
                                H1
                            </button>
                            <button type="button" onClick={() => insertFormatting('## ', '')} title="Heading 2">
                                H2
                            </button>
                            <button type="button" onClick={() => insertFormatting('- ', '')} title="List">
                                • List
                            </button>
                            <button type="button" onClick={() => insertFormatting('[', '](url)')} title="Link">
                                🔗 Link
                            </button>
                        </div>

                        <div className="editor-wrapper">
                            <textarea
                                id="content"
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                placeholder="Write your story using Markdown formatting...

Examples:
**bold text**
*italic text*
# Heading 1
## Heading 2
- List item
[link text](https://example.com)"
                                required
                            />
                        </div>
                        <p className="editor-hint">
                            💡 Tip: Use Markdown formatting. Your content will be displayed with proper formatting.
                        </p>
                    </div>

                    <div className="form-actions">
                        <button
                            type="button"
                            onClick={() => navigate('/dashboard')}
                            className="btn btn-secondary"
                            disabled={loading}
                        >
                            Cancel
                        </button>
                        <div className="form-actions-right">
                            <button
                                type="button"
                                onClick={(e) => handleSubmit(e, 'draft')}
                                className="btn btn-secondary"
                                disabled={loading}
                            >
                                {loading ? 'Saving...' : 'Save as Draft'}
                            </button>
                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={loading}
                            >
                                {loading ? 'Publishing...' : '✓ Publish'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;
