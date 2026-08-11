import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("রেজিস্ট্রেশন সফল হয়েছে!");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <Link to="/" className="text-3xl font-black tracking-wider">
            <span className="text-[#8CC63F]">FARM</span>
            <span className="text-gray-800">IE</span>
          </Link>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold tracking-tight text-gray-900">
          একটি নতুন অ্যাকাউন্ট তৈরি করুন
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-gray-100 sm:rounded-xl sm:px-10">
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">পূর্ণ নাম (Full Name)</label>
              <div className="mt-1">
                <input 
                  type="text" 
                  name="fullName"
                  required 
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="আপনার পুরো নাম লিখুন"
                  className="block w-full appearance-none rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-[#8CC63F] focus:outline-none focus:ring-[#8CC63F] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">ইমেইল ঠিকানা (Email Address)</label>
              <div className="mt-1">
                <input 
                  type="email" 
                  name="email"
                  required 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@gmail.com"
                  className="block w-full appearance-none rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-[#8CC63F] focus:outline-none focus:ring-[#8CC63F] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">ফোন নম্বর (Phone Number)</label>
              <div className="mt-1">
                <input 
                  type="tel" 
                  name="phone"
                  required 
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="017xxxxxxxx"
                  className="block w-full appearance-none rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-[#8CC63F] focus:outline-none focus:ring-[#8CC63F] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">পাসওয়ার্ড (Password)</label>
              <div className="mt-1">
                <input 
                  type="password" 
                  name="password"
                  required 
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="block w-full appearance-none rounded-lg border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-[#8CC63F] focus:outline-none focus:ring-[#8CC63F] sm:text-sm"
                />
              </div>
            </div>

            <div>
              <button 
                type="submit"
                className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-[#8CC63F] hover:bg-[#7ab235] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#8CC63F] transition-colors"
              >
                রেজিস্ট্রেশন করুন
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-gray-500">অথবা</span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => alert("Google Sign-In ফিচারটি খুব শীঘ্রই যুক্ত করা হবে!")}
                className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.32 7.22 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.12 0 9.87 0 11.7c0 1.83.43 3.58 1.19 5.12l4.09-3.15z"/>
                  <path fill="#EB4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.22 0 3.17 2.68 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            আগে থেকেই অ্যাকাউন্ট আছে?{' '}
            <a href="#" className="font-medium text-[#8CC63F] hover:underline">
              লগইন করুন
            </a>
          </p>

        </div>
      </div>
    </div>
  );
}