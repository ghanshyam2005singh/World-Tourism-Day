import React from "react";

type OathModalProps = {
  open: boolean;
  onAccept: () => void;
  onClose: () => void;
};

const OATH_TEXT = `
I solemnly pledge to promote responsible and sustainable tourism, 
respect local cultures and environments, and contribute positively 
to the communities I visit. I will uphold the values of global 
citizenship and encourage others to travel with care and respect.
`;

const OathModal: React.FC<OathModalProps> = ({ open, onAccept, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20">
      <div className="bg-white rounded-lg shadow-lg max-w-lg w-full p-8 relative">
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-4 text-[#0057b7] text-center">
          Oath for World Tourism Day
        </h2>
        <p className="mb-6 whitespace-pre-line text-gray-700 text-center">
          {OATH_TEXT}
        </p>
        <div className="flex justify-center gap-4">
          <button
            className="bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-6 py-2 rounded"
            onClick={onAccept}
          >
            I Accept
          </button>
          <button
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-6 py-2 rounded"
            onClick={onClose}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default OathModal;