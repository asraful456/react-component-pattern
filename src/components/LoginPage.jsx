import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // ১. নেভিগেশনের জন্য useNavigate ব্যবহার করা হয়েছে
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Login attempt:', { email, password });

    // ২. এখানে ব্যাকএন্ড API কল হবে। এখন টেস্টের জন্য হোম পেজে নিয়ে যাবে:
    alert('Login Successful!');
    navigate('/'); 
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Welcome Back</h2>
          <p className="text-sm text-gray-500 mt-2">
            Please enter your details to sign in
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent outline-none transition text-sm text-gray-800"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent outline-none transition text-sm text-gray-800"
            />
          </div>

          {/* Extra options */}
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <label className="flex items-center text-gray-600 cursor-pointer">
              <input type="checkbox" className="rounded border-gray-300 text-[#8CC63F] focus:ring-[#8CC63F] mr-2" />
              Remember me
            </label>
            <a href="#" className="text-[#8CC63F] font-semibold hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#8CC63F] hover:bg-[#7ab235] text-white font-semibold py-3.5 rounded-xl transition shadow-md hover:shadow-lg cursor-pointer"
          >
            Sign In
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#8CC63F] font-bold hover:underline">
            Register here
          </Link>
        </p>

      </div>
    </div>
  );
}