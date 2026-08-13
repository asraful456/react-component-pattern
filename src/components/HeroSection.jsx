import React, { useState } from 'react';
import { Search, MapPin, ChevronDown, SlidersHorizontal } from 'lucide-react';

export default function HeroSection() {
  const [jobTitle, setJobTitle] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('All Categories');

  const categories = [
    'All Categories',
    'Technology',
    'Design',
    'Marketing',
    'Finance',
    'Healthcare',
    'Education',
    'Sales',
    'Engineering',
  ];

  const popularSearches = [
    'React Developer',
    'Product Manager',
    'Data Scientist',
    'UX Designer',
    'DevOps Engineer',
    'Marketing Lead',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    console.log({ jobTitle, location, category });
  };

  return (
    // ১. এখানে w-full এবং overflow-hidden যোগ করা হয়েছে যেন স্ক্রলবার না আসে
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 text-white min-h-[520px] flex flex-col justify-center items-center">
      
      {/* Background Soft Overlay Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/15 via-transparent to-transparent pointer-events-none" />

      {/* মেইন কন্টেইনারে w-full নিশ্চিত করা হয়েছে */}
      <div className="max-w-4xl mx-auto text-center relative z-10 w-full">
        
        {/* Counter Badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 px-3.5 py-1 rounded-full text-xs sm:text-sm font-medium mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>2,500+ Active Jobs</span>
        </div>

        {/* Title */}
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white text-center">
          Find Your Dream Job
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto mb-8 sm:mb-10 mt-4 font-normal leading-relaxed">
          Search thousands of opportunities from top companies worldwide. Your next career move starts here.
        </p>

        {/* ২. Search Card Container - এখানে w-full এবং max-w-2xl যোগ করা হয়েছে */}
        <div className="w-full max-w-2xl mx-auto bg-white rounded-2xl p-3 sm:p-4 shadow-2xl text-gray-800 mb-6">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3 items-center">
            
            {/* Input 1: Job Title */}
            <div className="flex items-center gap-3 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition">
              <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="Job title, keyword, or company"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-sm text-gray-800 placeholder-gray-400"
              />
            </div>

            {/* Input 2: Location */}
            <div className="flex items-center gap-3 w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-transparent transition">
              <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="City, state, or remote"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-sm text-gray-800 placeholder-gray-400"
              />
            </div>

            {/* Category Dropdown */}
            <div className="relative w-full md:w-64 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 flex items-center justify-between focus-within:ring-2 focus-within:ring-indigo-500 flex-shrink-0">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-transparent appearance-none focus:outline-none text-sm text-gray-700 cursor-pointer pr-6"
              >
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-gray-400 absolute right-4 pointer-events-none" />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-7 py-3.5 rounded-xl transition duration-200 shadow-md hover:shadow-lg whitespace-nowrap flex-shrink-0 cursor-pointer"
            >
              Search Jobs
            </button>
          </form>

          {/* Advanced Filters Toggle */}
          <div className="mt-4 text-center">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-indigo-600 transition cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Advanced Filters
            </button>
          </div>
        </div>

        {/* Popular Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm text-blue-100 mt-6">
          <span className="font-medium text-white/80 mr-1">Popular:</span>
          {popularSearches.map((tag, idx) => (
            <button
              key={idx}
              type="button"
              className="bg-white/10 hover:bg-white/20 border border-white/15 px-3 py-1.5 rounded-full text-xs font-medium text-white transition duration-150 backdrop-blur-sm cursor-pointer"
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}