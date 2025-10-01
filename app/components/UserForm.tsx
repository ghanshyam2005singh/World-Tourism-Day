import React, { useState, useEffect } from "react";
// import CertificateCount from "./CertificateCount";

type UserFormProps = {
  onSubmit: (data: {
    name: string;
    gender: string;
    profession: string;
    email: string;
    [key: string]: string;
  }) => void;
};

const professions = [
  "Student",
  "Alumni",
  "Professional",
  "Educator",
  "Community Member",
  "Partner",
  "Other",
];

const CERTIFICATE_KEY = "wtd_certificate_generated";

const UserForm: React.FC<UserFormProps> = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    profession: "",
    email: "",
  });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [alreadyGenerated, setAlreadyGenerated] = useState(false);

  // Check if certificate was already generated on component mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const certificateGenerated = localStorage.getItem(CERTIFICATE_KEY);
      if (certificateGenerated) {
        setAlreadyGenerated(true);
      }
    }
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    // Check if certificate already generated
    if (alreadyGenerated) {
      setError("You have already generated your certificate from this browser.");
      return;
    }

    if (!form.name || !form.gender || !form.profession || !form.email) {
      setError("All fields are required.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Allow only common email providers
    const allowedDomains = [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
      "rediffmail.com",
      "icloud.com",
      "protonmail.com",
      "lkouniv.ac.in"
    ];
    const emailDomain = form.email.split("@")[1]?.toLowerCase();
    if (!allowedDomains.includes(emailDomain)) {
      setError("Please use a common email provider (e.g., Gmail, Yahoo, Hotmail, Outlook, etc.).");
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(form);
      // Mark certificate as generated in localStorage
      localStorage.setItem(CERTIFICATE_KEY, JSON.stringify({
        generated: true,
        timestamp: Date.now(),
        email: form.email
      }));
      setAlreadyGenerated(true);
    } catch (error) {
      setError("An error occurred. Please try again.");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
       {/* Certificate Count Display */}
     <div className="mb-4 text-center">
        <div className="bg-gradient-to-r from-[#0057b7] to-[#002147] rounded-lg p-4 shadow-lg">
          {/* <h3 className="text-white font-semibold mb-2">📊 Live Statistics</h3> */}
          {/* <CertificateCount /> */}
          {/* <p className="text-white/80 text-xs mt-2">Total certificates generated</p> */}
        </div>
      </div> 
      
      <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
        {/* Form Header */}
        <div className="bg-gradient-to-r from-[#002147] to-[#0057b7] px-6 py-4">
          <h2 className="text-lg sm:text-xl font-semibold text-white text-center">
            Certificate Registration Form
          </h2>
          <p className="text-white/90 text-sm text-center mt-1">
            Please fill in your details to generate your certificate
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Certificate Already Generated Warning */}
          {alreadyGenerated && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <div>
                  <p className="text-yellow-800 font-medium text-sm">
                    Certificate Already Generated
                  </p>
                  <p className="text-yellow-700 text-xs mt-1">
                    You have already generated your certificate from this browser. Clear your browser data to generate a new certificate.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Name Field */}
          <div className="space-y-2">
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              maxLength={17}
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name as per official records"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0057b7] focus:border-[#0057b7] transition-colors duration-200 text-sm sm:text-base"
              disabled={isSubmitting || alreadyGenerated}
            />
            <p className="text-xs text-gray-500">
              Maximum 18 characters allowed
            </p>
          </div>

          {/* Gender Field */}
          <div className="space-y-2">
            <label htmlFor="gender" className="block text-sm font-medium text-gray-700">
              Gender <span className="text-red-500">*</span>
            </label>
            <select
              id="gender"
              name="gender"
              required
              value={form.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0057b7] focus:border-[#0057b7] transition-colors duration-200 text-sm sm:text-base bg-white"
              disabled={isSubmitting || alreadyGenerated}
            >
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Profession Field */}
          <div className="space-y-2">
            <label htmlFor="profession" className="block text-sm font-medium text-gray-700">
              Profession/Category <span className="text-red-500">*</span>
            </label>
            <select
              id="profession"
              name="profession"
              required
              value={form.profession}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0057b7] focus:border-[#0057b7] transition-colors duration-200 text-sm sm:text-base bg-white"
              disabled={isSubmitting || alreadyGenerated}
            >
              <option value="">Select Profession</option>
              {professions.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0057b7] focus:border-[#0057b7] transition-colors duration-200 text-sm sm:text-base"
              disabled={isSubmitting || alreadyGenerated}
            />
            <p className="text-xs text-gray-500">
              Use Gmail, Yahoo, Hotmail, Outlook, or other common email providers
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <div className="flex items-center">
                <svg className="w-4 h-4 text-red-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 15.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <span className="text-red-700 text-sm font-medium">{error}</span>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting || alreadyGenerated}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 transform text-sm sm:text-base ${
              isSubmitting || alreadyGenerated
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-[#0057b7] to-[#003580] hover:from-[#003580] hover:to-[#002147] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </div>
            ) : alreadyGenerated ? (
              "Certificate Already Generated"
            ) : (
              "Generate Certificate"
            )}
          </button>

          {/* Privacy Notice */}
          <div className="text-xs text-gray-500 text-center border-t pt-4">
            <p>
              By submitting this form, you agree to participate in the World Tourism Day event.
              Your information will be used solely for certificate generation and event records.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;