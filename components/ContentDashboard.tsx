import { useEffect, useState } from "react";

interface ContentDashboardProps {
  businessType: string;
  location: string;
  onReset: () => void;
}

interface ContentInsight {
  id: string;
  style: string;
  description: string;
  hookExample: string;
  avgViews: string;
  engagementRate: string;
  platform: string;
  exampleCount: number;
}

export function ContentDashboard({
  businessType,
  location,
  onReset,
}: ContentDashboardProps) {
  const [insights, setInsights] = useState<ContentInsight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedPlatform, setSelectedPlatform] = useState<string>("all");

  useEffect(() => {
    async function fetchInsights() {
      setIsLoading(true);
      try {
        // Call Virlo API
        const response = await fetch("/api/discover-content", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ businessType, location }),
        });

        const data = await response.json();
        setInsights(data.insights || []);
      } catch (error) {
        console.error("Error fetching insights:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchInsights();
  }, [businessType, location]);

  const filteredInsights =
    selectedPlatform === "all"
      ? insights
      : insights.filter((i) => i.platform === selectedPlatform);

  const platforms = Array.from(new Set(insights.map((i) => i.platform)));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Content Intelligence
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {businessType} in {location}
            </p>
          </div>
          <button
            onClick={onReset}
            className="px-4 py-2 text-sm font-medium text-purple-600 hover:text-purple-700 border border-purple-600 hover:border-purple-700 rounded-lg transition-colors"
          >
            Change Business
          </button>
        </div>

        {/* Platform Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setSelectedPlatform("all")}
            className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
              selectedPlatform === "all"
                ? "bg-purple-600 text-white"
                : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
            }`}
          >
            All Platforms
          </button>
          {platforms.map((platform) => (
            <button
              key={platform}
              onClick={() => setSelectedPlatform(platform)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                selectedPlatform === platform
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <svg
              className="animate-spin h-12 w-12 text-purple-600 mx-auto mb-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Analyzing thousands of videos from similar businesses...
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredInsights.map((insight) => (
            <div
              key={insight.id}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-2xl transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {insight.style}
                </h3>
                <span className="px-3 py-1 text-xs font-semibold bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full">
                  {insight.platform}
                </span>
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                {insight.description}
              </p>

              <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-lg mb-4">
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Example Hook:
                </p>
                <p className="text-sm italic text-gray-900 dark:text-white">
                  "{insight.hookExample}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Views</p>
                  <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {insight.avgViews}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Engagement
                  </p>
                  <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    {insight.engagementRate}
                  </p>
                </div>
              </div>

              <p className="text-xs text-gray-500 dark:text-gray-400">
                Based on {insight.exampleCount} similar videos
              </p>
            </div>
          ))}
        </div>
      )}

      {!isLoading && filteredInsights.length === 0 && (
        <div className="text-center py-20">
          <p className="text-lg text-gray-600 dark:text-gray-400">
            No content insights found for this combination.
          </p>
        </div>
      )}
    </div>
  );
}
