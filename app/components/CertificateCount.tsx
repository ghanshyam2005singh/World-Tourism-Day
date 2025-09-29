"use client";

import { useState, useEffect } from "react";
import { db } from "../../utils/firebase";
import { collection, getCountFromServer } from "firebase/firestore";

export default function CertificateCount() {
  const [count, setCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchCertificateCount();
  }, []);

  const fetchCertificateCount = async () => {
    try {
      setIsLoading(true);
      const certificatesRef = collection(db, "certificates");
      const snapshot = await getCountFromServer(certificatesRef);
      setCount(snapshot.data().count);
    } catch (error) {
      console.error("Error fetching certificate count:", error);
      setCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white/10 rounded-lg p-4 text-center">
        <div className="animate-pulse">
          <div className="h-8 w-16 bg-white/20 rounded mx-auto mb-2"></div>
          <div className="h-4 w-20 bg-white/20 rounded mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/10 rounded-lg p-4 text-center">
      <div className="text-2xl sm:text-3xl font-bold text-white">{count || 0}</div>
      <div className="text-xs sm:text-sm text-blue-200">Certificates</div>
    </div>
  );
}