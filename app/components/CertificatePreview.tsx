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
    <div className="w-full max-w-3xl mx-auto">
      <div
        id="certificate-preview"
        className="relative"
        style={{
          width: "900px", // set to your certificate image width
          height: "650px", // set to your certificate image height
          backgroundImage: "url('/images/certificate-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay the name at the correct position */}
        <div
          style={{
            position: "absolute",
            top: "320px", // adjust this value to match your template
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
        {/* Example: Overlay profession if needed */}
        {/* <div
          style={{
            position: "absolute",
            top: "380px",
            left: "0",
            width: "100%",
            textAlign: "center",
            fontSize: "1.5rem",
            color: "#222",
          }}
        >
          {profession}
        </div> */}
      </div>
      <button
        className="mt-6 bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-6 py-2 rounded"
        onClick={onDownload}
      >
        Download PDF
      </button>
    </div>
  );
};

export default CertificatePreview;