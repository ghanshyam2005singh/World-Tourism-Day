import React from "react";
import Image from "next/image";

type OathModalProps = {
  open: boolean;
  onAccept: () => void;
  onClose: () => void;
};

const OathModal: React.FC<OathModalProps> = ({ open, onAccept, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20 p-2 sm:p-4">
      <div className="bg-white rounded-lg shadow-2xl border border-gray-200 max-w-4xl w-full max-h-[95vh] relative overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#002147] to-[#0057b7] px-4 sm:px-6 py-3 sm:py-4 relative flex-shrink-0">
          <button
            className="absolute top-2 right-2 sm:top-3 sm:right-3 text-white/80 hover:text-white text-2xl font-light transition-colors duration-200"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
          <h2 className="text-base sm:text-lg md:text-xl font-semibold text-white text-center pr-8">
            World Tourism Day Oath
          </h2>
          <p className="text-white/90 text-xs sm:text-sm text-center mt-1">
            Commitment to Responsible Tourism
          </p>
        </div>

        {/* Modal Content - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 lg:p-8">
            {/* Oath Icon */}
            <div className="flex justify-center mb-4 sm:mb-6">
              <div className="bg-gradient-to-r from-[#0057b7] to-[#003580] rounded-full p-2 sm:p-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
            </div>

            {/* Oath Image - Clean White Background */}
            <div className="bg-white rounded-lg p-2 sm:p-3 mb-4 sm:mb-6">
              <div className="flex justify-center items-center">
                <div 
                  className="
                    relative 
                    w-full 
                    max-w-[280px] 
                    aspect-[210/297]
                    sm:max-w-[400px] 
                    md:max-w-[500px] 
                    lg:max-w-[600px]
                    xl:max-w-[700px]
                  "
                >
                  <Image
                    src="/images/oath-design.png"
                    alt="World Tourism Day Oath - Commitment to Responsible Tourism"
                    fill
                    className="object-contain rounded-lg"
                    sizes="(max-width: 640px) 280px, (max-width: 768px) 400px, (max-width: 1024px) 500px, (max-width: 1280px) 600px, 700px"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 mb-4 sm:mb-6">
              <button
                className="bg-gradient-to-r from-[#0057b7] to-[#003580] hover:from-[#003580] hover:to-[#002147] text-white font-semibold px-6 py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                onClick={onAccept}
              >
                I Accept the Oath
              </button>
              <button
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-800 font-medium px-6 py-3 rounded-lg border border-gray-300 transition-all duration-300 text-sm sm:text-base"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>

            {/* Footer Note */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center">
                By accepting this oath, you commit to being a responsible tourist and global citizen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OathModal;