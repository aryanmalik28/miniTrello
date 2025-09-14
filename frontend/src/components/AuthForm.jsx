import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import '../styles/AuthForm.css';

export default function AuthForm({ mode = 'login' }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { login, signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await signup(formData.name, formData.email, formData.password);
      }
      navigate('/boards');
    } catch (err) {
      alert('Error: ' + err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="auth-container">
      <h2 className="auth-title">{mode === 'login' ? 'Login' : 'Sign Up'}</h2>

      <form onSubmit={handleSubmit}>
        {mode === 'signup' && (
          <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="auth-input" required />
        )}
        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="auth-input" require />
        <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} className="auth-input" required />
        <button type="submit" className="auth-button">
          {mode === 'login' ? 'Login' : 'Sign Up'} </button>
        
      </form>
     
      <p className="auth-footer">
        {mode === 'login' ? "Don't have an account? " : "Already have an account? "}
        <button onClick={() => navigate(mode === 'login' ? '/signup' : '/')} className="auth-link" >
          {mode === 'login' ? 'Sign up' : 'Login'}
        </button>
      </p>
    </div>
  );
}
