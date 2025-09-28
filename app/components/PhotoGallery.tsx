"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import ImageModal from "./ImageModal";

const photoData = [
  { id: 1, src: "/images/event1.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 2, src: "/images/event2.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 3, src: "/images/event3.jpeg", alt: "World Tourism Day Event", orientation: "portrait" },
  { id: 4, src: "/images/event4.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 5, src: "/images/event5.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 6, src: "/images/event6.jpeg", alt: "World Tourism Day Event", orientation: "portrait" },
  { id: 7, src: "/images/event7.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 8, src: "/images/event8.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 9, src: "/images/event9.jpeg", alt: "World Tourism Day Event", orientation: "portrait" },
  { id: 10, src: "/images/event10.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 11, src: "/images/event11.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 12, src: "/images/event13.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
  { id: 13, src: "/images/event14.jpeg", alt: "World Tourism Day Event", orientation: "landscape" },
];

type Photo = { id: number; src: string; alt: string; orientation: string };

const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState<Photo | null>(null);

  // Function to get object positioning for portrait images in landscape containers
  const getObjectPosition = (orientation: string) => {
    // For portrait images, show the upper part (top) when cropped to landscape
    return orientation === "portrait" ? "object-top" : "object-center";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#002147] to-[#0057b7] text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-2">Event Photo Gallery</h1>
              <p className="text-blue-200">World Tourism Day Celebration 2025</p>
            </div>
            <Link 
              href="/"
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg transition-all duration-300 font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Fixed Grid Layout - All photos in landscape format */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photoData.map((photo) => (
              <div
                key={photo.id}
                className="group relative rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedImage(photo)}
              >
                {/* All photos use landscape aspect ratio */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className={`object-cover ${getObjectPosition(photo.orientation)} transition-transform duration-300 group-hover:scale-105`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center p-4">
                      <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mb-2 inline-block">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium">Click to view full size</p>
                    </div>
                  </div>

                  {/* Photo Number Badge */}
                  <div className="absolute top-3 left-3 bg-[#0057b7]/90 text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
                    {photo.id}
                  </div>

                  {/* Orientation Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-full z-10">
                    {photo.orientation === "portrait" ? "📱→🖼️" : "🖼️"}
                  </div>

                  {/* Portrait Indicator */}
                  {photo.orientation === "portrait" && (
                    <div className="absolute bottom-3 left-3 bg-amber-500/90 text-white text-xs px-2 py-1 rounded-full z-10">
                      Portrait
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Photo Count */}
          <div className="text-center mt-8">
            <div className="bg-white rounded-lg shadow-md px-6 py-4 inline-block">
              <p className="text-[#002147] font-semibold">
                📸 {photoData.length} Photos • World Tourism Day 2025
              </p>
              <p className="text-sm text-gray-600 mt-1">
                All photos displayed in landscape • Click to view original size
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          onNext={() => {
            const currentIndex = photoData.findIndex(p => p.id === selectedImage.id);
            const nextIndex = (currentIndex + 1) % photoData.length;
            setSelectedImage(photoData[nextIndex]);
          }}
          onPrev={() => {
            const currentIndex = photoData.findIndex(p => p.id === selectedImage.id);
            const prevIndex = currentIndex === 0 ? photoData.length - 1 : currentIndex - 1;
            setSelectedImage(photoData[prevIndex]);
          }}
        />
      )}
    </div>
  );
};

export default PhotoGallery;