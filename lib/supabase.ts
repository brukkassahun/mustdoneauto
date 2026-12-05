import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Lazy init — only creates client when env vars are present
let _client: SupabaseClient | null = null;

export const supabase: SupabaseClient = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    if (!_client) {
      if (!supabaseUrl || !supabaseAnonKey) {
        // Return a no-op proxy that always resolves to null/empty
        // This allows the build to succeed without Supabase configured
        return new Proxy({}, {
          get: () => () => Promise.resolve({ data: null, error: null }),
        });
      }
      _client = createClient(supabaseUrl, supabaseAnonKey);
    }
    const val = (_client as any)[prop];
    return typeof val === "function" ? val.bind(_client) : val;
  },
});

export const isSupabaseConfigured = () => Boolean(supabaseUrl && supabaseAnonKey);

// Types
export interface Car {
  id: string;
  slug: string;
  make: string;
  model: string;
  year: number;
  price: number;
  currency: string;
  status: "available" | "sold" | "in_transit" | "reserved";
  mileage: number;
  transmission: string;
  fuel_type: string;
  color: string;
  body_type: string;
  engine_size: string;
  vin: string;
  description: string;
  features: string[];
  images: string[];
  thumbnail: string;
  video_url?: string;
  created_at: string;
}

export interface Order {
  id: string;
  car_id: string;
  client_name: string;
  client_country: string;
  status: "pending" | "paid" | "preparing_docs" | "exported" | "shipped" | "delivered";
  container_number: string;
  bl_number: string;
  shipping_line: string;
  eta: string;
  created_at: string;
  car?: Car;
}

export interface TrackingEvent {
  id: string;
  order_id: string;
  status: string;
  location: string;
  description: string;
  event_date: string;
}

export interface LoadingVideo {
  id: string;
  title: string;
  video_url: string;
  thumbnail: string;
  description: string;
  car_name: string;
  destination: string;
  created_at: string;
}
