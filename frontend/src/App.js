import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Profile from './components/Profile';

// Navigation component
const Navigation = () => {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <nav style={{
      backgroundColor: '#007bff',
      padding: '1rem',
      marginBottom: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <Link 
          to="/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            fontSize: '1.5rem',
            fontWeight: 'bold'
          }}
        >
          Auth System
        </Link>
        
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {isAuthenticated ? (
            <>
              <span style={{ color: 'white' }}>
                Welcome, {user?.name}!
              </span>
              <Link
                to="/profile"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '4px'
                }}
              >
                Profile
              </Link>
              <button
                onClick={logout}
                style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  borderRadius: '4px'
                }}
              >
                Login
              </Link>
              <Link
                to="/signup"
                style={{
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.5rem 1rem',
                  backgroundColor: '#28a745',
                  borderRadius: '4px'
                }}
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// Home page component
const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div style={{ textAlign: 'center', padding: '3rem' }}>
      <h1>Welcome to Auth System</h1>
      
      {isAuthenticated ? (
        <div>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            Hello, {user?.name}! You are successfully logged in.
          </p>
          <Link
            to="/profile"
            style={{
              display: 'inline-block',
              padding: '1rem 2rem',
              backgroundColor: '#007bff',
              color: 'white',
              textDecoration: 'none',
              borderRadius: '4px',
              fontSize: '1.1rem'
            }}
          >
            View Profile
          </Link>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
            A secure authentication system built with Fastify and React.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link
              to="/signup"
              style={{
                display: 'inline-block',
                padding: '1rem 2rem',
                backgroundColor: '#28a745',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
                fontSize: '1.1rem'
              }}
            >
              Get Started
            </Link>
            <Link
              to="/login"
              style={{
                display: 'inline-block',
                padding: '1rem 2rem',
                backgroundColor: '#007bff',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '4px',
                fontSize: '1.1rem'
              }}
            >
              Login
            </Link>
          </div>
        </div>
      )}
      
      <div style={{ marginTop: '3rem', color: '#666' }}>
        <h3>Features:</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li>✅ User Registration</li>
          <li>✅ Secure Login with JWT</li>
          <li>✅ Protected Profile Page</li>
          <li>✅ Password Hashing</li>
          <li>✅ Form Validation</li>
          <li>✅ Error Handling</li>
        </ul>
      </div>
    </div>
  );
};

// Main app with routing
const AppContent = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

// Main App component
function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;