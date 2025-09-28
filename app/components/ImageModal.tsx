"use client";

import Image from "next/image";
import { useEffect } from "react";

interface ImageModalProps {
  image: {
    id: number;
    src: string;
    alt: string;
    orientation?: string;
  };
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const ImageModal = ({ image, onClose, onNext, onPrev }: ImageModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [onClose, onNext, onPrev]);

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4">
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-60 text-white hover:text-gray-300 transition-colors duration-200 bg-black/50 rounded-full p-2"
        title="Close (Esc)"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Previous Button */}
      <button
        onClick={onPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-60 text-white hover:text-gray-300 transition-colors duration-200 bg-black/50 rounded-full p-3"
        title="Previous (←)"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-60 text-white hover:text-gray-300 transition-colors duration-200 bg-black/50 rounded-full p-3"
        title="Next (→)"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Main Image Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <div className={`relative ${
          image.orientation === "portrait" 
            ? "max-w-[70vh] max-h-[90vh]" 
            : "max-w-[90vw] max-h-[80vh]"
        }`}>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.orientation === "portrait" ? 600 : 1200}
            height={image.orientation === "portrait" ? 800 : 600}
            className="max-w-full max-h-full object-contain"
            priority
          />
        </div>
        
        {/* Image Info */}
        <div className="absolute bottom-4 left-4 right-4 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-lg">
          <p className="text-white text-sm font-medium mb-1">{image.alt}</p>
          <div className="flex items-center justify-between">
            <p className="text-gray-300 text-xs">
              Photo {image.id} of 14 • {image.orientation || "landscape"} orientation
            </p>
            <p className="text-gray-300 text-xs">
              Use arrow keys or buttons to navigate
            </p>
          </div>
        </div>
      </div>

      {/* Click outside to close */}
      <div
        className="absolute inset-0 -z-10"
        onClick={onClose}
      ></div>
    </div>
  );
};

export default ImageModal;