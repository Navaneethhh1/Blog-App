import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'reader'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        const result = await register(
            formData.username,
            formData.email,
            formData.password,
            formData.role
        );

        if (result.success) {
            navigate('/');
        } else {
            setError(result.error);
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card card-glass fade-in">
                <div className="auth-header">
                    <h1>Join BlogSpace</h1>
                    <p>Create your account and start your journey</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    {error && <div className="alert alert-error">{error}</div>}

                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            required
                            minLength={3}
                            placeholder="johndoe"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="you@example.com"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength={6}
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="role">I want to be a...</label>
                        <div className="role-selector">
                            <label className={`role-option ${formData.role === 'reader' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="reader"
                                    checked={formData.role === 'reader'}
                                    onChange={handleChange}
                                />
                                <div className="role-content">
                                    <span className="role-icon">📖</span>
                                    <div>
                                        <div className="role-title">Reader</div>
                                        <div className="role-description">Browse and read amazing blog posts</div>
                                    </div>
                                </div>
                            </label>

                            <label className={`role-option ${formData.role === 'writer' ? 'selected' : ''}`}>
                                <input
                                    type="radio"
                                    name="role"
                                    value="writer"
                                    checked={formData.role === 'writer'}
                                    onChange={handleChange}
                                />
                                <div className="role-content">
                                    <span className="role-icon">✍️</span>
                                    <div>
                                        <div className="role-title">Writer</div>
                                        <div className="role-description">Create and publish your own posts</div>
                                    </div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                        {loading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?{' '}
                        <Link to="/login" className="auth-link">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
