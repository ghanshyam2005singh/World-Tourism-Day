"use client";

import { useState } from "react";
import CertificatePreview from "../components/CertificatePreview";
import UserForm from "../components/UserForm";
import { exportCertificateAsPDF } from "../../utils/certificate";
import { db } from "../../utils/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function CertificatePage() {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    profession: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleFormSubmit(formData: {
    name: string;
    gender: string;
    profession: string;
    email: string;
  }) {
    setIsLoading(true);
    setForm(formData);
    
    // Try to save to Firestore, but don't block certificate generation if it fails
    try {
      await addDoc(collection(db, "certificates"), {
        ...formData,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      // Optionally log error, but don't show to user
      console.error("Failed to save to Firebase:", error);
    }
    
    setIsLoading(false);
    setSubmitted(true);
  }

  function handleDownload() {
    exportCertificateAsPDF("certificate-preview", `${form.name}-World-Tourism-Day-Certificate.pdf`);
  }

  function handleReset() {
    setSubmitted(false);
    setForm({
      name: "",
      gender: "",
      profession: "",
      email: "",
    });
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]">
      {/* Page Header */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#002147] mb-4">
              Generate Your Certificate
            </h1>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto mb-4"></div>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Complete the form below to generate your official World Tourism Day participation certificate
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 lg:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {!submitted ? (
              <div className="flex justify-center">
                <UserForm onSubmit={handleFormSubmit} />
              </div>
            ) : (
              <div className="space-y-6">
                {/* Success Message */}
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <div className="flex items-center justify-center mb-2">
                    <svg className="w-6 h-6 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-green-800 font-semibold">Certificate Generated Successfully!</span>
                  </div>
                  <p className="text-green-700 text-sm">
                    Congratulations! Your World Tourism Day participation certificate is ready.
                  </p>
                </div>

                {/* Certificate Preview */}
                <CertificatePreview
                  name={form.name}
                  gender={form.gender}
                  profession={form.profession}
                  email={form.email}
                  onDownload={handleDownload}
                />

                {/* Additional Actions */}
                <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                  <button
                    onClick={handleReset}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-800 font-medium px-6 py-3 rounded-lg border border-gray-300 transition-all duration-300 text-sm sm:text-base"
                  >
                    Generate Another Certificate
                  </button>
                  <button
                    onClick={() => window.location.href = '/'}
                    className="bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 text-sm sm:text-base"
                  >
                    Back to Home
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-[#0057b7]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span className="text-gray-700">Generating your certificate...</span>
            </div>
          </div>
        </div>
      )}

      {/* Information Section */}
      {!submitted && (
        <section className="py-8 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-xl sm:text-2xl font-bold text-[#002147] mb-4">
                About Your Certificate
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4">
                  <div className="w-12 h-12 bg-[#0057b7] rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Official Document</h3>
                  <p className="text-sm text-gray-600">
                    Your certificate is an official document recognizing your participation
                  </p>
                </div>
                <div className="p-4">
                  <div className="w-12 h-12 bg-[#0057b7] rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">PDF Download</h3>
                  <p className="text-sm text-gray-600">
                    Download your certificate as a high-quality PDF file
                  </p>
                </div>
                <div className="p-4">
                  <div className="w-12 h-12 bg-[#0057b7] rounded-full flex items-center justify-center mx-auto mb-3">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">Shareable</h3>
                  <p className="text-sm text-gray-600">
                    Share your achievement on social media and professional networks
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}