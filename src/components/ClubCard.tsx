
import { Club, SkillLevel } from "@/types/golf";
import { useSettings } from "@/context/SettingsContext";
import { useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ClubCardProps {
  club: Club;
}

const ClubCard = ({ club }: ClubCardProps) => {
  const { settings, updateClubDistance } = useSettings();
  const [isEditing, setIsEditing] = useState(false);
  const [customDistance, setCustomDistance] = useState(
    club.customDistance || club.distances[settings.skillLevel]
  );

  const handleSave = () => {
    updateClubDistance(club.id, customDistance);
    setIsEditing(false);
  };

  const getDistanceDisplay = () => {
    const distance = club.customDistance || club.distances[settings.skillLevel];
    return `${distance} ${settings.useMiles ? "yards" : "meters"}`;
  };

  const clubTypeColors: Record<string, string> = {
    Wood: "bg-amber-600",
    Iron: "bg-slate-600",
    Wedge: "bg-gray-500",
    Putter: "bg-black",
    Hybrid: "bg-red-700",
  };

  return (
    <div className="golf-card flex flex-col p-4 mb-4">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center">
          <div 
            className={`w-4 h-4 mr-2 rounded-full ${clubTypeColors[club.type]}`}
          ></div>
          <h3 className="text-lg font-semibold">{club.name}</h3>
        </div>
        <span className="text-sm text-gray-500">{club.type}</span>
      </div>
      
      {isEditing ? (
        <div className="flex items-center mt-2">
          <Input
            type="number"
            value={customDistance}
            onChange={(e) => setCustomDistance(Number(e.target.value))}
            className="w-24 mr-2"
          />
          <Button 
            size="sm" 
            onClick={handleSave}
            className="ml-2"
          >
            Save
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            onClick={() => setIsEditing(false)}
            className="ml-2"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center">
            <span className="text-xl font-bold">{getDistanceDisplay()}</span>
            {club.customDistance && (
              <span className="ml-2 text-xs text-gray-500">
                (Default: {club.distances[settings.skillLevel]})
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </Button>
        </div>
      )}
      
      <div className="mt-4 text-sm text-gray-500">
        <div className="flex justify-between items-center">
          <span>Beginner:</span>
          <span>{club.distances[SkillLevel.Beginner]} yards</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Intermediate:</span>
          <span>{club.distances[SkillLevel.Intermediate]} yards</span>
        </div>
        <div className="flex justify-between items-center">
          <span>Pro:</span>
          <span>{club.distances[SkillLevel.Pro]} yards</span>
        </div>
      </div>
    </div>
  );
};

export default ClubCard;
