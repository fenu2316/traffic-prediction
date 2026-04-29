import { 
  TrafficApiResponse, 
  CongestionLabel, 
  HistoricalStat, 
  Tier,
  TrafficLocation,
  TrafficPrediction,
  TrafficIncident,
  RecommendedRoute
} from "../types";

const SEGMENTS = ["Broadway", "5th Avenue", "FDR Drive", "Queensboro Bridge", "Lincoln Tunnel", "I-95 South", "MG Road", "Cyber City Highway"];

function getRandomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMockTrafficData(segmentId?: string): TrafficApiResponse {
  const chosenSegment = segmentId || SEGMENTS[getRandomInt(0, SEGMENTS.length - 1)];
  const score = getRandomInt(0, 100);
  
  let label = CongestionLabel.FREE_FLOW;
  if (score > 80) label = CongestionLabel.GRIDLOCK;
  else if (score > 60) label = CongestionLabel.HEAVY;
  else if (score > 30) label = CongestionLabel.SLOW;

  const speed = label === CongestionLabel.FREE_FLOW ? 80 : label === CongestionLabel.SLOW ? 45 : label === CongestionLabel.HEAVY ? 20 : 5;
  const travelTime = (100 / speed) * 5; // pseudo calculation

  return {
    request_id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
    location: {
      lat: 40.7128 + (Math.random() - 0.5) * 0.1,
      lng: -74.0060 + (Math.random() - 0.5) * 0.1,
      segment_id: chosenSegment
    },
    prediction: {
      horizon_minutes: 30,
      congestion_score: score,
      congestion_label: label,
      predicted_speed_kmh: speed,
      travel_time_minutes: Math.round(travelTime * 10) / 10,
      confidence_low: Math.max(0, travelTime - 2),
      confidence_high: travelTime + 3
    },
    incidents: score > 70 ? [
      {
        type: "Accident",
        severity: 4,
        location: chosenSegment,
        eta_clear_minutes: 45,
        description: "Three-vehicle collision in middle lanes."
      }
    ] : [],
    recommended_route: {
      route_id: "ALT-" + getRandomInt(100, 999),
      eta_minutes: Math.max(1, Math.round(travelTime * 0.8)),
      reason: label === CongestionLabel.GRIDLOCK ? "Avoiding crash on " + chosenSegment : "Taking bypass to avoid rush hour buildup"
    },
    data_freshness: 'real_time'
  };
}

export function generateHistoricalStats(): HistoricalStat[] {
  const stats: HistoricalStat[] = [];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  hours.forEach(h => {
    // Simulate rush hours at 8am and 6pm
    const isRush = (h >= 7 && h <= 9) || (h >= 17 && h <= 19);
    stats.push({
      time: `${h}:00`,
      delay: isRush ? getRandomInt(15, 30) : getRandomInt(2, 10),
      congestionIndex: isRush ? getRandomInt(60, 90) : getRandomInt(10, 40)
    });
  });
  
  return stats;
}

export const TIERS_INFO = {
  [Tier.STARTER]: {
    name: "Starter",
    price: "$0",
    features: ["Real-time basic metrics", "0-30 min horizons", "1k API calls/mo"],
    color: "bg-blue-500"
  },
  [Tier.PRO]: {
    name: "Business Pro",
    price: "$499/mo",
    features: ["Medium-term (12hr) forecasting", "Fleet route optimization", "Incident webhooks", "100k calls/mo", "99.5% SLA"],
    color: "bg-indigo-600"
  },
  [Tier.ENTERPRISE]: {
    name: "Enterprise X",
    price: "Custom",
    features: ["Full 24hr forecasting", "Model fine-tuning", "Analytics dashboard", "Unlimited usage", "99.9% SLA", "24/7 Support"],
    color: "bg-zinc-900"
  }
};
