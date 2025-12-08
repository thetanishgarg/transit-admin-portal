// Mock Data for NextStop Admin Portal
// This file contains all the static data used to demonstrate the UI

// ============ BUSES ============
export const mockBuses = [
  {
    bus_id: "PB-001",
    route_id: "R-001",
    route_name: "Jalandhar → Amritsar Express",
    lat: 31.3260,
    lng: 75.5762,
    passenger_load_pct: 72,
    speed_kmph: 45,
    current_stop: "Phagwara Bus Stand",
    next_stop: "Kartarpur",
    eta_minutes: 12,
    last_update: new Date().toISOString(),
    load_category: "medium",
  },
  {
    bus_id: "PB-002",
    route_id: "R-002",
    route_name: "Ludhiana → Chandigarh Deluxe",
    lat: 30.7046,
    lng: 76.7179,
    passenger_load_pct: 89,
    speed_kmph: 52,
    current_stop: "Kharar",
    next_stop: "Mohali Phase 7",
    eta_minutes: 8,
    last_update: new Date().toISOString(),
    load_category: "high",
  },
  {
    bus_id: "PB-003",
    route_id: "R-001",
    route_name: "Jalandhar → Amritsar Express",
    lat: 31.4685,
    lng: 75.3726,
    passenger_load_pct: 45,
    speed_kmph: 38,
    current_stop: "Kapurthala",
    next_stop: "Beas",
    eta_minutes: 22,
    last_update: new Date().toISOString(),
    load_category: "low",
  },
  {
    bus_id: "PB-004",
    route_id: "R-003",
    route_name: "Patiala → Bathinda Local",
    lat: 30.3398,
    lng: 76.3869,
    passenger_load_pct: 95,
    speed_kmph: 0,
    current_stop: "Sangrur Bus Station",
    next_stop: "Barnala",
    eta_minutes: 35,
    last_update: new Date().toISOString(),
    load_category: "high",
  },
  {
    bus_id: "PB-005",
    route_id: "R-004",
    route_name: "Amritsar → Pathankot Hill",
    lat: 31.6340,
    lng: 74.8723,
    passenger_load_pct: 62,
    speed_kmph: 55,
    current_stop: "Golden Temple Road",
    next_stop: "Batala",
    eta_minutes: 15,
    last_update: new Date().toISOString(),
    load_category: "medium",
  },
  {
    bus_id: "PB-006",
    route_id: "R-002",
    route_name: "Ludhiana → Chandigarh Deluxe",
    lat: 30.9010,
    lng: 75.8573,
    passenger_load_pct: 78,
    speed_kmph: 48,
    current_stop: "Ludhiana Central",
    next_stop: "Samrala",
    eta_minutes: 20,
    last_update: new Date().toISOString(),
    load_category: "medium",
  },
  {
    bus_id: "PB-007",
    route_id: "R-005",
    route_name: "Mohali → Ropar Express",
    lat: 30.7046,
    lng: 76.7179,
    passenger_load_pct: 55,
    speed_kmph: 42,
    current_stop: "Phase 8",
    next_stop: "Kurali",
    eta_minutes: 18,
    last_update: new Date().toISOString(),
    load_category: "low",
  },
  {
    bus_id: "PB-008",
    route_id: "R-003",
    route_name: "Patiala → Bathinda Local",
    lat: 29.9456,
    lng: 76.4081,
    passenger_load_pct: 33,
    speed_kmph: 60,
    current_stop: "Patiala Main",
    next_stop: "Rajpura",
    eta_minutes: 25,
    last_update: new Date().toISOString(),
    load_category: "low",
  },
];

