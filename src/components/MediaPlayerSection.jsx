import React, { useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

export default function MediaPlayerSection() {

  const [playingId, setPlayingId] = useState(null);

  const mediaList = [
    {
      id: 1,
      title: "React JS Crash Course",
      description: "Learn the core concepts of React JS step by step.",
      type: "youtube",
      // YouTube Embed Link (?autoplay=1 দিলে ক্লিকে সাথে সাথে প্লে হবে)
      url: "https://www.youtube.com/embed/s2skans2dPc?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "Tailwind CSS Full Tutorial",
      description: "Master responsive Web Design using Tailwind CSS.",
      type: "youtube",
      url: "https://www.youtube.com/embed/dFgzHOX84xQ?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Google Drive Presentation",
      description: "Watch the project showcase hosted on Google Drive.",
      type: "drive",
      // Google Drive Embed Link
      url: "https://drive.google.com/file/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs/preview",
      thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop"
    },
    {
      id: 4,
      title: "UI/UX Design Essentials",
      description: "Principles of modern UI and UX design for web apps.",
      type: "youtube",
      url: "https://www.youtube.com/embed/c9Wg6Cb_YlU?autoplay=1",
      thumbnail: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=600&auto=format&fit=crop"
    },
     {
      id: 4,
      title: "Spider  Man",
      description: "Principles of modern UI and UX design for web apps.",
      type: "youtube",
      url: "https://www.youtube.com/watch?v=KUi5RKueKmk",
      thumbnail: "https://youtu.be/dQFma84kezc?si=H-YSwhN78d-SV6Im"
    }
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-full border border-indigo-100">
          MEDIA GALLERY
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">Watch & Learn</h2>
        <p className="text-gray-500 mt-2 max-w-xl mx-auto text-sm sm:text-base">
          Click on any video card to play directly inside the card.
        </p>
      </div>

      {/* 4 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mediaList.map((item) => {
          const isPlaying = playingId === item.id;

          return (
            <div
              key={item.id}
              className="bg-white border border-gray-200/80 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              {/* Media Container (Video OR Thumbnail) */}
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                {isPlaying ? (
                  <iframe
                    className="w-full h-full border-0"
                    src={item.url}
                    title={item.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  // থাম্বনেইল এবং প্লে বাটন
                  <div
                    onClick={() => setPlayingId(item.id)}
                    className="relative w-full h-full cursor-pointer group"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Badge */}
                    <span className="absolute top-3 right-3 text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-xs">
                      {item.type}
                    </span>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 text-base line-clamp-1 mb-1">
                    {item.title}
                  </h4>
                  <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* ভিডিও বন্ধ করার অপশন (যখন ভিডিও চলবে) */}
                {isPlaying && (
                  <button
                    onClick={() => setPlayingId(null)}
                    className="mt-4 text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 self-start cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Close Video
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}