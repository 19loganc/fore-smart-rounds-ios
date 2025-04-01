
import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { SkillLevel } from "@/types/golf";
import NavBar from "@/components/NavBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { User, Save, GolfBall } from "lucide-react";

const Profile = () => {
  const { settings, updateSettings } = useSettings();
  const { toast } = useToast();
  const [username, setUsername] = useState(settings.username);
  const [skillLevel, setSkillLevel] = useState(settings.skillLevel);
  const [useMiles, setUseMiles] = useState(settings.useMiles);

  const handleSave = () => {
    updateSettings({
      username,
      skillLevel,
      useMiles,
    });
    
    toast({
      title: "Settings updated",
      description: "Your profile settings have been saved.",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-golf-green mb-6">Your Profile</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="golf-card p-6 mb-6">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <User className="h-5 w-5 mr-2" />
                Profile Information
              </h2>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="username">Your Name</Label>
                  <Input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="mt-1"
                  />
                </div>
                
                <div>
                  <Label htmlFor="skill-level">Skill Level</Label>
                  <Select value={skillLevel} onValueChange={(value) => setSkillLevel(value as SkillLevel)}>
                    <SelectTrigger id="skill-level" className="mt-1">
                      <SelectValue placeholder="Select your skill level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={SkillLevel.Beginner}>Beginner</SelectItem>
                      <SelectItem value={SkillLevel.Intermediate}>Intermediate</SelectItem>
                      <SelectItem value={SkillLevel.Pro}>Pro</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-500 mt-1">
                    This affects club distance recommendations.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="golf-card p-6">
              <h2 className="text-xl font-bold mb-4 flex items-center">
                <GolfBall className="h-5 w-5 mr-2" />
                App Settings
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="units" className="text-base">Distance Units</Label>
                    <p className="text-sm text-gray-500">
                      Choose between yards/miles or meters/kilometers.
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={!useMiles ? "font-medium" : "text-gray-500"}>Metric</span>
                    <Switch
                      id="units"
                      checked={useMiles}
                      onCheckedChange={setUseMiles}
                    />
                    <span className={useMiles ? "font-medium" : "text-gray-500"}>Imperial</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="golf-card p-6 mb-6 text-center">
              <div className="w-24 h-24 rounded-full bg-golf-green-light flex items-center justify-center text-white text-3xl font-bold mx-auto mb-4">
                {username.charAt(0).toUpperCase()}
              </div>
              <h2 className="text-xl font-bold mb-1">{username}</h2>
              <p className="text-gray-600 mb-4">{skillLevel} Golfer</p>
              
              <div className="space-y-2 text-left mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Rounds Played:</span>
                  <span className="font-medium">0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Best Score:</span>
                  <span className="font-medium">--</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Handicap:</span>
                  <span className="font-medium">--</span>
                </div>
              </div>
              
              <Button 
                onClick={handleSave}
                className="w-full bg-golf-green hover:bg-golf-green-dark"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
