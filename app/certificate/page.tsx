"use client";

import { useState } from "react";
import CertificatePreview from "../components/CertificatePreview";
import { exportCertificateAsPDF } from "../../utils/certificate";

export default function CertificatePage() {
  const [form, setForm] = useState({
    name: "",
    gender: "",
    profession: "",
    email: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleDownload() {
    exportCertificateAsPDF("certificate-preview", "certificate.pdf");
  }

  return (
    <main className="flex-1 w-full flex flex-col items-center py-8 bg-[#f5f6fa]">
      <h1 className="text-2xl font-bold mb-4">Generate Your Certificate</h1>
      <div className="w-full flex flex-col items-center flex-1">
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded shadow p-6 w-full max-w-md flex flex-col gap-4"
          >
            <label>
              Name
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full border rounded px-2 py-1"
              />
            </label>
            <label>
              Gender
              <select
                name="gender"
                required
                value={form.gender}
                onChange={handleChange}
                className="mt-1 w-full border rounded px-2 py-1"
              >
                <option value="">Select</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label>
              Profession
              <select
                name="profession"
                required
                value={form.profession}
                onChange={handleChange}
                className="mt-1 w-full border rounded px-2 py-1"
              >
                <option value="">Select</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="worker">Worker</option>
                <option value="other">Other</option>
              </select>
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full border rounded px-2 py-1"
              />
            </label>
            {/* Add more fields as needed */}
            <button
              type="submit"
              className="bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-4 py-2 rounded"
            >
              Submit & Generate Certificate
            </button>
          </form>
        ) : (
          <section className="bg-white rounded shadow p-6 w-full max-w-lg flex flex-col items-center">
            <CertificatePreview
              name={form.name}
              gender={form.gender}
              profession={form.profession}
              email={form.email}
              onDownload={handleDownload}
            />
          </section>
        )}
      </div>
      {/* Add bottom margin to ensure footer is visible */}
      <div className="h-8 md:h-16" />
    </main>
  );
}