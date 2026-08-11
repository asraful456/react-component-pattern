import React, { useState, useEffect } from 'react';

// কাউন্টার এনিমেশন কম্পোনেন্ট
function AnimatedCounter({ target, suffix = '', decimals = 0, isComma = false, duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // ইজিং ফাংশন (Ease-out effect)
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);
      
      setCount(easeOutProgress * target);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  // ফরম্যাটিং (Decimal এবং Comma হ্যান্ডেল করার জন্য)
  const formattedCount = decimals > 0 
    ? count.toFixed(decimals) 
    : isComma 
      ? Math.floor(count).toLocaleString() 
      : Math.floor(count);

  return (
    <span>
      {formattedCount}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      target: 2500,
      suffix: '+',
      isComma: true,
      label: 'Active Jobs',
    },
    {
      id: 2,
      target: 500,
      suffix: '+',
      label: 'Companies',
    },
    {
      id: 3,
      target: 50,
      suffix: 'K+',
      label: 'Successful Hires',
    },
    {
      id: 4,
      target: 4.8,
      decimals: 1,
      suffix: '',
      label: 'User Rating',
    },
  ];

  return (
    <section className="bg-white py-12 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center justify-center pt-4 md:pt-0">
              <span className="text-4xl sm:text-5xl font-extrabold text-indigo-600 tracking-tight">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  isComma={stat.isComma}
                />
              </span>
              <span className="mt-2 text-sm sm:text-base font-medium text-gray-600">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}