/*
  # Travel Booking System Schema

  ## New Tables
  
  1. `trips`
    - `id` (uuid, primary key)
    - `title` (text) - Trip name
    - `description` (text) - Trip description
    - `location` (text) - Trip location
    - `country` (text) - Country
    - `image_url` (text) - Trip image
    - `price` (numeric) - Price per person
    - `duration_days` (integer) - Trip duration
    - `available_seats` (integer) - Available seats
    - `departure_date` (date) - Departure date
    - `created_at` (timestamptz)
    
  2. `bookings`
    - `id` (uuid, primary key)
    - `user_id` (uuid) - References auth.users
    - `trip_id` (uuid) - References trips
    - `seats_booked` (integer) - Number of seats
    - `total_price` (numeric) - Total booking price
    - `booking_date` (timestamptz)
    - `status` (text) - Booking status (confirmed, pending, cancelled)
    
  ## Security
  
  - Enable RLS on all tables
  - Users can view all trips
  - Users can only view their own bookings
  - Users can create their own bookings
*/

CREATE TABLE IF NOT EXISTS trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  location text NOT NULL,
  country text NOT NULL,
  image_url text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  duration_days integer NOT NULL DEFAULT 1,
  available_seats integer NOT NULL DEFAULT 0,
  departure_date date NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE trips ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view trips"
  ON trips FOR SELECT
  TO authenticated
  USING (true);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id),
  trip_id uuid NOT NULL REFERENCES trips(id),
  seats_booked integer NOT NULL DEFAULT 1,
  total_price numeric NOT NULL DEFAULT 0,
  booking_date timestamptz DEFAULT now(),
  status text NOT NULL DEFAULT 'confirmed'
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own bookings"
  ON bookings FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

INSERT INTO trips (title, description, location, country, image_url, price, duration_days, available_seats, departure_date) VALUES
('Yosemite Adventure', 'Experience the majestic beauty of Yosemite National Park with guided tours through giant sequoias and granite cliffs.', 'Yosemite National Park', 'United States', 'https://images.pexels.com/photos/933054/pexels-photo-933054.jpeg?auto=compress&cs=tinysrgb&w=1200', 899, 5, 20, '2025-06-15'),
('Grand Canyon Explorer', 'Discover the breathtaking views of the Grand Canyon with hiking trails and sunset viewpoints.', 'Grand Canyon', 'United States', 'https://images.pexels.com/photos/1770809/pexels-photo-1770809.jpeg?auto=compress&cs=tinysrgb&w=1200', 1299, 4, 15, '2025-07-01'),
('Yellowstone Expedition', 'Witness geysers, hot springs, and incredible wildlife in America''s first national park.', 'Yellowstone National Park', 'United States', 'https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg?auto=compress&cs=tinysrgb&w=1200', 1499, 6, 18, '2025-08-10'),
('Glacier Bay Journey', 'Cruise through pristine waters surrounded by towering glaciers and abundant marine life.', 'Glacier Bay', 'United States', 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=1200', 2199, 7, 12, '2025-09-05'),
('Rocky Mountain Escape', 'Trek through alpine meadows and crystal-clear lakes in the heart of the Rockies.', 'Rocky Mountain National Park', 'United States', 'https://images.pexels.com/photos/1761279/pexels-photo-1761279.jpeg?auto=compress&cs=tinysrgb&w=1200', 1099, 5, 25, '2025-06-20'),
('Zion Canyon Trek', 'Hike through dramatic red rock canyons and experience stunning desert landscapes.', 'Zion National Park', 'United States', 'https://images.pexels.com/photos/2662875/pexels-photo-2662875.jpeg?auto=compress&cs=tinysrgb&w=1200', 999, 4, 22, '2025-07-15');
