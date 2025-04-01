
import { useState } from "react";
import { useSettings } from "@/context/SettingsContext";
import { defaultClubs, getClubsByType } from "@/data/clubData";
import { ClubType } from "@/types/golf";
import NavBar from "@/components/NavBar";
import ClubCard from "@/components/ClubCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Clubs = () => {
  const { settings } = useSettings();
  const clubsByType = getClubsByType(defaultClubs);
  const clubTypes = Object.keys(clubsByType) as ClubType[];
  const [activeTab, setActiveTab] = useState<ClubType>(clubTypes[0]);

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-golf-green mb-2">Your Clubs</h1>
        <p className="text-gray-600 mb-6">
          Customize your club distances for more accurate recommendations.
          Current skill level: <span className="font-medium">{settings.skillLevel}</span>
        </p>
        
        <Tabs defaultValue={activeTab} onValueChange={(value) => setActiveTab(value as ClubType)}>
          <TabsList className="mb-6 w-full grid grid-cols-5">
            {clubTypes.map((type) => (
              <TabsTrigger key={type} value={type} className="flex-1">
                {type}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {clubTypes.map((type) => (
            <TabsContent key={type} value={type}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {clubsByType[type].map((club) => (
                  <ClubCard key={club.id} club={club} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
};

export default Clubs;
