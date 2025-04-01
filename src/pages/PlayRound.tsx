
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Flag, ChevronLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { sampleCourses } from "@/data/courseData";
import { GolfCourse } from "@/types/golf";
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";

const PlayRound = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [course, setCourse] = useState<GolfCourse | null>(null);
  const [currentHole, setCurrentHole] = useState(1);
  const [loading, setLoading] = useState(true);
  const [position, setPosition] = useState<GeolocationCoordinates | null>(null);
  const [watchId, setWatchId] = useState<number | null>(null);
  
  // Get course details
  useEffect(() => {
    const foundCourse = sampleCourses.find(c => c.id === courseId);
    if (foundCourse) {
      setCourse(foundCourse);
    } else {
      toast({
        title: "Course not found",
        description: "We couldn't find the selected course.",
        variant: "destructive",
      });
      navigate("/courses");
    }
    setLoading(false);
  }, [courseId, navigate, toast]);

  // Start GPS tracking
  useEffect(() => {
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Your browser doesn't support geolocation services.",
        variant: "destructive",
      });
      return;
    }

    const id = navigator.geolocation.watchPosition(
      (position) => {
        setPosition(position.coords);
      },
      (error) => {
        console.error("Error tracking location:", error);
        toast({
          title: "Location error",
          description: `Could not track your location: ${error.message}`,
          variant: "destructive",
        });
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
    );

    setWatchId(id);

    // Cleanup function
    return () => {
      if (watchId !== null) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [toast]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Loading course data...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600">Course not found</p>
          <Button 
            onClick={() => navigate("/courses")}
            className="mt-4 bg-golf-green hover:bg-golf-green-dark"
          >
            Back to Courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center mb-4">
          <Button 
            variant="outline" 
            size="sm" 
            className="mr-2"
            onClick={() => navigate("/courses")}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
          <h1 className="text-2xl font-bold text-golf-green">{course.name}</h1>
        </div>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
          <div 
            className="h-48 w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${course.imageUrl})` }}
          ></div>
          
          <div className="p-4">
            <div className="flex items-center text-gray-600 mb-2">
              <MapPin className="h-4 w-4 mr-2" />
              <span className="text-sm">{course.address}</span>
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <Flag className="h-5 w-5 text-golf-green mr-2" />
                <span className="text-lg font-medium">Hole {currentHole} of {course.holes}</span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setCurrentHole(prev => Math.max(prev - 1, 1))}
                  disabled={currentHole === 1}
                >
                  Previous
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setCurrentHole(prev => Math.min(prev + 1, course.holes))}
                  disabled={currentHole === course.holes}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mb-6 p-4 bg-white rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-3">Course Map</h2>
          
          <div className="bg-gray-200 rounded-lg h-64 mb-4 flex items-center justify-center">
            <div className="text-center p-4">
              <Compass className="h-10 w-10 mx-auto mb-2 text-gray-400" />
              <p className="text-sm text-gray-500">Map integration coming soon</p>
              <p className="text-xs text-gray-400 mt-1">
                Using GPS to track your position on the course
              </p>
            </div>
          </div>
          
          {position && (
            <div className="p-3 bg-gray-100 rounded-lg">
              <p className="text-sm">
                <span className="font-medium">Your position: </span>
                {position.latitude.toFixed(5)}, {position.longitude.toFixed(5)}
              </p>
              <p className="text-sm">
                <span className="font-medium">Accuracy: </span>
                {position.accuracy.toFixed(1)} meters
              </p>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Distance to Pin</h2>
            <div className="text-center">
              <p className="text-3xl font-bold text-golf-green">245 yards</p>
              <p className="text-sm text-gray-500 mt-1">Recommended Club: 3 Wood</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Shot Tracker</h2>
            <Button className="w-full bg-golf-green hover:bg-golf-green-dark">
              Record Shot
            </Button>
          </div>
        </div>
      </div>
      
      <BottomNav />
    </div>
  );
};

export default PlayRound;