// ============ ROUTES ============
export const mockRoutes = [
  {
    route_id: "R-001",
    name: "Jalandhar → Amritsar Express",
    start_point: "Jalandhar",
    end_point: "Amritsar",
    stops: [
      { name: "Jalandhar Bus Stand", lat: 31.3260, lng: 75.5762, sequence: 1 },
      { name: "Phagwara", lat: 31.2241, lng: 75.7707, sequence: 2 },
      { name: "Kapurthala", lat: 31.3809, lng: 75.3823, sequence: 3 },
      { name: "Beas", lat: 31.5179, lng: 75.1720, sequence: 4 },
      { name: "Amritsar Central", lat: 31.6340, lng: 74.8723, sequence: 5 },
    ],
    distance_km: 74,
    avg_duration: "1h 45m",
    daily_passengers: 2400,
    peak_occupancy: 145,
    status: "optimal",
  },
  {
    route_id: "R-002",
    name: "Ludhiana → Chandigarh Deluxe",
    start_point: "Ludhiana",
    end_point: "Chandigarh",
    stops: [
      { name: "Ludhiana Central", lat: 30.9010, lng: 75.8573, sequence: 1 },
      { name: "Samrala", lat: 30.8370, lng: 76.1875, sequence: 2 },
      { name: "Kharar", lat: 30.7466, lng: 76.6459, sequence: 3 },
      { name: "Mohali Phase 7", lat: 30.7046, lng: 76.7179, sequence: 4 },
      { name: "Chandigarh ISBT", lat: 30.7333, lng: 76.7794, sequence: 5 },
    ],
    distance_km: 98,
    avg_duration: "2h 15m",
    daily_passengers: 3200,
    peak_occupancy: 162,
    status: "overcrowded",
  },
  {
    route_id: "R-003",
    name: "Patiala → Bathinda Local",
    start_point: "Patiala",
    end_point: "Bathinda",
    stops: [
      { name: "Patiala Main", lat: 30.3398, lng: 76.3869, sequence: 1 },
      { name: "Rajpura", lat: 30.4740, lng: 76.5905, sequence: 2 },
      { name: "Sangrur", lat: 30.2330, lng: 75.8411, sequence: 3 },
      { name: "Barnala", lat: 30.3816, lng: 75.5478, sequence: 4 },
      { name: "Bathinda Central", lat: 30.2070, lng: 74.9450, sequence: 5 },
    ],
    distance_km: 135,
    avg_duration: "3h 00m",
    daily_passengers: 1800,
    peak_occupancy: 112,
    status: "good",
  },
  {
    route_id: "R-004",
    name: "Amritsar → Pathankot Hill",
    start_point: "Amritsar",
    end_point: "Pathankot",
    stops: [
      { name: "Golden Temple Road", lat: 31.6340, lng: 74.8723, sequence: 1 },
      { name: "Batala", lat: 31.8185, lng: 75.2028, sequence: 2 },
      { name: "Qadian", lat: 31.8197, lng: 75.3769, sequence: 3 },
      { name: "Gurdaspur", lat: 32.0400, lng: 75.4000, sequence: 4 },
      { name: "Pathankot", lat: 32.2746, lng: 75.6421, sequence: 5 },
    ],
    distance_km: 107,
    avg_duration: "2h 30m",
    daily_passengers: 1500,
    peak_occupancy: 98,
    status: "optimal",
  },
  {
    route_id: "R-005",
    name: "Mohali → Ropar Express",
    start_point: "Mohali",
    end_point: "Ropar",
    stops: [
      { name: "Phase 8", lat: 30.7046, lng: 76.7179, sequence: 1 },
      { name: "Kurali", lat: 30.9027, lng: 76.5144, sequence: 2 },
      { name: "Morinda", lat: 30.7895, lng: 76.4996, sequence: 3 },
      { name: "Ropar", lat: 31.0442, lng: 76.5336, sequence: 4 },
    ],
    distance_km: 45,
    avg_duration: "1h 00m",
    daily_passengers: 950,
    peak_occupancy: 85,
    status: "optimal",
  },
];

// ============ DRIVERS ============
export const mockDrivers = [
  {
    driver_id: "DRV-001",
    name: "Harpreet Singh",
    phone: "+91 98765 43210",
    license_no: "PB-1234567890",
    status: "On Duty",
    current_bus: "PB-001",
  },
  {
    driver_id: "DRV-002",
    name: "Rajinder Kumar",
    phone: "+91 98765 43211",
    license_no: "PB-1234567891",
    status: "On Duty",
    current_bus: "PB-002",
  },
  {
    driver_id: "DRV-003",
    name: "Amandeep Kaur",
    phone: "+91 98765 43212",
    license_no: "PB-1234567892",
    status: "Off Duty",
    current_bus: null,
  },
  {
    driver_id: "DRV-004",
    name: "Gurpreet Singh",
    phone: "+91 98765 43213",
    license_no: "PB-1234567893",
    status: "On Duty",
    current_bus: "PB-003",
  },
  {
    driver_id: "DRV-005",
    name: "Balwinder Kaur",
    phone: "+91 98765 43214",
    license_no: "PB-1234567894",
    status: "Off Duty",
    current_bus: null,
  },
];

// ============ CONDUCTORS ============
export const mockConductors = [
  {
    conductor_id: "CON-001",
    name: "Sukhwinder Singh",
    phone: "+91 87654 32100",
    license_no: "CON-PB-001",
    status: "On Duty",
    current_bus: "PB-001",
  },
  {
    conductor_id: "CON-002",
    name: "Manjit Kaur",
    phone: "+91 87654 32101",
    license_no: "CON-PB-002",
    status: "On Duty",
    current_bus: "PB-002",
  },
  {
    conductor_id: "CON-003",
    name: "Jaspreet Singh",
    phone: "+91 87654 32102",
    license_no: "CON-PB-003",
    status: "Off Duty",
    current_bus: null,
  },
  {
    conductor_id: "CON-004",
    name: "Paramjit Kaur",
    phone: "+91 87654 32103",
    license_no: "CON-PB-004",
    status: "On Duty",
    current_bus: "PB-003",
  },
];

