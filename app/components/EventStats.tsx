"use client";

// All Firebase imports and logic removed

export default function EventStats() {
  return (
    <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
      <div className="bg-gradient-to-r from-[#e2e8f0] to-[#f8fafc] rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-[#0057b7]">World Tourism Day Statistics</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="bg-[#0057b7] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold shadow mx-auto mb-3">
              407
            </div>
            <div className="text-[#002147] font-semibold text-lg">Total Participants</div>
            <div className="text-gray-600 text-sm">Certificates Generated</div>
          </div>
          <div className="bg-white rounded-xl shadow p-6">
            <h4 className="font-semibold text-[#002147] mb-4 text-center">Gender Distribution</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center gap-1"><span>♂️</span> Male</span>
                <div className="text-right">
                  <span className="font-bold text-[#0057b7]">216</span>
                  <div className="text-xs text-gray-500">(53%)</div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center gap-1"><span>♀️</span> Female</span>
                <div className="text-right">
                  <span className="font-bold text-[#8B0000]">191</span>
                  <div className="text-xs text-gray-500">(47%)</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-3xl mb-2"></div>
            <div className="text-[#002147] font-semibold">Event Status</div>
            <div className="text-green-600 font-bold">Live</div>
            <div className="text-sm text-gray-600 mt-2">Sept 27, 2025</div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h4 className="font-semibold text-[#002147] mb-4 text-center">Profession Breakdown</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Student</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">236</span>
                <div className="text-xs text-gray-500 mt-1">58%</div>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Educator</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">65</span>
                <div className="text-xs text-gray-500 mt-1">16%</div>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Professional</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">42</span>
                <div className="text-xs text-gray-500 mt-1">10%</div>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Alumni</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">37</span>
                <div className="text-xs text-gray-500 mt-1">9%</div>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Other</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">24</span>
                <div className="text-xs text-gray-500 mt-1">6%</div>
              </div>
            </div>
            <div className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
              <span className="text-sm font-medium text-gray-700">Community Member</span>
              <div className="text-right">
                <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">3</span>
                <div className="text-xs text-gray-500 mt-1">1%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}