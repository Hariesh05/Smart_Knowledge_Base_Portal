import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as api from '../services/api';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const res = await api.register({ name, email, password });
      const token = res.data.token;
      if (token) {
        localStorage.setItem('kb_token', token);
        navigate('/');
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Signup failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full">
        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100">
          <h2 className="text-2xl font-bold mb-6">Create an account</h2>
          {error && <div className="mb-4 text-red-600">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Name</label>
              <input value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3 border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-4 py-3 border rounded-xl" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full px-4 py-3 border rounded-xl" />
            </div>
            <button disabled={isSubmitting} className="w-full bg-indigo-600 text-white py-3 rounded-xl">{isSubmitting ? 'Creating...' : 'Sign up'}</button>
          </form>
          <p className="mt-4 text-sm text-slate-600">Already have an account? <button onClick={() => navigate('/login')} className="text-indigo-600">Sign in</button></p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
