export const activitiesData: Record<string, Array<{
  id: string;
  name: string;
  type: string;
  category: string;
  duration: number;
  cost: number;
  location: string;
  description: string;
}>> = {
  Paris: [
    { id: "paris-1", name: "Eiffel Tower Visit", type: "landmark", category: "cultural", duration: 3, cost: 25, location: "Champ de Mars", description: "Iconic iron lattice tower offering panoramic city views" },
    { id: "paris-2", name: "Louvre Museum", type: "museum", category: "cultural", duration: 4, cost: 17, location: "Rue de Rivoli", description: "World's largest art museum, home to the Mona Lisa" },
    { id: "paris-3", name: "Seine River Cruise", type: "cruise", category: "relaxation", duration: 2, cost: 15, location: "Seine River", description: "Scenic boat tour along the Seine River" },
    { id: "paris-4", name: "Notre-Dame Cathedral", type: "landmark", category: "cultural", duration: 1, cost: 0, location: "Île de la Cité", description: "Historic Gothic cathedral" },
    { id: "paris-5", name: "Montmartre & Sacré-Cœur", type: "neighborhood", category: "cultural", duration: 3, cost: 0, location: "Montmartre", description: "Artistic hilltop neighborhood with stunning views" },
    { id: "paris-6", name: "Versailles Palace Day Trip", type: "palace", category: "cultural", duration: 6, cost: 20, location: "Versailles", description: "Opulent royal palace and gardens" },
    { id: "paris-7", name: "Paris Food Tour", type: "food", category: "culinary", duration: 3, cost: 85, location: "Various", description: "Guided tour of Parisian cuisine and markets" },
    { id: "paris-8", name: "Arc de Triomphe", type: "landmark", category: "cultural", duration: 1, cost: 13, location: "Champs-Élysées", description: "Monumental arch with city views" }
  ],
  Tokyo: [
    { id: "tokyo-1", name: "Senso-ji Temple", type: "temple", category: "cultural", duration: 2, cost: 0, location: "Asakusa", description: "Tokyo's oldest temple in historic Asakusa district" },
    { id: "tokyo-2", name: "Shibuya Crossing", type: "landmark", category: "cultural", duration: 1, cost: 0, location: "Shibuya", description: "World's busiest pedestrian crossing" },
    { id: "tokyo-3", name: "Tokyo Skytree", type: "tower", category: "cultural", duration: 2, cost: 18, location: "Sumida", description: "Tallest tower in Japan with observation decks" },
    { id: "tokyo-4", name: "Tsukiji Outer Market", type: "market", category: "culinary", duration: 2, cost: 30, location: "Tsukiji", description: "Fresh seafood and traditional Japanese food" },
    { id: "tokyo-5", name: "Meiji Shrine", type: "shrine", category: "cultural", duration: 2, cost: 0, location: "Shibuya", description: "Peaceful Shinto shrine surrounded by forest" },
    { id: "tokyo-6", name: "Robot Restaurant Show", type: "entertainment", category: "entertainment", duration: 2, cost: 60, location: "Shinjuku", description: "Unique futuristic entertainment show" },
    { id: "tokyo-7", name: "Harajuku Shopping", type: "shopping", category: "shopping", duration: 3, cost: 50, location: "Harajuku", description: "Fashion-forward district with unique boutiques" },
    { id: "tokyo-8", name: "Mount Fuji Day Trip", type: "nature", category: "adventure", duration: 8, cost: 120, location: "Fuji Five Lakes", description: "Scenic day trip to Japan's iconic mountain" }
  ],
  "New York": [
    { id: "ny-1", name: "Statue of Liberty & Ellis Island", type: "landmark", category: "cultural", duration: 4, cost: 24, location: "Manhattan", description: "Iconic symbol of freedom and immigration history" },
    { id: "ny-2", name: "Central Park", type: "park", category: "relaxation", duration: 3, cost: 0, location: "Manhattan", description: "843-acre urban park in the heart of Manhattan" },
    { id: "ny-3", name: "Metropolitan Museum of Art", type: "museum", category: "cultural", duration: 4, cost: 30, location: "Upper East Side", description: "One of the world's largest art museums" },
    { id: "ny-4", name: "Times Square", type: "landmark", category: "cultural", duration: 1, cost: 0, location: "Midtown", description: "Famous commercial intersection and entertainment hub" },
    { id: "ny-5", name: "Brooklyn Bridge Walk", type: "bridge", category: "adventure", duration: 2, cost: 0, location: "Brooklyn/Manhattan", description: "Historic suspension bridge with stunning skyline views" },
    { id: "ny-6", name: "Broadway Show", type: "entertainment", category: "entertainment", duration: 3, cost: 120, location: "Theater District", description: "World-class theatrical performance" },
    { id: "ny-7", name: "High Line Park", type: "park", category: "relaxation", duration: 2, cost: 0, location: "Chelsea", description: "Elevated linear park built on former railway" },
    { id: "ny-8", name: "9/11 Memorial & Museum", type: "museum", category: "cultural", duration: 3, cost: 28, location: "Lower Manhattan", description: "Memorial and museum honoring 9/11 victims" }
  ],
  Rome: [
    { id: "rome-1", name: "Colosseum", type: "landmark", category: "cultural", duration: 3, cost: 18, location: "Colosseo", description: "Ancient Roman amphitheater, symbol of Imperial Rome" },
    { id: "rome-2", name: "Vatican Museums & Sistine Chapel", type: "museum", category: "cultural", duration: 4, cost: 21, location: "Vatican City", description: "Renaissance art including Michelangelo's ceiling" },
    { id: "rome-3", name: "Trevi Fountain", type: "fountain", category: "cultural", duration: 1, cost: 0, location: "Trevi", description: "Baroque fountain, famous for coin tossing tradition" },
    { id: "rome-4", name: "Pantheon", type: "temple", category: "cultural", duration: 1, cost: 0, location: "Piazza della Rotonda", description: "Best-preserved ancient Roman building" },
    { id: "rome-5", name: "Roman Forum", type: "ruins", category: "cultural", duration: 2, cost: 18, location: "Foro Romano", description: "Ancient Roman government center ruins" },
    { id: "rome-6", name: "Spanish Steps", type: "landmark", category: "cultural", duration: 1, cost: 0, location: "Piazza di Spagna", description: "Famous staircase with Trinità dei Monti church" },
    { id: "rome-7", name: "Trastevere Food Tour", type: "food", category: "culinary", duration: 3, cost: 75, location: "Trastevere", description: "Authentic Italian cuisine in historic neighborhood" },
    { id: "rome-8", name: "Villa Borghese Gardens", type: "park", category: "relaxation", duration: 2, cost: 0, location: "Pincio", description: "Beautiful public park with museums and lake" }
  ]
};

