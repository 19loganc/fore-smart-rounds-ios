
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";

const Stats = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <NavBar />
      
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Stats</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Recent Rounds</h2>
            <div className="text-center py-8">
              <p className="text-gray-500">No rounds played yet</p>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Score Trends</h2>
            <div className="text-center py-8">
              <p className="text-gray-500">Play more rounds to see your trends</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
          <h2 className="text-lg font-semibold mb-4">Club Performance</h2>
          <div className="text-center py-8">
            <p className="text-gray-500">Track your shots to see club performance</p>
          </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default Stats;
