'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { generateItinerary, ItineraryResponse, TripPreferences } from '@/lib/itineraryLogic';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

export default function ItineraryPage() {
  const router = useRouter();
  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = sessionStorage.getItem('itinerary');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.destination && Array.isArray(parsed.dailyPlan)) setItinerary(parsed);
        else setError('Invalid data');
      } catch {
        setError('Failed to load');
      }
    } else {
      router.push('/');
    }
  }, [router]);

  const handleRegenerate = () => {
    if (!itinerary) return;
    setLoading(true);
    setError(null);
    setTimeout(() => {
      const prefs: TripPreferences = {
        destination: itinerary.destination,
        days: itinerary.days,
        budget: itinerary.budget,
        interests: [],
        travelStyle: itinerary.travelStyle as any
      };
      const next = generateItinerary(prefs);
      setItinerary(next);
      sessionStorage.setItem('itinerary', JSON.stringify(next));
      setLoading(false);
    }, 300);
  };

  if (!itinerary) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading itinerary...</p>
      </div>
    );
  }

  const hotelCost = (itinerary.hotel?.pricePerNight ?? 0) * Math.max(0, itinerary.days - 1);
  const activityCost = itinerary.dailyPlan?.reduce((s, d) => s + (d.estimatedCost ?? 0), 0) ?? 0;
  const transportCost = Math.max(0, (itinerary.totalCost ?? 0) - hotelCost - activityCost);

  const budgetChart = {
    labels: ['Hotel', 'Activities', 'Transport'],
    datasets: [{ data: [hotelCost, activityCost, transportCost], backgroundColor: ['#0ea5e9', '#8b5cf6', '#10b981'] }]
  };

  const dailyChart = {
    labels: itinerary.dailyPlan?.map(d => `Day ${d.day}`) ?? [],
    datasets: [{ label: 'Cost', data: itinerary.dailyPlan?.map(d => d.estimatedCost ?? 0) ?? [], backgroundColor: '#0ea5e9' }]
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => router.push('/')} className="text-primary-600 hover:underline mb-4">
          ← Back to Planner
        </button>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Your {itinerary.days}-Day Trip to {itinerary.destination}
        </h1>
        <div className="flex gap-4 mb-6">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${itinerary.budgetStatus === 'Within Budget' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {itinerary.budgetStatus}
          </span>
          <span className="text-lg font-semibold">Total: ${itinerary.totalCost?.toFixed(2)}</span>
        </div>

        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded mb-6">{error}</div>}

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4">🏨 Accommodation</h2>
          <h3 className="text-xl font-semibold">{itinerary.hotel?.name}</h3>
          <p className="text-gray-600">{itinerary.hotel?.location}</p>
          <p className="mt-2">${itinerary.hotel?.pricePerNight}/night • {itinerary.hotel?.amenities?.join(', ')}</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
          <h2 className="text-xl font-semibold mb-2">💡 AI Explanation</h2>
          <p className="text-gray-700">{itinerary.overallExplanation}</p>
        </div>

        <div className="space-y-6 mb-8">
          {itinerary.dailyPlan?.map(day => (
            <div key={day.day} className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">Day {day.day}</h2>
                <span className="text-lg font-semibold text-primary-600">${day.estimatedCost?.toFixed(2)}</span>
              </div>
              <p className="text-gray-600 italic mb-4">{day.explanation}</p>
              <div className="space-y-3">
                {day.activities?.map(a => (
                  <div key={a.id} className="border rounded-lg p-4 flex justify-between">
                    <div>
                      <h3 className="font-semibold">{a.name}</h3>
                      <p className="text-sm text-gray-600">{a.description}</p>
                      <span className="text-xs bg-gray-100 px-2 py-0.5 rounded">{a.location}</span>
                    </div>
                    <span className="font-semibold">${a.cost === 0 ? 'Free' : a.cost?.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Budget Breakdown</h2>
            <div className="h-64">
              <Doughnut data={budgetChart} options={{ responsive: true, maintainAspectRatio: false }} />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Daily Costs</h2>
            <div className="h-64">
              <Bar data={dailyChart} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }} />
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleRegenerate}
            disabled={loading}
            className="bg-primary-600 text-white py-3 px-8 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
          >
            {loading ? 'Regenerating...' : '🔄 Regenerate Itinerary'}
          </button>
        </div>
      </div>
    </div>
  );
}
