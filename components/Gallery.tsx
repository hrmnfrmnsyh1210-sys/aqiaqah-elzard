import React, { useEffect, useRef, useState } from "react";
import { Expand, X } from "./Icons";

interface GalleryItem {
  src: string;
  greeting: string;
}

const Gallery: React.FC = () => {
  const photos: GalleryItem[] = [
    { src: "/gallery-1.jpg", greeting: "Hai Aunty!" },
    { src: "/gallery-2.jpg", greeting: "Hai Uncle!" },
    { src: "/gallery-3.jpg", greeting: "Hai Abah!" },
    { src: "/gallery-4.jpg", greeting: "Hai Oma!" },
  ];

  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-14 sm:py-20 px-4 sm:px-6 bg-[#FBF9F7] fade-in"
    >
      <div className="text-center">
        <h2 className="font-great-vibes text-4xl sm:text-5xl md:text-6xl text-[#3A5A40] mb-4">
          Momen Bahagia
        </h2>
        <p className="max-w-md mx-auto mb-10 sm:mb-12 text-sm sm:text-base text-slate-600">
          Potret kebahagiaan kami bersama sang buah hati.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 max-w-3xl mx-auto">
        {photos.map((photo, index) => (
          <div
            key={index}
            className="group overflow-hidden rounded-xl shadow-md aspect-square relative cursor-pointer bg-stone-200"
            onClick={() => setSelectedPhoto(photo)}
          >
            <img
              src={photo.src}
              alt={`${photo.greeting} - Momen bahagia ${index + 1}`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A5A40]/70 via-transparent to-transparent pointer-events-none"></div>

            {/* Cute animated greeting badge */}
            <div
              className={`absolute bottom-2 left-2 right-2 flex justify-center pointer-events-none transition-opacity duration-500 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <div
                className={isVisible ? "animate-pop-in" : ""}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <span
                  className="inline-flex items-center gap-1 bg-white/90 backdrop-blur-sm text-[#3A5A40] font-semibold text-xs sm:text-sm px-3 py-1 rounded-full shadow-md animate-float-subtle"
                  style={{ animationDelay: `${index * 0.4}s` }}
                >
                  {photo.greeting}
                </span>
              </div>
            </div>

            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
              <Expand className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        ))}
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute top-5 right-5 text-white/80 hover:text-white"
            onClick={() => setSelectedPhoto(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.greeting}
            className="max-w-full max-h-[80vh] rounded-lg shadow-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="mt-4 bg-white/90 text-[#3A5A40] font-semibold px-5 py-1.5 rounded-full shadow-md text-sm sm:text-base animate-pop-in">
            {selectedPhoto.greeting}
          </p>
        </div>
      )}
    </section>
  );
};

export default Gallery;
