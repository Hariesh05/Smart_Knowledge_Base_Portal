
import React, { useState } from 'react';
import { useAuth } from '../App';

const Login: React.FC = () => {
  const { login } = useAuth();
  const [isSimulating, setIsSimulating] = useState(false);

  const handleMockGoogleLogin = (role: 'admin' | 'user') => {
    setIsSimulating(true);
    // Simulate network delay
    setTimeout(() => {
      if (role === 'admin') {
        login('admin@portal.com', 'System Administrator', 'google_id_admin');
      } else {
        login('Hariesh@gmail.com', 'Hariesh R', 'g_002');
      }
      setIsSimulating(false);
    }, 800);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-200 mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome Back</h1>
          <p className="mt-2 text-slate-600">Smart Knowledge Base Portal</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl shadow-slate-200 border border-slate-100">
          <div className="space-y-4">
            <button
              onClick={() => handleMockGoogleLogin('user')}
              disabled={isSimulating}
              className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-200 rounded-xl font-semibold text-slate-700 hover:bg-slate-50 transition-all active:scale-95 disabled:opacity-50"
            >
              <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
              {isSimulating ? 'Connecting...' : 'Sign in with Google'}
            </button>
            
            {/* ...existing code... */}

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleMockGoogleLogin('admin')}
                className="text-xs font-semibold py-2 px-3 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 hover:bg-indigo-100 transition-colors"
              >
                Log in as Admin
              </button>
              <button
                onClick={() => handleMockGoogleLogin('user')}
                className="text-xs font-semibold py-2 px-3 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-100 hover:bg-emerald-100 transition-colors"
              >
                Log in as User
              </button>
            </div>
          </div>
        </div>
        
        {/* ...existing code... */}
      </div>
    </div>
  );
};

export default Login;
