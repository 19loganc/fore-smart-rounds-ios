
import { useNavigate } from "react-router-dom";
import { Settings } from "lucide-react";
import { Link } from "react-router-dom";
import AppLogo from "./AppLogo";

const NavBar = () => {
  const navigate = useNavigate();

  return (
    <nav className="bg-white text-gray-800 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <AppLogo size="sm" />
            </Link>
          </div>
          <div className="flex items-center">
            <button
              onClick={() => navigate('/profile')}
              className="p-2 rounded-full hover:bg-gray-100 focus:outline-none"
              aria-label="Settings"
            >
              <Settings className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
