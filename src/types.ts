export enum CongestionLabel {
  FREE_FLOW = 'free_flow',
  SLOW = 'slow',
  HEAVY = 'heavy',
  GRIDLOCK = 'gridlock',
}

export enum Tier {
  STARTER = 'STARTER',
  PRO = 'PRO',
  ENTERPRISE = 'ENTERPRISE',
}

export interface TrafficLocation {
  lat: number;
  lng: number;
  segment_id: string;
}

export interface TrafficPrediction {
  horizon_minutes: number;
  congestion_score: number; // 0-100
  congestion_label: CongestionLabel;
  predicted_speed_kmh: number;
  travel_time_minutes: number;
  confidence_low: number;
  confidence_high: number;
}

export interface TrafficIncident {
  type: string;
  severity: number; // 1-5
  location: string;
  eta_clear_minutes: number;
  description?: string;
}

export interface RecommendedRoute {
  route_id: string;
  eta_minutes: number;
  reason: string;
}

export interface TrafficApiResponse {
  request_id: string;
  timestamp: string;
  location: TrafficLocation;
  prediction: TrafficPrediction;
  incidents: TrafficIncident[];
  recommended_route: RecommendedRoute;
  data_freshness: 'real_time' | 'historical';
}

export interface HistoricalStat {
  time: string;
  delay: number;
  congestionIndex: number;
}
