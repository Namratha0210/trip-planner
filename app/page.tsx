'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { generateItinerary, TripPreferences } from '@/lib/itineraryLogic';

const INTERESTS = ['cultural', 'adventure', 'culinary', 'entertainment', 'shopping', 'relaxation'];
const STYLES = [
  { value: 'budget', label: 'Budget' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'relaxed', label: 'Relaxed' }
];

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<TripPreferences>({
    destination: '',
    days: 3,
    budget: 1000,
    interests: [],
    travelStyle: 'relaxed'
  });

  const validate = (): string | null => {
    if (!form.destination?.trim()) return 'Destination is required';
    if (form.days < 1 || form.days > 30 || !Number.isInteger(form.days)) return 'Days must be 1-30';
    if (form.budget < 0 || form.budget > 10000000 || !isFinite(form.budget)) return 'Enter a valid budget';
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      try {
        const itinerary = generateItinerary(form);
        if (typeof window !== 'undefined' && window.sessionStorage) {
          sessionStorage.setItem('itinerary', JSON.stringify(itinerary));
        }
        router.push('/itinerary/');
      } catch (err: any) {
        setError(err?.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }, 300);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8" id="main-content">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">✈️ Intelligent Trip Planner</h1>
          <p className="text-lg text-gray-600">Create your perfect personalized itinerary in seconds</p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" aria-label="Trip planning form">
            <div>
              <label htmlFor="destination" className="block text-sm font-medium text-gray-700 mb-2">Destination *</label>
              <input
                type="text"
                id="destination"
                required
                value={form.destination}
                onChange={e => setForm({ ...form, destination: e.target.value.substring(0, 100) })}
                placeholder="e.g., Paris, Tokyo, New York, Rome"
                className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label htmlFor="days" className="block text-sm font-medium text-gray-700 mb-2">Number of Days *</label>
              <input
                type="number"
                id="days"
                required
                min={1}
                max={30}
                value={form.days}
                onChange={e => {
                  const v = parseInt(e.target.value);
                  if (!isNaN(v) && v >= 1 && v <= 30) setForm({ ...form, days: v });
                }}
                className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">Total Budget (USD) *</label>
              <input
                type="number"
                id="budget"
                required
                min={0}
                step={10}
                value={form.budget}
                onChange={e => {
                  const v = parseFloat(e.target.value);
                  if (!isNaN(v) && v >= 0) setForm({ ...form, budget: v });
                }}
                className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Interests</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {INTERESTS.map(i => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setForm(prev => ({
                      ...prev,
                      interests: prev.interests.includes(i) ? prev.interests.filter(x => x !== i) : [...prev.interests, i]
                    }))}
                    className={`px-4 py-2 rounded-lg border-2 ${
                      form.interests.includes(i) ? 'bg-primary-500 text-white border-primary-500' : 'bg-white text-gray-700 border-gray-300'
                    }`}
                  >
                    {i.charAt(0).toUpperCase() + i.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="travelStyle" className="block text-sm font-medium text-gray-700 mb-2">Travel Style *</label>
              <select
                id="travelStyle"
                value={form.travelStyle}
                onChange={e => setForm({ ...form, travelStyle: e.target.value as any })}
                className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              >
                {STYLES.map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </select>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg" role="alert">{error}</div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-primary-700 disabled:opacity-50"
            >
              {loading ? 'Generating...' : 'Generate Itinerary'}
            </button>
          </form>
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">Runs entirely in your browser • No backend required</p>
      </div>
    </div>
  );
}