export const hotelsData: Record<string, Array<{ id: string; name: string; type: string; pricePerNight: number; rating: number; location: string; amenities: string[] }>> = {
  Paris: [
    { id: "paris-hotel-1", name: "Budget Hostel Central", type: "hostel", pricePerNight: 35, rating: 3, location: "Marais", amenities: ["WiFi", "Breakfast"] },
    { id: "paris-hotel-2", name: "Comfort Inn Paris", type: "hotel", pricePerNight: 85, rating: 4, location: "Latin Quarter", amenities: ["WiFi", "Breakfast", "AC"] },
    { id: "paris-hotel-3", name: "Luxury Palace Hotel", type: "hotel", pricePerNight: 350, rating: 5, location: "Champs-Élysées", amenities: ["WiFi", "Breakfast", "Spa", "Concierge", "Pool"] }
  ],
  Tokyo: [
    { id: "tokyo-hotel-1", name: "Capsule Hotel Experience", type: "capsule", pricePerNight: 30, rating: 3, location: "Shibuya", amenities: ["WiFi", "Shared Bath"] },
    { id: "tokyo-hotel-2", name: "Business Hotel Tokyo", type: "hotel", pricePerNight: 90, rating: 4, location: "Shinjuku", amenities: ["WiFi", "Breakfast", "AC"] },
    { id: "tokyo-hotel-3", name: "5-Star Luxury Resort", type: "hotel", pricePerNight: 400, rating: 5, location: "Ginza", amenities: ["WiFi", "Breakfast", "Spa", "Concierge", "Pool", "Restaurant"] }
  ],
  "New York": [
    { id: "ny-hotel-1", name: "Budget Hostel Manhattan", type: "hostel", pricePerNight: 45, rating: 3, location: "Upper West Side", amenities: ["WiFi", "Shared Kitchen"] },
    { id: "ny-hotel-2", name: "Midtown Comfort Hotel", type: "hotel", pricePerNight: 150, rating: 4, location: "Midtown", amenities: ["WiFi", "Breakfast", "AC", "Gym"] },
    { id: "ny-hotel-3", name: "Luxury Manhattan Suite", type: "hotel", pricePerNight: 500, rating: 5, location: "Central Park", amenities: ["WiFi", "Breakfast", "Spa", "Concierge", "Pool", "Room Service"] }
  ],
  Rome: [
    { id: "rome-hotel-1", name: "Budget B&B Centro", type: "bedbreakfast", pricePerNight: 40, rating: 3, location: "Trastevere", amenities: ["WiFi", "Breakfast"] },
    { id: "rome-hotel-2", name: "Historic Center Hotel", type: "hotel", pricePerNight: 100, rating: 4, location: "Piazza Navona", amenities: ["WiFi", "Breakfast", "AC"] },
    { id: "rome-hotel-3", name: "Grand Luxury Palace", type: "hotel", pricePerNight: 380, rating: 5, location: "Via Veneto", amenities: ["WiFi", "Breakfast", "Spa", "Concierge", "Pool", "Fine Dining"] }
  ]
};

export const transportData: Record<string, { dailyTransport: number; airportTransfer: number }> = {
  Paris: { dailyTransport: 12, airportTransfer: 35 },
  Tokyo: { dailyTransport: 15, airportTransfer: 25 },
  "New York": { dailyTransport: 11, airportTransfer: 50 },
  Rome: { dailyTransport: 7, airportTransfer: 15 }
};
