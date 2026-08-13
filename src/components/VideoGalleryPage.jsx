import React, { useState } from 'react';

// SVG Icons
const PlayIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className="w-8 h-8 text-white ml-1 relative z-10"
  >
    <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
  </svg>
);

const CloseIcon = () => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none" 
    viewBox="0 0 24 24" 
    strokeWidth={1.5} 
    stroke="currentColor" 
    className="w-5 h-5 text-white"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

export default function VideoGalleryPage() {
  const [playingId, setPlayingId] = useState(null);

  const mediaList = [
    {
      id: 1,
      title: "e-Learning & Earning Video 1",
      url: "https://www.youtube.com/embed/s2skans2dPc?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "e-Learning & Earning Video 2",
      url: "https://www.youtube.com/embed/dFgzHOX84xQ?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "e-Learning & Earning Video 3",
      url: "https://www.youtube.com/embed/c9Wg6Cb_YlU?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "e-Learning & Earning Video 4",
      url: "https://www.youtube.com/embed/c9Wg6Cb_YlU?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 5,
      title: "e-Learning & Earning Video 5",
      url: "https://www.youtube.com/embed/c9Wg6Cb_YlU?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 6,
      title: "e-Learning & Earning Video 6",
      url: "https://www.youtube.com/embed/KUi5RKueKmk?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <section className="max-w-7xl mx-auto px-4">
        {/* Page Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            All Gallery Videos
          </h1>
          <p className="text-gray-500 mt-2">Explore all of our e-learning and informative videos in one place.</p>
        </div>

        {/* All Videos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mediaList.map((item) => {
            const isPlaying = playingId === item.id;

            return (
              <div
                key={item.id}
                className="relative bg-black rounded-2xl overflow-hidden border border-gray-200 shadow-sm group aspect-[16/9]"
              >
                {isPlaying ? (
                  <div className="relative w-full h-full">
                    <iframe
                      className="w-full h-full border-0"
                      src={item.url}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                    <button
                      onClick={() => setPlayingId(null)}
                      className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full shadow-lg z-10 transition-transform active:scale-95 cursor-pointer"
                      title="Close Video"
                    >
                      <CloseIcon />
                    </button>
                  </div>
                ) : (
                  <div
                    onClick={() => setPlayingId(item.id)}
                    className="relative w-full h-full cursor-pointer overflow-hidden"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="relative flex items-center justify-center">
                        <span 
                          className="absolute w-20 h-20 bg-red-600/60 rounded-full animate-ping"
                          style={{ animationDuration: '2.5s' }}
                        ></span>
                        <span 
                          className="absolute w-20 h-20 bg-red-500/40 rounded-full animate-pulse"
                          style={{ animationDuration: '3s' }}
                        ></span>
                        <div className="relative w-16 h-16 rounded-full bg-red-600 group-hover:bg-red-700 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-500">
                          <PlayIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}