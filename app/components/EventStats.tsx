// "use client";

// import { useState, useEffect } from "react";
// import { db } from "../../utils/firebase";
// import { collection, getDocs, query, orderBy, getCountFromServer } from "firebase/firestore";

// type StatsData = {
//   totalOaths: number;
//   genderStats: {
//     male: number;
//     female: number;
//     other: number;
//   };
//   professionStats: { [key: string]: number };
//   isLoading: boolean;
//   error: string | null;
// };

// const CACHE_DURATION = 300000; // 5 minutes cache (reduced since we want more accurate data)
// const CACHE_KEY = "event_stats_cache_full";

// export default function EventStats() {
//   const [stats, setStats] = useState<StatsData>({
//     totalOaths: 0,
//     genderStats: { male: 0, female: 0, other: 0 },
//     professionStats: {},
//     isLoading: true,
//     error: null,
//   });
//   const [lastFetch, setLastFetch] = useState(0);

//   useEffect(() => {
//     fetchStatsFromFirestore();
//   }, []);

//   const fetchStatsFromFirestore = async () => {
//     try {
//       // Rate limiting - prevent too frequent requests (reduced to 30 seconds for accuracy)
//       const now = Date.now();
//       if (now - lastFetch < 30000) { // 30 seconds minimum between fetches
//         setStats(prev => ({ ...prev, isLoading: false }));
//         return;
//       }

//       // Check localStorage cache first
//       if (typeof window !== "undefined") {
//         const cached = localStorage.getItem(CACHE_KEY);
//         if (cached) {
//           try {
//             const { data: cachedData, timestamp } = JSON.parse(cached);
//             // If cache is still valid, use cached data
//             if (Date.now() - timestamp < CACHE_DURATION) {
//               setStats({
//                 ...cachedData,
//                 isLoading: false,
//                 error: null,
//               });
//               console.log("Using cached complete event stats");
//               return; // Don't fetch from Firebase
//             }
//           } catch (parseError) {
//             console.warn("Stats cache parse error, fetching fresh data");
//           }
//         }
//       }

//       console.log("Fetching COMPLETE event stats from Firebase (all records)...");
//       setStats(prev => ({ ...prev, isLoading: true, error: null }));

//       const certificatesRef = collection(db, "certificates");

//       // Fetch ALL documents for 100% accurate statistics
//       const allQuery = query(certificatesRef, orderBy("createdAt", "desc"));
//       const allSnapshot = await getDocs(allQuery);

//       let totalCount = 0;
//       let genderCount = { male: 0, female: 0, other: 0 };
//       let professionCount: { [key: string]: number } = {};

//       // Process ALL documents for complete accurate statistics
//       allSnapshot.forEach((doc) => {
//         const data = doc.data();
//         totalCount++;

//         // Count genders
//         const gender = data.gender?.toLowerCase();
//         if (gender === "male") genderCount.male++;
//         else if (gender === "female") genderCount.female++;
//         else genderCount.other++;

//         // Count professions
//         const profession = data.profession || "Other";
//         professionCount[profession] = (professionCount[profession] || 0) + 1;
//       });

//       const newStats = {
//         totalOaths: totalCount,
//         genderStats: genderCount,
//         professionStats: professionCount,
//         isLoading: false,
//         error: null,
//       };

//       setStats(newStats);
//       setLastFetch(now);

//       // Cache the result with timestamp
//       if (typeof window !== "undefined") {
//         localStorage.setItem(CACHE_KEY, JSON.stringify({
//           data: {
//             totalOaths: totalCount,
//             genderStats: genderCount,
//             professionStats: professionCount,
//           },
//           timestamp: Date.now()
//         }));
//       }

//       console.log(`Complete stats fetched and cached: ${totalCount} total records processed`);

//     } catch (error) {
//       console.error("Error fetching complete stats:", error);
      
//       // Fallback to cached data even if expired
//       if (typeof window !== "undefined") {
//         const cached = localStorage.getItem(CACHE_KEY);
//         if (cached) {
//           try {
//             const { data: cachedData } = JSON.parse(cached);
//             setStats({
//               ...cachedData,
//               isLoading: false,
//               error: "Using cached data (connection issue)",
//             });
//             console.log("Using expired complete cache as fallback");
//             return;
//           } catch {
//             // Continue to set error state
//           }
//         }
//       }

//       setStats(prev => ({
//         ...prev,
//         isLoading: false,
//         error: "Failed to load complete statistics. Please try again later.",
//       }));
//     }
//   };

//   // Manual refresh function
//   const refreshStats = async () => {
//     // Clear cache and force refresh
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(CACHE_KEY);
//     }
//     setLastFetch(0);
//     await fetchStatsFromFirestore();
//   };

//   const getTopProfessions = () => {
//     return Object.entries(stats.professionStats)
//       .sort(([,a], [,b]) => b - a)
//       .slice(0, 8); // Show top 8 professions since we have complete data
//   };

//   if (stats.isLoading) {
//     return (
//       <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
//         <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0057b7] mx-auto mb-4"></div>
//           <h3 className="text-xl font-semibold text-[#002147]">Loading Complete Statistics...</h3>
//           <p className="text-gray-600 mt-2">Processing all certificate records</p>
//         </div>
//       </section>
//     );
//   }

