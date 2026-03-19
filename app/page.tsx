"use client";

import { useState } from "react";
import { BusinessInput } from "@/components/BusinessInput";
import { ContentDashboard } from "@/components/ContentDashboard";

export default function Home() {
  const [businessData, setBusinessData] = useState<{
    type: string;
    location: string;
  } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleBusinessSubmit = async (type: string, location: string) => {
    setIsAnalyzing(true);
    // Small delay for UX
    await new Promise(resolve => setTimeout(resolve, 500));
    setBusinessData({ type, location });
    setIsAnalyzing(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Local Content Scout
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Discover what short-form content works for businesses like yours
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            Powered by Virlo API
          </p>
        </header>

        {!businessData ? (
          <BusinessInput
            onSubmit={handleBusinessSubmit}
            isLoading={isAnalyzing}
          />
        ) : (
          <ContentDashboard
            businessType={businessData.type}
            location={businessData.location}
            onReset={() => setBusinessData(null)}
          />
        )}
      </div>
    </main>
  );
}
