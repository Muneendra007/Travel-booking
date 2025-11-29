import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Trip {
  id: string;
  title: string;
  description: string;
  location: string;
  country: string;
  image_url: string;
  price: number;
  duration_days: number;
  available_seats: number;
  departure_date: string;
  created_at: string;
}

export interface Booking {
  id: string;
  user_id: string;
  trip_id: string;
  seats_booked: number;
  total_price: number;
  booking_date: string;
  status: string;
}
