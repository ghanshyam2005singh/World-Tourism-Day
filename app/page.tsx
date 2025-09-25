"use client";

import Image from "next/image";
import { useState } from "react";
import OathModal from "./components/OathModal";
import ProfessorCard from "./components/ProfessorCard";
import Link from "next/link";

export default function HomePage() {
  const [oathOpen, setOathOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f5f6fa] to-[#e3e9f6] flex flex-col">
      {/* Event Heading & Description */}
      <section className="container mx-auto px-4 py-8 flex flex-col items-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center text-[#002147]">
          International World Tourism Day Celebration
        </h1>
        <p className="text-lg text-center max-w-2xl mb-4 text-[#222]">
          Join us in celebrating World Tourism Day with Lucknow University.<br />
          Take the oath and receive your official certificate!
        </p>
      </section>

      {/* Event Photos */}
      <section className="container mx-auto px-4 py-4 flex flex-col md:flex-row gap-6 justify-center items-center">
        <div className="w-full md:w-1/2 max-w-md aspect-[16/10] relative rounded shadow overflow-hidden">
          <Image
            src="/images/event1.png"
            alt="Event 1"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="w-full md:w-1/2 max-w-md aspect-[16/10] relative rounded shadow overflow-hidden">
          <Image
            src="/images/event2.png"
            alt="Event 2"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
      </section>

      {/* Event Highlights */}
      <section className="container mx-auto px-4 py-6">
        <h2 className="text-xl font-semibold mb-2 text-[#0057b7] text-center">Event Highlights</h2>
        <ul className="list-disc list-inside text-gray-700 max-w-2xl mx-auto text-center md:text-left">
          <li>Inspiring talks by tourism experts and faculty</li>
          <li>Interactive sessions on sustainable tourism</li>
          <li>Student and faculty participation from across the university</li>
          <li>Official certificate for all oath-takers</li>
        </ul>
      </section>

      {/* Oath Button */}
      <section className="flex justify-center py-4">
        <button
          className="bg-[#0057b7] hover:bg-[#003580] text-white font-semibold px-8 py-3 rounded shadow transition text-lg"
          onClick={() => setOathOpen(true)}
        >
          Take the Oath & Get Certificate
        </button>
      </section>

      {/* Oath Modal */}
      <OathModal
        open={oathOpen}
        onAccept={() => {
          setOathOpen(false);
          window.location.href = "/certificate";
        }}
        onClose={() => setOathOpen(false)}
      />

      {/* Professor Details */}
      <section className="container mx-auto px-4 py-6">
        <ProfessorCard
          name="DR. ANUPAMA SRIVASTAVA"
          department="Institute of Tourism Studies, Lucknow University"
          photoUrl="/images/professor.jpeg"
          twitter="https://twitter.com/prof_anupama"
          linkedin="https://linkedin.com/in/prof-anupama"
          email="srivastava_anupama@lkouniv.ac.in"
        />
      </section>

      {/* College Details */}
      <section className="container mx-auto px-4 py-6 text-center">
        <h3 className="text-lg font-semibold mb-2 text-[#002147]">Lucknow University</h3>
        <p className="text-gray-700 mb-2">
          One of India’s premier universities, fostering excellence in education and research.
        </p>
        <a
          href="https://www.lkouniv.ac.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#0057b7] underline font-medium"
        >
          Visit Lucknow University Website
        </a>
      </section>
    </main>
  );
}