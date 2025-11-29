import { useEffect, useState } from 'react';
import { X, Calendar, Users, DollarSign, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

interface BookingWithTrip {
  id: string;
  seats_booked: number;
  total_price: number;
  booking_date: string;
  status: string;
  trip: {
    title: string;
    location: string;
    country: string;
    image_url: string;
    departure_date: string;
  };
}

interface MyTripsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MyTrips({ isOpen, onClose }: MyTripsProps) {
  const [bookings, setBookings] = useState<BookingWithTrip[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (isOpen && user) {
      loadBookings();
    }
  }, [isOpen, user]);

  const loadBookings = async () => {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          id,
          seats_booked,
          total_price,
          booking_date,
          status,
          trip:trips(title, location, country, image_url, departure_date)
        `)
        .eq('user_id', user!.id)
        .order('booking_date', { ascending: false });

      if (error) throw error;
      setBookings(data as unknown as BookingWithTrip[]);
    } catch (err) {
      console.error('Error loading bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-slate-900 rounded-lg shadow-2xl max-w-4xl w-full mx-4 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white/60 hover:text-white transition z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-8">
          <h2 className="text-3xl font-serif text-white mb-2">My Trips</h2>
          <p className="text-white/60 mb-6">View and manage your bookings</p>

          {loading ? (
            <div className="text-center py-12 text-white/60">Loading...</div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <p className="text-white/60">No bookings yet</p>
              <p className="text-white/40 text-sm mt-2">Start exploring and book your first trip!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white/5 border border-white/10 rounded-lg overflow-hidden hover:border-white/20 transition"
                >
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-48 h-32 md:h-auto">
                      <img
                        src={booking.trip.image_url}
                        alt={booking.trip.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-xl font-serif text-white mb-1">{booking.trip.title}</h3>
                          <p className="text-white/60 text-sm">
                            {booking.trip.location}, {booking.trip.country}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === 'confirmed'
                              ? 'bg-green-500/20 text-green-300'
                              : 'bg-yellow-500/20 text-yellow-300'
                          }`}
                        >
                          {booking.status.toUpperCase()}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar className="w-4 h-4 text-white/40" />
                          <div>
                            <p className="text-white/40 text-xs">Departure</p>
                            <p className="text-white/80">
                              {new Date(booking.trip.departure_date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                              })}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 text-sm">
                          <Users className="w-4 h-4 text-white/40" />
                          <div>
                            <p className="text-white/40 text-xs">Seats</p>
                            <p className="text-white/80">{booking.seats_booked}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 text-sm">
                          <DollarSign className="w-4 h-4 text-white/40" />
                          <div>
                            <p className="text-white/40 text-xs">Total</p>
                            <p className="text-white/80">${booking.total_price}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
