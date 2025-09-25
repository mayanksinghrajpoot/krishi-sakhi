export const diaryEntries = [
  {
    id: '1',
    date: '2024-07-20',
    title: 'Soil Preparation for Wheat',
    content: 'Completed the first round of ploughing. The soil moisture seems adequate. Added 5 tons of organic manure to enrich the soil before sowing.',
    tags: ['Preparation', 'Wheat'],
    author: { name: 'Ramesh Kumar', avatar: 'https://picsum.photos/seed/user2/40/40', avatarHint: 'man portrait' },
    image: 'https://picsum.photos/seed/soil/400/250',
    imageHint: 'ploughed field',
  },
  {
    id: '2',
    date: '2024-07-18',
    title: 'Pest Scouting in Cotton Field',
    content: 'Found a minor infestation of aphids on the cotton plants in the west plot. Applied a neem oil solution as a preliminary organic measure. Will monitor for the next 48 hours.',
    tags: ['Pest Control', 'Cotton'],
    author: { name: 'Sunita Sharma', avatar: 'https://picsum.photos/seed/user1/40/40', avatarHint: 'woman portrait' },
    image: 'https://picsum.photos/seed/cotton/400/250',
    imageHint: 'cotton plant',
  },
  {
    id: '3',
    date: '2024-07-15',
    title: 'Irrigation of Sugarcane Crop',
    content: 'Irrigated the east field for 3 hours using the drip system. Weather was clear and sunny, so evaporation rates were high. The soil has reached good saturation.',
    tags: ['Irrigation', 'Sugarcane'],
    author: { name: 'Ramesh Kumar', avatar: 'https://picsum.photos/seed/user2/40/40', avatarHint: 'man portrait' },
    image: 'https://picsum.photos/seed/sugarcane/400/250',
    imageHint: 'sugarcane field',
  },
  {
    id: '4',
    date: '2024-07-12',
    title: 'Fertilizer Application for Maize',
    content: "Applied NPK fertilizer (12-32-16) to the young maize plants. Growth seems to be on track, with healthy green leaves and strong stalks. Next application in 3 weeks.",
    tags: ['Fertilizer', 'Maize'],
    author: { name: 'Sunita Sharma', avatar: 'https://picsum.photos/seed/user1/40/40', avatarHint: 'woman portrait' },
    image: 'https://picsum.photos/seed/maize/400/250',
    imageHint: 'maize crop',
  },
];

export const weatherData = {
  location: 'Thruvananthapuram, Kerala',
  current: {
    temp: 32,
    condition: 'Cloudy',
    humidity: 75,
    windSpeed: 15,
  },
  forecast: [
    { date: '2024-07-22', day: 'Mon', temp: 31, condition: 'Rainy' },
    { date: '2024-07-23', day: 'Tue', temp: 30, condition: 'Rainy' },
    { date: '2024-07-24', day: 'Wed', temp: 33, condition: 'Cloudy' },
    { date: '2024-07-25', day: 'Thu', temp: 34, condition: 'Sunny' },
    { date: '2024-07-26', day: 'Fri', temp: 32, condition: 'Cloudy' },
    { date: '2024-07-27', day: 'Sat', temp: 33, condition: 'Sunny' },
    { date: '2024-07-28', day: 'Sun', temp: 31, condition: 'Cloudy' },
  ],
};

export const crops = [
  "Wheat", "Rice", "Maize", "Cotton", "Sugarcane", "Soybean", "Potato", "Tomato", "Onion", "Mango"
];

export const soilTypes = [
  "Alluvial", "Black", "Red", "Laterite", "Arid", "Forest"
];
