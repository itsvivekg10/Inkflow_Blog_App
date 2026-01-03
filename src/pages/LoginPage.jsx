import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../app/feature/auth/authSlice';
import { useNavigate } from 'react-router-dom';
import { requestPermission } from "../utils/requestPermission";

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fcmToken, setFcmToken] = useState(null);
  const [isTokenLoading, setIsTokenLoading] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, user } = useSelector((state) => state.auth);

  // 1. Fetch token on mount
  useEffect(() => {
    const fetchToken = async () => {
      try {
        const token = await requestPermission();
        if (token) {
          setFcmToken(token);
          console.log("FCM Token initialized:", token);
        }
      } catch (err) {
        console.error("Failed to get FCM token:", err);
      } finally {
        setIsTokenLoading(false);
      }
    };
    fetchToken();
  }, []);
let getFcmToken = localStorage.getItem("fcm_token")
console.log(getFcmToken)
  // 2. Redirect on successful login
  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Safety check: if token hasn't loaded, try to fetch it one last time
    let tokenToSend = getFcmToken;
    if (!tokenToSend) {
      tokenToSend = await requestPermission();
    }

    dispatch(loginUser({ email, password, fcmToken: tokenToSend }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="mt-2 text-sm text-gray-600">Please sign in to your account</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm text-center">
            {error}
          </div>
        )}

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                required
                className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading || isTokenLoading}
              className={`group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors ${
                (loading || isTokenLoading) ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              {isTokenLoading ? 'Setting up notifications...' : loading ? 'Signing in...' : 'Sign in'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;