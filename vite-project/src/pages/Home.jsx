import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiClient from '../api/client';
import { format } from 'date-fns';
import './Home.css';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    const [searchTerm, setSearchTerm] = useState('');

    const selectedCategory = searchParams.get('category') || '';

    useEffect(() => {
        fetchPosts();
        fetchCategories();
    }, [selectedCategory, searchParams.get('search')]);

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const params = {};
            if (selectedCategory) params.category = selectedCategory;
            if (searchParams.get('search')) params.search = searchParams.get('search');

            const response = await apiClient.get('/posts', { params });
            setPosts(response.data.posts);
        } catch (error) {
            console.error('Failed to fetch posts:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await apiClient.get('/categories');
            setCategories(response.data.categories);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            setSearchParams({ search: searchTerm });
        } else {
            setSearchParams({});
        }
    };

    const handleCategoryFilter = (category) => {
        if (category) {
            setSearchParams({ category });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div className="home-page">
            <div className="hero">
                <div className="container">
                    <h1 className="hero-title fade-in">Discover Amazing Stories</h1>
                    <p className="hero-subtitle fade-in">
                        Explore insightful articles from talented writers around the world
                    </p>

                    <div className="hero-actions fade-in" style={{ animationDelay: '160ms' }}>
                        <form onSubmit={handleSearch} className="search-form">
                            <input
                                type="text"
                                placeholder="Search posts..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="search-input"
                            />
                            <button type="submit" className="btn btn-primary">
                                🔍 Search
                            </button>
                        </form>

                        <div className="hero-cta-wrap">
                            <Link to="/register" className="btn btn-primary hero-cta" style={{ marginLeft: '12px' }}>
                                Get started
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="categories-filter">
                    <button
                        className={`category-chip ${!selectedCategory ? 'active' : ''}`}
                        onClick={() => handleCategoryFilter('')}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            className={`category-chip ${selectedCategory === cat.slug ? 'active' : ''}`}
                            onClick={() => handleCategoryFilter(cat.slug)}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                    </div>
                ) : posts.length === 0 ? (
                    <div className="empty-state">
                        <h2>No posts found</h2>
                        <p>Be the first to write something amazing!</p>
                    </div>
                ) : (
                    <div className="posts-grid">
                        {posts.map((post, index) => (
                            <Link
                                to={`/post/${post.id}`}
                                key={post.id}
                                className="post-card card fade-in"
                                style={{ animationDelay: `${index * 60}ms` }}
                            >
                                <div className="post-category">{post.category || 'Uncategorized'}</div>
                                <h2 className="post-title">{post.title}</h2>
                                <div
                                    className="post-excerpt"
                                    dangerouslySetInnerHTML={{
                                        __html: post.content.substring(0, 150) + '...'
                                    }}
                                />
                                <div className="post-meta">
                                    <span className="post-author">✍️ {post.author_name}</span>
                                    <span className="post-date">
                                        {format(new Date(post.created_at), 'MMM dd, yyyy')}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
