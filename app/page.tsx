"use client";

import Image from "next/image";
import { useState } from "react";
import OathModal from "./components/OathModal";
import ProfessorCard from "./components/ProfessorCard";
import EventStats  from "./components/EventStats";
import Link from "next/link";

export default function HomePage() {
  const [oathOpen, setOathOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#f8fafc] via-[#f1f5f9] to-[#e2e8f0]">
      {/* Enhanced Hero Section */}
      <section className="relative bg-gradient-to-r from-[#002147] via-[#003366] to-[#0057b7] text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
                University of Lucknow
              </h1>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-3 text-blue-200">
                Institute of Tourism Studies
              </h2>
              <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-medium mb-6 text-blue-100">
                World Tourism Day Celebration 2025
              </h3>
              
              <div className="w-24 h-1 bg-gradient-to-r from-white to-blue-200 mx-auto lg:mx-0 mb-6"></div>
              
              <p className="text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed opacity-90 mb-8">
                Join us in celebrating World Tourism Day with Lucknow University.
                Take the oath for responsible tourism and receive your official certificate of participation!
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  className="bg-white text-[#0057b7] hover:bg-gray-50 font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg shadow-lg transition-all duration-300 text-sm sm:text-base transform hover:scale-105"
                  onClick={() => setOathOpen(true)}
                >
                  🏆 Take the Oath & Get Certificate
                </button>
                <Link
                  href="#event-gallery"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0057b7] font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-lg transition-all duration-300 text-sm sm:text-base text-center"
                >
                  📸 View Event Gallery
                </Link>
              </div>
            </div>

            {/* Right Content - VC Details */}
            <div className="flex justify-center lg:justify-end">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8 max-w-md w-full border border-white/20 shadow-2xl">
                {/* VC Header */}
                <div className="text-center mb-6">
                  <div className="bg-gradient-to-r from-[#8B0000] to-[#DC143C] text-white px-4 py-2 rounded-lg inline-block mb-4">
                    <h4 className="font-semibold text-sm sm:text-base">Vice-Chancellor</h4>
                  </div>
                </div>

                {/* VC Photo */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-32 h-32 sm:w-36 sm:h-36">
                    <Image
                      src="/images/vc-maam.jpg"
                      alt="Prof. Manuka Khanna - Vice Chancellor"
                      fill
                      className="rounded-full border-4 border-white shadow-xl object-cover"
                      sizes="(max-width: 640px) 128px, 144px"
                    />
                    {/* Decorative Ring */}
                    <div className="absolute -inset-2 rounded-full border-2 border-white/30 animate-pulse"></div>
                  </div>
                </div>

                {/* VC Details */}
                <div className="text-center text-white">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">
                    Prof. Manuka Khanna
                  </h3>
                  <p className="text-lg font-semibold text-blue-200 mb-3">
                    Vice-Chancellor
                  </p>
                  <p className="text-sm text-blue-100 mb-4 leading-relaxed">
                    University of Lucknow
                  </p>
                  
                  {/* Quote */}
                  <div className="bg-white/10 rounded-lg p-4 mb-4 border-l-4 border-white/50">
                    <p className="text-sm italic text-white/90 leading-relaxed">
                      "Tourism bridges cultures and promotes global understanding. 
                      Let us commit to responsible travel that enriches both travelers and destinations."
                    </p>
                  </div>

                  {/* Contact Button */}
                  <a
                    href="mailto:vc@lkouniv.ac.in"
                    className="inline-flex items-center px-4 py-2 bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-lg transition-all duration-300 text-sm font-medium"
                  >
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Contact VC Office
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Event Stats */}
          <div className="mt-12 lg:mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="bg-white/10 rounded-lg p-4 mb-2">
                  <div className="text-2xl sm:text-3xl font-bold text-white">2025</div>
                  <div className="text-xs sm:text-sm text-blue-200">Event Year</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/10 rounded-lg p-4 mb-2">
                  <div className="text-2xl sm:text-3xl font-bold text-white">Sept 27</div>
                  <div className="text-xs sm:text-sm text-blue-200">Tourism Day</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/10 rounded-lg p-4 mb-2">
                  <div className="text-2xl sm:text-3xl font-bold text-white">1867</div>
                  <div className="text-xs sm:text-sm text-blue-200">Est. Year</div>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/10 rounded-lg p-4 mb-2">
                  <div className="text-2xl sm:text-3xl font-bold text-white">Free</div>
                  <div className="text-xs sm:text-sm text-blue-200">Certificate</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

{/* Event Photos Section - UPDATED */}
<section id="event-gallery" className="py-12 lg:py-16 bg-white">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-10">
      <h2 className="text-2xl sm:text-3xl font-bold text-[#002147] mb-4">Event Gallery</h2>
      <div className="w-16 h-1 bg-[#0057b7] mx-auto"></div>
    </div>
    
    {/* Updated Grid with flexible aspect ratios */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto mb-8">
      <div className="group relative min-h-[250px] max-h-[350px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        <Image
          src="/images/event1.jpeg"
          alt="World Tourism Day Event - Session 1"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="group relative min-h-[250px] max-h-[350px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        <Image
          src="/images/event2.jpeg"
          alt="World Tourism Day Event - Session 2"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="group relative min-h-[250px] max-h-[350px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        <Image
          src="/images/event3.jpeg"
          alt="World Tourism Day Event - Session 3"
          fill
          className="object-contain group-hover:scale-105 transition-transform duration-300 bg-gray-100"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="group relative min-h-[250px] max-h-[350px] rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
        <Image
          src="/images/event4.jpeg"
          alt="World Tourism Day Event - Session 4"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
    </div>

    {/* View All Photos Button */}
<div className="text-center">
  <Link
    href="/gallery"
    className="inline-flex items-center bg-white hover:bg-gray-100 text-[#0057b7] hover:text-[#003580] border-2 border-[#0057b7] font-semibold px-8 py-3 rounded-lg shadow-md transition-all duration-300 transform hover:scale-105"
  >
    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
    View All Photos
  </Link>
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
                <p className="text-gray-700 leading-relaxed">
                  Take the World Tourism Day Oath online from anywhere
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">
                  Instantly download your official participation certificate
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">
                  Open to all students, faculty, and the public
                </p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 w-2 h-2 bg-[#0057b7] rounded-full mt-2"></div>
                <p className="text-gray-700 leading-relaxed">
                  Celebrate responsible tourism with Lucknow University
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <EventStats />

      {/* Professor Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#002147] mb-4">Event Coordinator</h2>
            <div className="w-16 h-1 bg-[#0057b7] mx-auto"></div>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <ProfessorCard/>
          </div>
          <p className="text-center text-[#8B0000] mt-10">Supported by Institute of Tourism Studies Alumni Association (ITSAA)</p>
          <Image
            src="/images/its-logo.png"
            alt="ITSAA Logo"
            width={300}
            height={200}
            className="mx-auto mt-4"
          />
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