// ============ FLEET BUSES ============
export const mockFleetBuses = [
  {
    bus_id: "PB-001",
    type: "AC Deluxe",
    capacity: 50,
    status: "active",
    last_seen: new Date().toISOString(),
  },
  {
    bus_id: "PB-002",
    type: "Super Deluxe",
    capacity: 45,
    status: "active",
    last_seen: new Date().toISOString(),
  },
  {
    bus_id: "PB-003",
    type: "Ordinary",
    capacity: 55,
    status: "active",
    last_seen: new Date().toISOString(),
  },
  {
    bus_id: "PB-004",
    type: "AC Deluxe",
    capacity: 50,
    status: "maintenance",
    last_seen: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    bus_id: "PB-005",
    type: "Super Deluxe",
    capacity: 45,
    status: "active",
    last_seen: new Date().toISOString(),
  },
  {
    bus_id: "PB-006",
    type: "Ordinary",
    capacity: 60,
    status: "active",
    last_seen: new Date().toISOString(),
  },
  {
    bus_id: "PB-007",
    type: "AC Deluxe",
    capacity: 50,
    status: "inactive",
    last_seen: new Date(Date.now() - 172800000).toISOString(),
  },
  {
    bus_id: "PB-008",
    type: "Ordinary",
    capacity: 55,
    status: "active",
    last_seen: new Date().toISOString(),
  },
];

// ============ ANALYTICS ============
export const mockRealtimeAnalytics = {
  active_buses: 8,
  avg_speed_kmph: 47.5,
  crowding_breakdown: {
    low: 3,
    medium: 3,
    high: 2,
  },
  total_passengers_today: 4250,
};

export const mockTicketAnalytics = {
  search_criteria: {
    boarding_stop: null,
    destination_stop: null,
    start_date: null,
    end_date: null,
  },
  combined_totals: {
    total_buses: 8,
    total_trips: 45,
    total_tickets: 1250,
    unique_seats_occupied: 980,
    total_revenue: 156000,
    avg_fare: 124.8,
  },
  buses: [
    {
      bus_id: "PB-001",
      route_id: "R-001",
      total_trips: 8,
      total_tickets: 245,
      seats_occupied: 195,
      total_revenue: 29400,
      avg_fare: 120,
    },
    {
      bus_id: "PB-002",
      route_id: "R-002",
      total_trips: 7,
      total_tickets: 312,
      seats_occupied: 250,
      total_revenue: 43680,
      avg_fare: 140,
    },
    {
      bus_id: "PB-003",
      route_id: "R-001",
      total_trips: 6,
      total_tickets: 180,
      seats_occupied: 145,
      total_revenue: 21600,
      avg_fare: 120,
    },
    {
      bus_id: "PB-004",
      route_id: "R-003",
      total_trips: 5,
      total_tickets: 125,
      seats_occupied: 100,
      total_revenue: 11250,
      avg_fare: 90,
    },
    {
      bus_id: "PB-005",
      route_id: "R-004",
      total_trips: 6,
      total_tickets: 156,
      seats_occupied: 125,
      total_revenue: 17160,
      avg_fare: 110,
    },
    {
      bus_id: "PB-006",
      route_id: "R-002",
      total_trips: 5,
      total_tickets: 98,
      seats_occupied: 78,
      total_revenue: 13720,
      avg_fare: 140,
    },
  ],
};

export const mockRoutePerformance = [
  {
    name: "Jalandhar → Amritsar Express",
    daily_passengers: 2400,
    efficiency: 92,
    revenue: 288000,
  },
  {
    name: "Ludhiana → Chandigarh Deluxe",
    daily_passengers: 3200,
    efficiency: 78,
    revenue: 448000,
  },
  {
    name: "Patiala → Bathinda Local",
    daily_passengers: 1800,
    efficiency: 85,
    revenue: 162000,
  },
  {
    name: "Amritsar → Pathankot Hill",
    daily_passengers: 1500,
    efficiency: 88,
    revenue: 165000,
  },
  {
    name: "Mohali → Ropar Express",
    daily_passengers: 950,
    efficiency: 95,
    revenue: 76000,
  },
];

