import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Briefcase, Bookmark, ArrowRight, Building2, Clock } from 'lucide-react';

export default function FeaturedJobs() {
  const [bookmarked, setBookmarked] = useState({});

  const toggleBookmark = (id) => {
    setBookmarked((prev) => ({ ...prev, [id]: !prev[id] }));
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

  // ১. প্যারেন্ট কন্টেইনার ভ্যারিয়েন্ট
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

  // ২. প্রিমিয়াম স্লিক স্লাইড ইজিং (Spring Physics + Smooth Cubic-Bezier)
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.97 // হালকা স্কেলিং ইফেক্ট
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        type: 'spring',
        damping: 25,   // নরম ও স্মুথ ল্যান্ডিংয়ের জন্য
        stiffness: 100, // অ্যানিমেশনের গতি নিয়ন্ত্রণ
        mass: 5,
      },
    },
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-16">
      {/* Header Animation - আল্ট্রা স্মুথ কাস্টম ইজিং */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ 
          duration: 0.8, 
          ease: [0.21, 0.47, 0.32, 0.98] // Apple-style smooth ease
        }}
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
        viewport={{ once: true, amount: 0.2 }} // সেকশনের ২০% স্ক্রিনে আসলেই অ্যানিমেশন শুরু হবে
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {jobs.map((job) => (
          <motion.div
            key={job.id}
            variants={cardVariants}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }} // মাউস ওভার করলে স্মুথ লিফটিং
            className="group bg-white border border-gray-200 hover:border-indigo-300 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 relative flex flex-col justify-between"
          >
            <div>
              {/* Top Row */}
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

              {/* Badges */}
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

              {/* Tags */}
              <div className="mt-4 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span key={tag} className="bg-gray-50 border border-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded-lg font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row */}
            <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
              <div>
                <span className="text-[11px] text-gray-400 font-medium uppercase tracking-wider block">Salary Range</span>
                <span className="text-base font-bold text-gray-900">{job.salary}</span>
              </div>
              <button className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition duration-200 shadow-sm hover:shadow-md">
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* View All Jobs Button - স্মুথ এন্ট্রি + কাস্টম স্কেল */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ 
          duration: 0.6, 
          delay: 0.3,
          ease: [0.21, 0.47, 0.32, 0.98] 
        }}
        className="text-center mt-12"
      >
        <button className="inline-flex items-center gap-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-full shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
          View All Jobs
          <ArrowRight className="w-4 h-4" />
        </button>
      </motion.div>
    </section>
  );
}