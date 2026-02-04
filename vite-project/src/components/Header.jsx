import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
    const { user, isAuthenticated, isWriter, logout } = useAuth();

    return (
        <header className="header">
            <div className="container">
                <div className="header-content">
                    <Link to="/" className="logo" aria-label="BlogSpace home">
                        <svg className="logo-mark" width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <circle cx="12" cy="12" r="9" stroke="var(--color-primary)" strokeWidth="1.5" fill="none" />
                            <path d="M8.5 13.5l7-7" stroke="var(--color-primary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M14 7.5l1 1" stroke="var(--color-primary)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="logo-text">BlogSpace</span>
                    </Link>

                    <nav className="nav">
                        <Link to="/" className="nav-link">Home</Link>

                        {isAuthenticated ? (
                            <>
                                {isWriter && (
                                    <>
                                        <Link to="/dashboard" className="nav-link">My Posts</Link>
                                        <Link to="/create-post" className="nav-link">Create Post</Link>
                                    </>
                                )}

                                <div className="user-menu">
                                    <div className="user-info">
                                        <div className="user-avatar">
                                            {user?.username?.charAt(0).toUpperCase()}
                                        </div>
                                        <div className="user-details">
                                            <span className="user-name">{user?.username}</span>
                                            <span className="user-role">{user?.role}</span>
                                        </div>
                                    </div>
                                    <button onClick={logout} className="btn btn-secondary btn-sm">
                                        Logout
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="nav-link">Login</Link>
                                <Link to="/register" className="btn btn-primary btn-sm">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;
