
import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, User, Map, BarChart, MapPin } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { settings } = useSettings();

  const navItems = [
    { name: "Home", path: "/", icon: <MapPin className="mr-2 h-5 w-5" /> },
    { name: "Courses", path: "/courses", icon: <Map className="mr-2 h-5 w-5" /> },
    { name: "Stats", path: "/stats", icon: <BarChart className="mr-2 h-5 w-5" /> },
    { name: "Profile", path: "/profile", icon: <User className="mr-2 h-5 w-5" /> },
  ];

  return (
    <nav className="bg-golf-green text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src="/lovable-uploads/f4760ab3-0174-4cf3-a149-1298e01a4d64.png" alt="Fore Logo" className="h-10 w-10" />
              <span className="ml-2 text-xl font-bold">Fore</span>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="flex items-center px-3 py-2 rounded-md text-sm font-medium hover:bg-golf-green-dark"
                >
                  {item.icon}
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center">
            <div className="hidden md:block">
              <span className="text-sm">{settings.skillLevel} Level</span>
            </div>
            <div className="ml-4 md:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md hover:bg-golf-green-dark focus:outline-none"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-golf-green-dark">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center px-3 py-2 rounded-md text-sm font-medium hover:bg-golf-green"
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
