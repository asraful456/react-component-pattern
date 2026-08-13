import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Briefcase, Bookmark, ArrowRight, Building2, Clock, X, Upload } from 'lucide-react';

export default function FeaturedJobs() {
  const [bookmarked, setBookmarked] = useState({});
  // ১. মডাল হ্যান্ডেল করার জন্য স্টেট
  const [selectedJob, setSelectedJob] = useState(null); 
  const [applicantData, setApplicantData] = useState({
    name: '',
    email: '',
    phone: '',
    resume: null
  });

  const toggleBookmark = (id) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // ফর্ম ফিল্ড পরিবর্তনের হ্যান্ডলার
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setApplicantData({ ...applicantData, [name]: value });
  };

  // ফর্ম সাবমিট হ্যান্ডলার
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert(`আপনার আবেদনটি সফলভাবে ${selectedJob.company}-তে জমা হয়েছে!`);
    setSelectedJob(null); // মডাল বন্ধ করা
    setApplicantData({ name: '', email: '', phone: '', resume: null }); // ফর্ম রিসেট
  };

  const jobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechFlow Inc.',
      location: 'San Francisco, CA',
      salary: '$140K - $180K',
      type: 'Full-time',
      posted: '2 hours ago',
      logoBg: 'bg-blue-600',
      tags: ['React', 'TypeScript', 'Node.js']
    },
    {
      id: 2,
      title: 'Lead UX Designer',
      company: 'DesignCraft Studio',
      location: 'Remote',
      salary: '$120K - $160K',
      type: 'Remote',
      posted: '5 hours ago',
      logoBg: 'bg-purple-600',
      tags: ['Figma', 'User Research', 'Design Systems']
    },
    {
      id: 3,
      title: 'Backend Node.js Engineer',
      company: 'CloudScale Systems',
      location: 'New York, NY',
      salary: '$130K - $170K',
      type: 'Full-time',
      posted: '1 day ago',
      logoBg: 'bg-emerald-600',
      tags: ['Node.js', 'Express', 'MongoDB']
    },
    {
      id: 4,
      title: 'Product Marketing Manager',
      company: 'GrowthHub',
      location: 'Austin, TX',
      salary: '$110K - $140K',
      type: 'Hybrid',
      posted: '2 days ago',
      logoBg: 'bg-amber-600',
      tags: ['SEO', 'Content Strategy', 'Analytics']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        type: 'spring',
        damping: 25,
        stiffness: 100,
        mass: 5,
      },
    },
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-16 relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="text-center mb-12"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
          Featured Jobs
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">Latest Opportunities</h2>
        <p className="text-gray-600 mt-2 max-w-xl mx-auto text-sm sm:text-base">
          Hand-picked positions from top companies looking for exceptional talent.
        </p>
      </motion.div>

      {/* Jobs Grid Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="group bg-white border border-gray-200 hover:border-indigo-300 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 relative flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className={`w-12 h-12 rounded-xl ${job.logoBg} text-white flex items-center justify-center font-bold text-lg shadow-md flex-shrink-0`}>
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mt-1">
                      <span className="flex items-center gap-1 font-medium text-gray-700">
                        <Building2 className="w-3.5 h-3.5 text-gray-400" />
                        {job.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-gray-400" />
                        {job.location}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => toggleBookmark(job.id)}
                  className={`p-2 rounded-xl transition-colors ${
                    bookmarked[job.id]
                      ? 'bg-indigo-50 text-indigo-600'
                      : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
                  }`}
                  title="Save Job"
                >
                  <Bookmark className={`w-5 h-5 ${bookmarked[job.id] ? 'fill-indigo-600' : ''}`} />
                </button>
              </div>

              <div className="flex items-center gap-2 mt-4">
                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/60 text-xs px-2.5 py-1 rounded-md font-semibold">
                  <Briefcase className="w-3 h-3" />
                  {job.type}
                </span>
                <span className="inline-flex items-center gap-1 bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-md">
                  <Clock className="w-3 h-3 text-gray-400" />
                  {job.posted}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="bg-gray-50 border border-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-lg font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
              <div>
                <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider block">Salary Range</span>
                <span className="text-base font-bold text-gray-900">{job.salary}</span>
              </div>
              
              {/* ২. Apply Now বাটনে ক্লিক করলে স্টেট আপডেট হবে */}
              <button 
                onClick={() => setSelectedJob(job)}
                className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition duration-200 shadow-sm hover:shadow-md cursor-pointer"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Jobs Button */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
        className="text-center mt-12"
      >
        <button className="inline-flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer">
          View All Jobs
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>

      {/* ৩. এনিমেশনসহ Application Form Popup (Modal) */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* ব্যাকড্রপ (কালো আবছায়া) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedJob(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* মডাল বক্স */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10"
            >
              {/* মোডাল হেডার */}
              <div className="p-6 bg-indigo-600 text-white flex justify-between items-start">
                <div>
                  <span className="text-xs uppercase font-semibold text-indigo-200 tracking-wider">Applying For</span>
                  <h3 className="text-xl font-bold">{selectedJob.title}</h3>
                  <p className="text-xs text-indigo-100 mt-1">{selectedJob.company} • {selectedJob.location}</p>
                </div>
                <button 
                  onClick={() => setSelectedJob(null)}
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* ফর্ম body */}
              <form onSubmit={handleFormSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Full Name
                  </label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={applicantData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name" 
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={applicantData.email}
                    onChange={handleInputChange}
                    placeholder="yourname@example.com" 
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input 
                    type="tel" 
                    name="phone"
                    required
                    value={applicantData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000" 
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition"
                  />
                </div>

                <div>
  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
    Upload Resume (PDF/DOC)
  </label>
  
  {/* div এর বদলে label এবং htmlFor ব্যবহার করা হয়েছে */}
  <label 
    htmlFor="resume-upload"
    className="border-2 border-dashed border-gray-300 hover:border-indigo-500 rounded-xl p-4 text-center cursor-pointer transition bg-gray-50 hover:bg-indigo-50/30 block"
  >
    <Upload className="w-6 h-6 text-indigo-500 mx-auto mb-1" />
    
    <span className="text-xs text-gray-700 font-medium block">
      {/* ফাইল সিলেক্ট হলে ফাইলের নাম দেখাবে */}
      {applicantData.resume ? applicantData.resume.name : "Click to upload or drag & drop"}
    </span>
    
    <span className="text-[10px] text-gray-400 block mt-0.5">
      {applicantData.resume ? "File selected successfully!" : "PDF, DOC up to 5MB"}
    </span>

    <input 
      type="file" 
      id="resume-upload"
      accept=".pdf,.doc,.docx" 
      className="hidden" 
      onChange={(e) => {
        if (e.target.files[0]) {
          setApplicantData({ ...applicantData, resume: e.target.files[0] });
        }
      }}
    />
  </label>
</div>

                {/* বাটনসমূহ */}
                <div className="flex gap-3 pt-4 border-t border-gray-100 mt-6">
                  <button 
                    type="button" 
                    onClick={() => setSelectedJob(null)}
                    className="w-1/3 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="w-2/3 py-2.5 text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    Submit Application
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}