//   if (stats.error && stats.totalOaths === 0) {
//     return (
//       <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
//         <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
//           <div className="text-red-500 mb-4">
//             <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h3 className="text-xl font-semibold text-[#002147] mb-2">Unable to Load Complete Statistics</h3>
//           <p className="text-gray-600 mb-4">{stats.error}</p>
//           <button
//             onClick={refreshStats}
//             className="bg-[#0057b7] hover:bg-[#003580] text-white px-4 py-2 rounded-lg transition-colors duration-300"
//           >
//             Try Again
//           </button>
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
//       <div className="bg-gradient-to-r from-[#e2e8f0] to-[#f8fafc] rounded-2xl shadow-lg p-8">
//         <div className="text-center mb-6">
//           <h3 className="text-2xl font-bold text-[#0057b7] flex items-center justify-center gap-2">
//             <span></span> World Tourism Day Statistics
//           </h3>
//           <p className="text-[#002147] mt-2 text-base font-medium">
//             Live Data • Last updated: {new Date().toLocaleString()}
//           </p>
//           {stats.error && (
//             <p className="text-yellow-600 text-sm mt-1">⚠️ {stats.error}</p>
//           )}
//         </div>

//         {/* Main Stats */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           {/* Total Oaths */}
//           <div className="bg-white rounded-xl shadow p-6 text-center">
//             <div className="bg-[#0057b7] text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold shadow mx-auto mb-3">
//               {stats.totalOaths}
//             </div>
//             <div className="text-[#002147] font-semibold text-lg">Total Participants</div>
//             <div className="text-gray-600 text-sm">Certificates Generated</div>
//           </div>

//           {/* Gender Breakdown */}
//           <div className="bg-white rounded-xl shadow p-6">
//             <h4 className="font-semibold text-[#002147] mb-4 text-center">Gender Distribution</h4>
//             <div className="space-y-3">
//               <div className="flex justify-between items-center">
//                 <span className="text-sm text-gray-600 flex items-center gap-1">
//                   <span>♂️</span> Male
//                 </span>
//                 <div className="text-right">
//                   <span className="font-bold text-[#0057b7]">{stats.genderStats.male}</span>
//                   <div className="text-xs text-gray-500">
//                     ({stats.totalOaths > 0 ? Math.round((stats.genderStats.male / stats.totalOaths) * 100) : 0}%)
//                   </div>
//                 </div>
//               </div>
//               <div className="flex justify-between items-center">
//                 <span className="text-sm text-gray-600 flex items-center gap-1">
//                   <span>♀️</span> Female
//                 </span>
//                 <div className="text-right">
//                   <span className="font-bold text-[#8B0000]">{stats.genderStats.female}</span>
//                   <div className="text-xs text-gray-500">
//                     ({stats.totalOaths > 0 ? Math.round((stats.genderStats.female / stats.totalOaths) * 100) : 0}%)
//                   </div>
//                 </div>
//               </div>
//               {stats.genderStats.other > 0 && (
//                 <div className="flex justify-between items-center">
//                   <span className="text-sm text-gray-600">Other</span>
//                   <div className="text-right">
//                     <span className="font-bold text-[#0057b7]">{stats.genderStats.other}</span>
//                     <div className="text-xs text-gray-500">
//                       ({stats.totalOaths > 0 ? Math.round((stats.genderStats.other / stats.totalOaths) * 100) : 0}%)
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Quick Stats */}
//           <div className="bg-white rounded-xl shadow p-6 text-center">
//             <div className="text-3xl mb-2"></div>
//             <div className="text-[#002147] font-semibold">Event Status</div>
//             <div className="text-green-600 font-bold">Live</div>
//             <div className="text-sm text-gray-600 mt-2">
//               Sept 27, 2025
//             </div>
//           </div>
//         </div>

//         {/* Profession Stats */}
//         {Object.keys(stats.professionStats).length > 0 && (
//           <div className="bg-white rounded-xl shadow p-6">
//             <h4 className="font-semibold text-[#002147] mb-4 text-center">Profession Breakdown</h4>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {getTopProfessions().map(([profession, count]) => (
//                 <div key={profession} className="flex justify-between items-center bg-gray-50 rounded-lg p-3">
//                   <span className="text-sm font-medium text-gray-700">{profession}</span>
//                   <div className="text-right">
//                     <span className="bg-[#0057b7] text-white text-xs font-bold px-2 py-1 rounded-full">
//                       {count}
//                     </span>
//                     <div className="text-xs text-gray-500 mt-1">
//                       {stats.totalOaths > 0 ? Math.round((count / stats.totalOaths) * 100) : 0}%
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Refresh Button */}
//         <div className="text-center mt-6">
//           <button
//             onClick={refreshStats}
//             disabled={stats.isLoading}
//             className="bg-[#0057b7] hover:bg-[#003580] disabled:bg-gray-400 text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 disabled:transform-none"
//           >
//             {stats.isLoading ? (
//               <span className="flex items-center gap-2">
//                 <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Processing All Records...
//               </span>
//             ) : (
//               "Refresh Statistics"
//             )}
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function EventStats() {
  return (
    <section id="oath-stats" className="max-w-4xl mx-auto my-12 px-6">
      <div className="bg-gradient-to-r from-[#e2e8f0] to-[#f8fafc] rounded-2xl shadow-lg p-8 text-center">
        <h3 className="text-2xl font-bold text-[#0057b7] mb-4">
          📊 World Tourism Day Statistics
        </h3>
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-4">
          <p className="text-yellow-800 text-lg font-semibold">
            🔒 Statistics temporarily disabled
          </p>
          <p className="text-yellow-700 text-sm mt-2">
            Live statistics are currently unavailable to conserve resources.
          </p>
        </div>
        <p className="text-gray-600">
          Statistics will be re-enabled soon. Thank you for your patience!
        </p>
      </div>
    </section>
  );
}