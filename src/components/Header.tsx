import { MapPin, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onAuthClick: () => void;
  onBookingsClick: () => void;
  onExploreClick: () => void;
}

export function Header({ onAuthClick, onBookingsClick, onExploreClick }: HeaderProps) {
  const { user, signOut } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/60 to-transparent">
      <nav className="container mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="w-8 h-8 text-white" />
          <span className="text-white text-xl font-light tracking-wider">WanderNation</span>
        </div>

        <div className="flex items-center space-x-8">
          <button onClick={onExploreClick} className="text-white/90 hover:text-white transition text-sm tracking-wide">
            EXPLORE
          </button>
          {user && (
            <button
              onClick={onBookingsClick}
              className="text-white/90 hover:text-white transition text-sm tracking-wide"
            >
              MY TRIPS
            </button>
          )}
          {user ? (
            <button
              onClick={() => signOut()}
              className="flex items-center space-x-2 text-white/90 hover:text-white transition text-sm tracking-wide"
            >
              <LogOut className="w-4 h-4" />
              <span>SIGN OUT</span>
            </button>
          ) : (
            <button
              onClick={onAuthClick}
              className="flex items-center space-x-2 text-white/90 hover:text-white transition text-sm tracking-wide"
            >
              <User className="w-4 h-4" />
              <span>SIGN IN</span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
