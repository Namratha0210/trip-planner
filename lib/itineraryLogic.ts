import { activitiesData, hotelsData, transportData } from './mockData';

export interface TripPreferences {
  destination: string;
  days: number;
  budget: number;
  interests: string[];
  travelStyle: 'budget' | 'luxury' | 'adventure' | 'relaxed';
}

export interface Activity {
  id: string;
  name: string;
  type: string;
  category: string;
  duration: number;
  cost: number;
  location: string;
  description: string;
}

export interface Hotel {
  id: string;
  name: string;
  type: string;
  pricePerNight: number;
  rating: number;
  location: string;
  amenities: string[];
}

export interface DailyPlan {
  day: number;
  activities: Activity[];
  estimatedCost: number;
  explanation: string;
}

export interface ItineraryResponse {
  destination: string;
  days: number;
  budget: number;
  travelStyle: string;
  hotel: Hotel;
  dailyPlan: DailyPlan[];
  totalCost: number;
  budgetStatus: 'Within Budget' | 'Over Budget';
  overallExplanation: string;
}

function normalizeDestination(destination: string): string {
  const normalized = destination.trim().substring(0, 100);
  const destinations = ['Paris', 'Tokyo', 'New York', 'Rome'];
  const found = destinations.find(d => d.toLowerCase() === normalized.toLowerCase());
  return found || 'Paris';
}

function matchActivitiesByInterests(activities: Activity[], interests: string[]): Activity[] {
  if (!interests || interests.length === 0) return activities;
  const interestMap: Record<string, string[]> = {
    cultural: ['cultural', 'museum', 'landmark', 'temple', 'shrine', 'palace', 'ruins'],
    adventure: ['adventure', 'nature', 'bridge'],
    culinary: ['culinary', 'food', 'market'],
    entertainment: ['entertainment'],
    shopping: ['shopping'],
    relaxation: ['relaxation', 'park', 'cruise']
  };
  const matched = activities.filter(activity => {
    const cats = [activity.category, activity.type].map(c => c.toLowerCase());
    return interests.some(interest => {
      const terms = interestMap[interest.toLowerCase()] || [interest.toLowerCase()];
      return terms.some(t => cats.some(c => c.includes(t)));
    });
  });
  return matched.length > 0 ? matched : activities;
}

function selectHotel(hotels: Hotel[], travelStyle: string, dailyBudget: number): Hotel {
  if (!hotels || hotels.length === 0) {
    return { id: 'default', name: 'Hotel N/A', type: 'hotel', pricePerNight: 0, rating: 3, location: 'Unknown', amenities: [] };
  }
  const multipliers: Record<string, number> = { budget: 0.3, relaxed: 0.5, adventure: 0.4, luxury: 1 };
  const target = dailyBudget * (multipliers[travelStyle] ?? 0.5);
  let best = hotels[0];
  let minDiff = Math.abs((best.pricePerNight || 0) - target);
  for (const h of hotels) {
    const d = Math.abs((h.pricePerNight || 0) - target);
    if (d < minDiff) { minDiff = d; best = h; }
  }
  return { ...best, amenities: best.amenities || [] };
}

function distributeActivities(activities: Activity[], days: number, travelStyle: string): { day: number; activities: Activity[]; estimatedCost: number }[] {
  const plans: { day: number; activities: Activity[]; estimatedCost: number }[] = [];
  if (!activities || activities.length === 0) {
    for (let d = 1; d <= days; d++) plans.push({ day: d, activities: [], estimatedCost: 0 });
    return plans;
  }
  const sorted = [...activities].sort((a, b) => {
    const ca = a.cost ?? 0, cb = b.cost ?? 0;
    if (travelStyle === 'budget') return ca - cb;
    if (travelStyle === 'luxury') return cb - ca;
    return Math.random() - 0.5;
  });
  const perDay = Math.ceil(sorted.length / days);
  for (let d = 1; d <= days; d++) {
    const start = (d - 1) * perDay;
    const slice = sorted.slice(start, start + perDay);
    const cost = slice.reduce((s, a) => s + (a.cost ?? 0), 0);
    plans.push({ day: d, activities: slice, estimatedCost: cost });
  }
  return plans;
}

function generateExplanation(plan: { day: number; activities: Activity[]; estimatedCost: number }, travelStyle: string, interests: string[]): string {
  if (!plan.activities.length) return '';
  const locs = Array.from(new Set(plan.activities.map(a => a.location || 'Various')));
  let t = `Day ${plan.day}: `;
  t += locs.length === 1 ? `Focused on ${locs[0]} to minimize travel time. ` : `Visited ${locs.join(', ')}. `;
  if (interests?.length) t += `Activities match: ${interests.join(', ')}. `;
  if (travelStyle === 'budget') t += 'Prioritized free and low-cost options.';
  else if (travelStyle === 'luxury') t += 'Included premium experiences.';
  else if (travelStyle === 'adventure') t += 'Emphasized adventurous experiences.';
  else t += 'Balanced for a relaxed pace.';
  return t;
}

export function generateItinerary(prefs: TripPreferences): ItineraryResponse {
  const dest = normalizeDestination(prefs.destination);
  const style = prefs.travelStyle.toLowerCase();
  const interests = Array.isArray(prefs.interests) ? prefs.interests : [];

  const activities = activitiesData[dest] || activitiesData['Paris'];
  const hotels = hotelsData[dest] || hotelsData['Paris'];
  const transport = transportData[dest] || transportData['Paris'];

  const matched = matchActivitiesByInterests(activities, interests);
  const dailyBudget = prefs.budget / prefs.days;
  const hotel = selectHotel(hotels, style, dailyBudget);
  const hotelCost = hotel.pricePerNight * Math.max(0, prefs.days - 1);
  const rawPlans = distributeActivities(matched, prefs.days, style);

  const dailyPlan: DailyPlan[] = rawPlans.map(p => ({
    ...p,
    explanation: generateExplanation(p, style, interests)
  }));

  const activityCost = dailyPlan.reduce((s, p) => s + p.estimatedCost, 0);
  const transportCost = transport.dailyTransport * prefs.days + transport.airportTransfer;
  const totalCost = Math.round((hotelCost + activityCost + transportCost) * 100) / 100;
  const budgetStatus = totalCost <= prefs.budget ? 'Within Budget' : 'Over Budget';

  const overallExplanation = `Your ${prefs.days}-day trip to ${dest} is optimized for ${style} travel. ` +
    `Itinerary includes ${matched.length} activities. ` +
    `Accommodation: ${hotel.name} (${hotel.rating}-star). ` +
    `Total: $${totalCost.toFixed(2)} (Hotel: $${hotelCost.toFixed(2)}, Activities: $${activityCost.toFixed(2)}, Transport: $${transportCost.toFixed(2)}).`;

  return {
    destination: dest,
    days: prefs.days,
    budget: prefs.budget,
    travelStyle: style,
    hotel,
    dailyPlan,
    totalCost,
    budgetStatus,
    overallExplanation
  };
}
