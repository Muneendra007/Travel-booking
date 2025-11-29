import { Calendar, Users, DollarSign } from 'lucide-react';
import { Trip } from '../lib/supabase';

interface TripCardProps {
  trip: Trip;
  onBook: (trip: Trip) => void;
}

export function TripCard({ trip, onBook }: TripCardProps) {
  const formattedDate = new Date(trip.departure_date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={trip.image_url}
          alt={trip.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <h3 className="text-2xl font-serif mb-2">{trip.title}</h3>
        <p className="text-sm text-white/90 mb-1">{trip.location}</p>
        <p className="text-xs text-white/70 uppercase tracking-wider mb-4">{trip.country}</p>

        <p className="text-sm text-white/80 mb-4 line-clamp-2">{trip.description}</p>

        <div className="flex items-center justify-between mb-4 text-sm">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{formattedDate}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4" />
            <span>{trip.available_seats} seats</span>
          </div>
          <div className="flex items-center space-x-1">
            <DollarSign className="w-4 h-4" />
            <span>${trip.price}</span>
          </div>
        </div>

        <button
          onClick={() => onBook(trip)}
          className="w-full bg-white/10 backdrop-blur-sm border border-white/30 text-white py-3 rounded hover:bg-white/20 transition text-sm tracking-wide"
        >
          BOOK NOW
        </button>
      </div>
    </div>
  );
}
