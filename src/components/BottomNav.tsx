
import { Link, useLocation } from "react-router-dom";
import { Home, Map, BarChart, Settings } from "lucide-react";

const BottomNav = () => {
  const location = useLocation();
  const path = location.pathname;
  
  const isActive = (route: string) => {
    if (route === '/' && path === '/') return true;
    if (route === '/courses' && (path === '/courses' || path.startsWith('/play'))) return true;
    if (route === '/stats' && path === '/stats') return true;
    if (route === '/profile' && path === '/profile') return true;
    return false;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 flex justify-around z-50">
      <Link to="/" className={`flex flex-col items-center ${isActive('/') ? 'text-golf-green' : 'text-gray-500'}`}>
        <Home className="h-6 w-6" />
        <span className="text-xs mt-1">Home</span>
      </Link>
      <Link to="/courses" className={`flex flex-col items-center ${isActive('/courses') ? 'text-golf-green' : 'text-gray-500'}`}>
        <Map className="h-6 w-6" />
        <span className="text-xs mt-1">Play</span>
      </Link>
      <Link to="/stats" className={`flex flex-col items-center ${isActive('/stats') ? 'text-golf-green' : 'text-gray-500'}`}>
        <BarChart className="h-6 w-6" />
        <span className="text-xs mt-1">Stats</span>
      </Link>
    </div>
  );
};

export default BottomNav;