// ============ BUS TRACKING DETAIL ============
export const getMockBusTrackingData = (busId) => {
  const bus = mockBuses.find((b) => b.bus_id === busId);
  if (!bus) return null;

  const route = mockRoutes.find((r) => r.route_id === bus.route_id);
  if (!route) return null;

  const currentStopIndex = route.stops.findIndex(
    (s) => s.name === bus.current_stop
  );

  return {
    bus_id: bus.bus_id,
    route_name: bus.route_name,
    passenger_load_pct: bus.passenger_load_pct,
    current_location: {
      lat: bus.lat,
      lng: bus.lng,
      speed_kmph: bus.speed_kmph,
    },
    stop_timeline: route.stops.map((stop, idx) => ({
      name: stop.name,
      status:
        idx < currentStopIndex
          ? "passed"
          : idx === currentStopIndex
            ? "current"
            : "upcoming",
      eta_minutes: idx > currentStopIndex ? (idx - currentStopIndex) * 10 : null,
    })),
  };
};

// ============ DEMAND ANALYSIS ============
// Generate time slots from 06:00 to 22:00 in 30-minute intervals
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 6; hour <= 22; hour++) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`);
    if (hour < 22) {
      slots.push(`${hour.toString().padStart(2, "0")}:30`);
    }
  }
  return slots;
};

// Generate realistic demand patterns with morning and evening peaks
const generateDemandPattern = (basePassengers, capacity, routeType) => {
  const timeSlots = generateTimeSlots();

  // Peak multipliers based on time of day
  const getTimeMultiplier = (time) => {
    const hour = parseInt(time.split(":")[0]);
    // Morning peak: 7:30 - 9:30
    if (hour >= 7 && hour <= 9) return 1.8 + Math.random() * 0.4;
    // Evening peak: 17:00 - 19:30
    if (hour >= 17 && hour <= 19) return 1.6 + Math.random() * 0.4;
    // Lunch time: 12:00 - 14:00
    if (hour >= 12 && hour <= 14) return 1.2 + Math.random() * 0.2;
    // Off-peak morning: 10:00 - 11:30
    if (hour >= 10 && hour <= 11) return 0.8 + Math.random() * 0.2;
    // Off-peak afternoon: 14:30 - 16:30
    if (hour >= 14 && hour <= 16) return 0.7 + Math.random() * 0.2;
    // Early morning and late evening
    return 0.4 + Math.random() * 0.2;
  };

  return timeSlots.map((time) => {
    const multiplier = getTimeMultiplier(time);
    const passengers = Math.round(basePassengers * multiplier + (Math.random() - 0.5) * 20);
    const requiredBuses = Math.ceil(passengers / capacity);

    return {
      time,
      passengers: Math.max(0, passengers),
      capacity,
      requiredBuses: Math.max(1, requiredBuses),
    };
  });
};

// Demand data for each route
export const mockDemandAnalysis = {
  "R-001": {
    routeId: "R-001",
    routeName: "Jalandhar → Amritsar Express",
    capacity: 50,
    data: generateDemandPattern(80, 50, "express"),
  },
  "R-002": {
    routeId: "R-002",
    routeName: "Ludhiana → Chandigarh Deluxe",
    capacity: 45,
    data: generateDemandPattern(110, 45, "deluxe"),
  },
  "R-003": {
    routeId: "R-003",
    routeName: "Patiala → Bathinda Local",
    capacity: 55,
    data: generateDemandPattern(60, 55, "local"),
  },
  "R-004": {
    routeId: "R-004",
    routeName: "Amritsar → Pathankot Hill",
    capacity: 50,
    data: generateDemandPattern(50, 50, "hill"),
  },
  "R-005": {
    routeId: "R-005",
    routeName: "Mohali → Ropar Express",
    capacity: 45,
    data: generateDemandPattern(35, 45, "express"),
  },
};

/**
 * Get demand analysis data for a specific route
 * This function is designed to be easily replaced with an API call
 * @param {string} routeId - The route ID to fetch data for
 * @param {Object} options - Optional filters
 * @param {Date} options.startDate - Start date filter
 * @param {Date} options.endDate - End date filter
 * @returns {Promise<{routeId: string, routeName: string, capacity: number, data: Array<{time: string, passengers: number, capacity: number, requiredBuses: number}>}>}
 */
export const fetchDemandAnalysisData = async (routeId, options = {}) => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  const routeData = mockDemandAnalysis[routeId];
  if (!routeData) {
    return null;
  }

  // In the future, this would filter by date range from the API
  // For now, we just return the mock data
  return {
    routeId: routeData.routeId,
    routeName: routeData.routeName,
    capacity: routeData.capacity,
    data: routeData.data,
  };
};
