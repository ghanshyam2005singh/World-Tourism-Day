// "use client";

// import { useState, useEffect } from "react";
// import { db } from "../../utils/firebase";
// import { collection, getCountFromServer } from "firebase/firestore";

// const CACHE_DURATION = 300000; // 5 minutes cache
// const CACHE_KEY = "certificate_count_cache";

// export default function CertificateCount() {
//   const [count, setCount] = useState<number | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [lastFetch, setLastFetch] = useState(0);

//   useEffect(() => {
//     fetchCertificateCount();
//   }, []);

//   const fetchCertificateCount = async () => {
//     try {
//       // Rate limiting - prevent too frequent requests
//       const now = Date.now();
//       if (now - lastFetch < 30000) { // 30 seconds minimum between fetches
//         setIsLoading(false);
//         return;
//       }

//       // Check localStorage cache first
//       if (typeof window !== "undefined") {
//         const cached = localStorage.getItem(CACHE_KEY);
//         if (cached) {
//           try {
//             const { count: cachedCount, timestamp } = JSON.parse(cached);
//             // If cache is still valid, use cached data
//             if (Date.now() - timestamp < CACHE_DURATION) {
//               setCount(cachedCount);
//               setIsLoading(false);
//               return; // Don't fetch from Firebase
//             }
//           } catch (parseError) {
//             console.warn("Cache parse error, fetching fresh data");
//           }
//         }
//       }
//       setIsLoading(true);
      
//       const certificatesRef = collection(db, "certificates");
//       const snapshot = await getCountFromServer(certificatesRef);
//       const newCount = snapshot.data().count;
      
//       setCount(newCount);
//       setLastFetch(now);
      
//       // Cache the result with timestamp
//       if (typeof window !== "undefined") {
//         localStorage.setItem(CACHE_KEY, JSON.stringify({
//           count: newCount,
//           timestamp: Date.now()
//         }));
//       }
      
      
//     } catch (error) {
//       console.error("Error fetching certificate count:", error);
      
//       // Fallback to cached data even if expired
//       if (typeof window !== "undefined") {
//         const cached = localStorage.getItem(CACHE_KEY);
//         if (cached) {
//           try {
//             const { count: cachedCount } = JSON.parse(cached);
//             setCount(cachedCount);
//           } catch {
//             setCount(0);
//           }
//         } else {
//           setCount(0);
//         }
//       } else {
//         setCount(0);
//       }
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Manual refresh function (can be called by user action)
//   const refreshCount = async () => {
//     // Clear cache and force refresh
//     if (typeof window !== "undefined") {
//       localStorage.removeItem(CACHE_KEY);
//     }
//     setLastFetch(0);
//     await fetchCertificateCount();
//   };

//   if (isLoading) {
//     return (
//       <div className="bg-white/10 rounded-lg p-4 text-center">
//         <div className="animate-pulse">
//           <div className="h-8 w-16 bg-white/20 rounded mx-auto mb-2"></div>
//           <div className="h-4 w-20 bg-white/20 rounded mx-auto"></div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-white/10 rounded-lg p-4 text-center">
//       <div className="text-2xl sm:text-3xl font-bold text-white">{count || 0}</div>
//       <div className="text-xs sm:text-sm text-blue-200 mb-2">Certificates</div>
//     </div>
//   );
// }

export default function CertificateCount() {
  return (
    <div className="bg-white/10 rounded-lg p-4 text-center">
      <div className="text-2xl sm:text-3xl font-bold text-white">--</div>
      <div className="text-xs sm:text-sm text-blue-200 mb-2">
        Certificates (Stats Disabled)
      </div>
    </div>
  );
}