
import NavBar from "@/components/NavBar";
import { BarChart, LineChart, Battery, Clock, TrendingUp, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Stats = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-golf-green mb-6">Your Stats</h1>
        
        <div className="mb-8 text-center">
          <p className="text-gray-600 mb-4">
            Track your golf performance over time and gain valuable insights.
          </p>
          <Button className="bg-golf-green hover:bg-golf-green-dark">
            Start a Round to Collect Stats
          </Button>
        </div>
        
        <Tabs defaultValue="overview">
          <TabsList className="w-full grid grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="rounds">Rounds</TabsTrigger>
            <TabsTrigger value="clubs">Clubs</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="golf-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium">Average Score</h3>
                  <BarChart className="h-5 w-5 text-golf-green" />
                </div>
                <p className="text-3xl font-bold">--</p>
                <p className="text-sm text-gray-500">No data available</p>
              </div>
              
              <div className="golf-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium">Rounds Played</h3>
                  <Flag className="h-5 w-5 text-golf-green" />
                </div>
                <p className="text-3xl font-bold">0</p>
                <p className="text-sm text-gray-500">Start playing to track rounds</p>
              </div>
              
              <div className="golf-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium">Handicap</h3>
                  <TrendingUp className="h-5 w-5 text-golf-green" />
                </div>
                <p className="text-3xl font-bold">--</p>
                <p className="text-sm text-gray-500">Play 5+ rounds to calculate</p>
              </div>
              
              <div className="golf-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium">Avg. Round Time</h3>
                  <Clock className="h-5 w-5 text-golf-green" />
                </div>
                <p className="text-3xl font-bold">--</p>
                <p className="text-sm text-gray-500">No data available</p>
              </div>
            </div>
            
            <div className="golf-card p-6">
              <h3 className="text-xl font-bold mb-4">Club Performance</h3>
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-500">Play rounds to see your club performance stats</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="rounds" className="space-y-6">
            <div className="golf-card p-6">
              <h3 className="text-xl font-bold mb-4">Recent Rounds</h3>
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-500">No rounds recorded yet</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="clubs" className="space-y-6">
            <div className="golf-card p-6">
              <h3 className="text-xl font-bold mb-4">Club Usage & Accuracy</h3>
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-500">Track shots to see club stats</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="trends" className="space-y-6">
            <div className="golf-card p-6">
              <h3 className="text-xl font-bold mb-4">Performance Trends</h3>
              <div className="flex items-center justify-center h-64">
                <p className="text-gray-500">Play multiple rounds to see trends</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Stats;
