import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TripCard } from './components/TripCard';
import { AuthModal } from './components/AuthModal';
import { BookingModal } from './components/BookingModal';
import { MyTrips } from './components/MyTrips';
import { Trip, supabase } from './lib/supabase';

function AppContent() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showMyTrips, setShowMyTrips] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .order('departure_date', { ascending: true });

    if (error) {
      console.error('Error loading trips:', error);
    } else {
      setTrips(data || []);
    }
  };

  const handleBookTrip = (trip: Trip) => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setSelectedTrip(trip);
    setShowBookingModal(true);
  };

  const handleExploreClick = () => {
    const exploreSection = document.getElementById('explore-section');
    if (exploreSection) {
      exploreSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Header
        onAuthClick={() => setShowAuthModal(true)}
        onBookingsClick={() => setShowMyTrips(true)}
        onExploreClick={handleExploreClick}
      />

      <Hero />

      <section id="explore-section" className="py-20 px-6 bg-slate-950">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-4">
              Explore Nationwide Adventures
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              Discover the most breathtaking destinations across the country. From majestic mountains
              to stunning canyons, your next adventure awaits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {trips.map((trip) => (
              <TripCard key={trip.id} trip={trip} onBook={handleBookTrip} />
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-black py-12 px-6">
        <div className="container mx-auto text-center">
          <p className="text-white/40 text-sm tracking-wide">
            © 2025 WanderNation. All rights reserved.
          </p>
        </div>
      </footer>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      <BookingModal
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        trip={selectedTrip}
      />
      <MyTrips isOpen={showMyTrips} onClose={() => setShowMyTrips(false)} />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
