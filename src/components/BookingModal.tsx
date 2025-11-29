import { useState } from 'react';
import { X, Calendar, Users, DollarSign } from 'lucide-react';
import { Trip, supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  trip: Trip | null;
}

export function BookingModal({ isOpen, onClose, trip }: BookingModalProps) {
  const [seats, setSeats] = useState(1);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();

  if (!isOpen || !trip) return null;

  const totalPrice = trip.price * seats;

  const handleBooking = async () => {
    if (!user) {
      alert('Please sign in to book a trip');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('bookings').insert({
        user_id: user.id,
        trip_id: trip.id,
        seats_booked: seats,
        total_price: totalPrice,
        status: 'confirmed',
      });

      if (error) throw error;

      alert('Booking confirmed! Check "My Trips" to view your bookings.');
      onClose();
    } catch (err) {
      alert('Booking failed: ' + (err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 rounded-lg shadow-2xl max-w-2xl w-full mx-4 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="aspect-[16/9] overflow-hidden rounded-t-lg">
          <img src={trip.image_url} alt={trip.title} className="w-full h-full object-cover" />
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-serif text-white mb-2">{trip.title}</h2>
          <p className="text-white/60 mb-6">
            {trip.location}, {trip.country}
          </p>

          <p className="text-white/80 mb-6">{trip.description}</p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-white/5 border border-white/10 rounded p-4">
              <Calendar className="w-5 h-5 text-white/60 mb-2" />
              <p className="text-xs text-white/50">Departure</p>
              <p className="text-white font-medium">
                {new Date(trip.departure_date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded p-4">
              <Users className="w-5 h-5 text-white/60 mb-2" />
              <p className="text-xs text-white/50">Available</p>
              <p className="text-white font-medium">{trip.available_seats} seats</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded p-4">
              <DollarSign className="w-5 h-5 text-white/60 mb-2" />
              <p className="text-xs text-white/50">Price</p>
              <p className="text-white font-medium">${trip.price}/person</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded p-6 mb-6">
            <label className="block text-white/80 text-sm mb-3">Number of Seats</label>
            <input
              type="number"
              min="1"
              max={trip.available_seats}
              value={seats}
              onChange={(e) => setSeats(Math.min(trip.available_seats, Math.max(1, parseInt(e.target.value) || 1)))}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded text-white focus:outline-none focus:border-white/40 transition"
            />

            <div className="mt-4 flex items-center justify-between text-lg">
              <span className="text-white/60">Total Price:</span>
              <span className="text-white font-bold text-2xl">${totalPrice.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full bg-white text-slate-900 py-4 rounded font-medium hover:bg-white/90 transition disabled:opacity-50 text-lg"
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
}
