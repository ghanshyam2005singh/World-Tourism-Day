"use client";

import { useState, useEffect } from "react";
import { db } from "../../utils/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";

type StatsData = {
  totalOaths: number;
  genderStats: {
    male: number;
    female: number;
    other: number;
  };
  professionStats: { [key: string]: number };
  isLoading: boolean;
  error: string | null;
};

export default function EventStats() {
  const [stats, setStats] = useState<StatsData>({
    totalOaths: 0,
    genderStats: { male: 0, female: 0, other: 0 },
    professionStats: {},
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    fetchStatsFromFirestore();
  }, []);

  const fetchStatsFromFirestore = async () => {
    try {
      setStats(prev => ({ ...prev, isLoading: true, error: null }));

      // Fetch data from both collections (certificates and any other oath collection)
      const certificatesRef = collection(db, "certificates");
      const certificatesQuery = query(certificatesRef, orderBy("createdAt", "desc"));
      const certificatesSnapshot = await getDocs(certificatesQuery);

      let totalCount = 0;
      let genderCount = { male: 0, female: 0, other: 0 };
      let professionCount: { [key: string]: number } = {};

      // Process certificates data
      certificatesSnapshot.forEach((doc) => {
        const data = doc.data();
        totalCount++;

        // Count genders
        const gender = data.gender?.toLowerCase();
        if (gender === "male") genderCount.male++;
        else if (gender === "female") genderCount.female++;
        else genderCount.other++;

        // Count professions
        const profession = data.profession || "Other";
        professionCount[profession] = (professionCount[profession] || 0) + 1;
      });

      setStats({
        totalOaths: totalCount,
        genderStats: genderCount,
        professionStats: professionCount,
        isLoading: false,
        error: null,
      });

    } catch (error) {
      console.error("Error fetching stats:", error);
      setStats(prev => ({
        ...prev,
        isLoading: false,
        error: "Failed to load statistics. Please try again later.",
      }));
    }
  };

  const getTopProfessions = () => {
    return Object.entries(stats.professionStats)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 6); // Show top 6 professions
  };

  if (stats.isLoading) {
    return (
      <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0057b7] mx-auto mb-4"></div>
          <h3 className="text-xl font-semibold text-[#002147]">Loading Statistics...</h3>
          <p className="text-gray-600 mt-2">Fetching latest data</p>
        </div>
      </section>
    );
  }

  if (stats.error) {
    return (
      <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="text-red-500 mb-4">
            <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-[#002147] mb-2">Unable to Load Statistics</h3>
          <p className="text-gray-600 mb-4">{stats.error}</p>
          <button
            onClick={fetchStatsFromFirestore}
            className="bg-[#0057b7] hover:bg-[#003580] text-white px-4 py-2 rounded-lg transition-colors duration-300"
          >
            Try Again
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
      <div className="bg-gradient-to-r from-[#e2e8f0] to-[#f8fafc] rounded-2xl shadow-lg p-8">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-[#0057b7] flex items-center justify-center gap-2">
            <span></span> World Tourism Day Statistics
          </h3>
          <p className="text-[#002147] mt-2 text-base font-medium">
            Live data • Last updated: {new Date().toLocaleString()}
          </p>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Oaths */}
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="bg-[#0057b7] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold shadow mx-auto mb-3">
              {stats.totalOaths}
            </div>
            <div className="text-[#002147] font-semibold text-lg">Total Participants</div>
            <div className="text-gray-600 text-sm">Certificates Generated</div>
          </div>

          {/* Gender Breakdown */}
          <div className="bg-white rounded-xl shadow p-6">
            <h4 className="font-semibold text-[#002147] mb-4 text-center">Gender Distribution</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <span>♂️</span> Male
                </span>
                <span className="font-bold text-[#0057b7]">{stats.genderStats.male}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 flex items-center gap-1">
                  <span>♀️</span> Female
                </span>
                <span className="font-bold text-[#8B0000]">{stats.genderStats.female}</span>
              </div>
              {stats.genderStats.other > 0 && (
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Other</span>
                  <span className="font-bold text-[#0057b7]">{stats.genderStats.other}</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow p-6 text-center">
            <div className="text-3xl mb-2"></div>
            <div className="text-[#002147] font-semibold">Event Status</div>
            <div className="text-green-600 font-bold">Active</div>
            <div className="text-sm text-gray-600 mt-2">
              Real-time updates
            </div>
          </div>
        </div>

        {/* Profession Stats */}
        {Object.keys(stats.professionStats).length > 0 && (
          <div className="bg-white rounded-xl shadow p-6">
            <h4 className="font-semibold text-[#002147] mb-4 text-center">Profession Breakdown</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {getTopProfessions().map(([profession, count]) => (
                <div key={profession} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
                  <span className="text-sm font-medium text-gray-700">{profession}</span>
                  <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">
                    {count}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Refresh Button */}
        <div className="text-center mt-6">
          <button
            onClick={fetchStatsFromFirestore}
            disabled={stats.isLoading}
            className="bg-[#0057b7] hover:bg-[#003580] disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none"
          >
            {stats.isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Refreshing...
              </span>
            ) : (
              "Refresh Statistics"
            )}
          </button>
        </div>
      </div>
    </section>
  );
}