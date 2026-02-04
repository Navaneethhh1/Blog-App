// Simple test page to verify routing works
import { useAuth } from '../context/AuthContext';

const TestPage = () => {
    const { user, isAuthenticated, isWriter } = useAuth();

    return (
        <div style={{ padding: '2rem', color: 'white' }}>
            <h1>Test Page - Debugging Info</h1>
            <div style={{ background: '#222', padding: '1rem', marginTop: '1rem', borderRadius: '8px' }}>
                <p><strong>Is Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}</p>
                <p><strong>Is Writer:</strong> {isWriter ? 'Yes' : 'No'}</p>
                <p><strong>User:</strong> {user ? JSON.stringify(user) : 'Not logged in'}</p>
                <p><strong>Local Storage Token:</strong> {localStorage.getItem('token') ? 'Present' : 'Missing'}</p>
            </div>
            <div style={{ marginTop: '2rem' }}>
                <h2>If you can see this, routing works!</h2>
                <p>The create-post page should also work if you're logged in as a writer.</p>
            </div>
        </div>
    );
};

export default TestPage;
