
import { Link } from "react-router-dom";
import { useSettings } from "@/context/SettingsContext";
import { SkillLevel } from "@/types/golf";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { defaultClubs } from "@/data/clubData";
import { MapPin, BarChart } from "lucide-react";
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import AppLogo from "@/components/AppLogo";

const Index = () => {
  const { settings, updateSettings } = useSettings();

  const handleSkillChange = (value: string) => {
    updateSettings({ skillLevel: value as SkillLevel });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <AppLogo size="lg" />
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Fore</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Your smart golf companion for accurate yardages, club recommendations, 
            course navigation, and score tracking.
          </p>
        </div>
        
        <div className="mb-8 max-w-md mx-auto">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <Label htmlFor="skill-level" className="mb-2 block text-lg font-medium">
              Your Skill Level
            </Label>
            <Select value={settings.skillLevel} onValueChange={handleSkillChange}>
              <SelectTrigger id="skill-level" className="mb-4">
                <SelectValue placeholder="Select your skill level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={SkillLevel.Beginner}>Beginner</SelectItem>
                <SelectItem value={SkillLevel.Intermediate}>Intermediate</SelectItem>
                <SelectItem value={SkillLevel.Pro}>Pro</SelectItem>
              </SelectContent>
            </Select>
            
            <div className="text-sm text-gray-600 mb-4">
              <p className="mb-2">Average distances based on your skill level:</p>
              <ul className="space-y-1">
                <li className="flex justify-between">
                  <span>Driver:</span>
                  <span className="font-medium">
                    {defaultClubs.find(club => club.id === "driver")?.distances[settings.skillLevel]} yards
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>7 Iron:</span>
                  <span className="font-medium">
                    {defaultClubs.find(club => club.id === "7-iron")?.distances[settings.skillLevel]} yards
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Pitching Wedge:</span>
                  <span className="font-medium">
                    {defaultClubs.find(club => club.id === "pw")?.distances[settings.skillLevel]} yards
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-8">
          <Link to="/courses" className="golf-card p-4 text-center hover:bg-gray-50 transition-colors">
            <MapPin className="h-10 w-10 mx-auto mb-3 text-golf-green" />
            <h2 className="text-lg font-bold mb-1">Find & Play</h2>
            <p className="text-gray-600 text-sm">
              Discover courses and start playing
            </p>
          </Link>
          
          <Link to="/stats" className="golf-card p-4 text-center hover:bg-gray-50 transition-colors">
            <BarChart className="h-10 w-10 mx-auto mb-3 text-golf-green" />
            <h2 className="text-lg font-bold mb-1">Your Stats</h2>
            <p className="text-gray-600 text-sm">
              Track your performance
            </p>
          </Link>
        </div>
        
        <div className="text-center">
          <Button 
            asChild 
            className="bg-golf-green hover:bg-golf-green-dark"
            size="lg"
          >
            <Link to="/courses">
              Find a Course & Start Playing
            </Link>
          </Button>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Index;
