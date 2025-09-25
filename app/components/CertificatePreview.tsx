import React from "react";

type CertificatePreviewProps = {
  name: string;
  gender: string;
  profession: string;
  email: string;
  onDownload?: () => void;
};

const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  name,
  gender,
  profession,
  email,
  onDownload,
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* Certificate Header */}
      <div className="text-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#002147] mb-2">
          Certificate Preview
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          Your certificate for World Tourism Day participation
        </p>
      </div>

      {/* Certificate Container - Responsive Fix */}
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        {/* Responsive wrapper with horizontal scroll */}
        <div className="w-full overflow-x-auto">
          <div
            id="certificate-preview"
            className="relative mx-auto min-w-[900px]"
            style={{
              width: "900px",
              height: "650px",
              backgroundImage: "url('/images/certificate-bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-none",
            }}
          >
            {/* Name Overlay */}
            <div
              style={{
                position: "absolute",
                top: "320px",
                left: "0",
                width: "100%",
                textAlign: "center",
                fontSize: "2.5rem",
                fontWeight: "bold",
                color: "#0057b7",
                letterSpacing: "2px",
                textShadow: "1px 1px 2px #fff",
              }}
            >
              {name}
            </div>

            {/* Profession Overlay */}
            {profession && (
              <div
                style={{
                  position: "absolute",
                  top: "380px",
                  left: "0",
                  width: "100%",
                  textAlign: "center",
                  fontSize: "1.5rem",
                  color: "#374151",
                  fontWeight: "500",
                }}
              >
                {profession}
              </div>
            )}
          </div>
        </div>

        {/* Mobile scroll hint */}
        <div className="block sm:hidden bg-blue-50 border-t border-blue-200 px-4 py-2 text-center">
          <p className="text-xs text-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Scroll horizontally to view full certificate
          </p>
        </div>

        {/* Certificate Info */}
        <div className="p-6 bg-gray-50 border-t">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-700">Participant:</span>
              <span className="ml-2 text-gray-600">{name}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Category:</span>
              <span className="ml-2 text-gray-600">{profession}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Email:</span>
              <span className="ml-2 text-gray-600">{email}</span>
            </div>
            <div>
              <span className="font-medium text-gray-700">Date:</span>
              <span className="ml-2 text-gray-600">{new Date().toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Download Button */}
      <div className="flex justify-center mt-6">
        <button
          className="bg-gradient-to-r from-[#0057b7] to-[#003580] hover:from-[#003580] hover:to-[#002147] text-white font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
          onClick={onDownload}
        >
          <svg className="w-5 h-5 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Download Certificate PDF
        </button>
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm text-blue-700">
            <p className="font-medium mb-1">Certificate Instructions:</p>
            <ul className="list-disc list-inside space-y-1 text-blue-600">
              <li>Click "Download Certificate PDF" to save as PDF file</li>
              <li>Certificate is valid for World Tourism Day participation</li>
              <li>Share responsibly on social media to promote sustainable tourism</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificatePreview;