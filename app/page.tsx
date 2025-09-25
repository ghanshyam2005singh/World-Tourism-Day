"use client";

import Image from "next/image";
import { useState } from "react";
import OathModal from "./components/OathModal";
import ProfessorCard from "./components/ProfessorCard";
import Link from "next/link";

export default function HomePage() {
  const [oathOpen, setOathOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#002147] via-[#003366] to-[#0057b7] text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              International World Tourism Day Celebration
            </h1>
            <div className="w-24 h-1 bg-white/80 mx-auto mb-6"></div>
            <p className="text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed opacity-90">
              Join us in celebrating World Tourism Day with Lucknow University.
              <br className="hidden sm:block" />
              Take the oath and receive your official certificate of participation!
            </p>
            <div className="mt-8">
              <button
                className="bg-white text-[#0057b7] hover:bg-gray-50 font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg shadow-lg transition-all duration-300 text-sm sm:text-base transform hover:scale-105"
                onClick={() => setOathOpen(true)}
              >
                Take the Oath & Get Certificate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Event Photos Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002147] mb-4">Event Gallery</h2>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
            <div className="group relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/event1.png"
                alt="World Tourism Day Event - Session 1"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            <div className="group relative aspect-[16/10] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
              <Image
                src="/images/event2.png"
                alt="World Tourism Day Event - Session 2"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Event Highlights Section */}
      <section className="py-12 lg:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002147] mb-4">Event Highlights</h2>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">Inspiring talks by tourism experts and faculty members</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">Interactive sessions on sustainable tourism practices</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">Student and faculty participation from across the university</p>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">Official certificate for all oath-taking participants</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professor Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002147] mb-4">Event Coordinator</h2>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto"></div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <ProfessorCard
              name="DR. ANUPAMA SRIVASTAVA"
              department="Institute of Tourism Studies, Lucknow University"
              photoUrl="/images/professor.jpeg"
              twitter="https://twitter.com/prof_anupama"
              linkedin="https://linkedin.com/in/prof-anupama"
              email="srivastava_anupama@lkouniv.ac.in"
            />
          </div>
        </div>
      </section>

      {/* University Section */}
      <section className="py-12 lg:py-16 bg-gradient-to-r from-[#f8fafc] to-[#e2e8f0]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-[#002147]">University of Lucknow</h3>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto mb-6"></div>
            <p className="text-gray-700 mb-6 leading-relaxed text-sm sm:text-base">
              Established in 1867, the University of Lucknow is one of India's oldest and most prestigious institutions, 
              committed to fostering excellence in education, research, and community engagement across diverse disciplines.
            </p>
          </div>
        </div>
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
    </main>
  );
}