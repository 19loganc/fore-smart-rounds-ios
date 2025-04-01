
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
  const [distance, setDistance] = useState<number | null>(null);
  
  // Get course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const foundCourse = sampleCourses.find(c => c.id === courseId);
        if (foundCourse) {
          setCourse(foundCourse);
          toast({
            title: "Course loaded",
            description: `Playing at ${foundCourse.name}`,
          });
        } else {
          toast({
            title: "Course not found",
            description: "We couldn't find the selected course.",
            variant: "destructive",
          });
          navigate("/courses");
        }
      } catch (error) {
        console.error("Error loading course:", error);
        toast({
          title: "Error loading course",
          description: "There was a problem loading the course details.",
          variant: "destructive",
        });
        navigate("/courses");
      } finally {
        setLoading(false);
      }
    };
    
    fetchCourse();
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
        // Simulate distance calculation if we have a course
        if (course) {
          // Calculate simple distance to the current hole pin (simulated)
          const holeNumber = Math.max(1, Math.min(currentHole, course.holes));
          const simulatedDistance = 245 - (holeNumber * 5); // Just a simple simulation
          setDistance(simulatedDistance);
        }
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
  }, [course, currentHole, toast]);

  const getRecommendedClub = (distance: number) => {
    if (distance > 230) return "Driver";
    if (distance > 200) return "3 Wood";
    if (distance > 180) return "5 Wood";
    if (distance > 170) return "3 Iron";
    if (distance > 160) return "4 Iron";
    if (distance > 150) return "5 Iron";
    if (distance > 140) return "6 Iron";
    if (distance > 130) return "7 Iron";
    if (distance > 120) return "8 Iron";
    if (distance > 110) return "9 Iron";
    if (distance > 100) return "Pitching Wedge";
    if (distance > 80) return "Gap Wedge";
    if (distance > 60) return "Sand Wedge";
    return "Lob Wedge";
  };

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
      
      <div className="container mx-auto px-4 py-6 pb-20">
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
          <h2 className="text-lg font-semibold mb-3">Course Location</h2>
          
          <div className="bg-gray-200 rounded-lg h-64 mb-4 relative overflow-hidden">
            {/* Display an iframe with Apple Maps for the course location */}
            <iframe 
              title="Course Map"
              className="absolute inset-0 w-full h-full border-none"
              src={`https://maps.apple.com/?q=${encodeURIComponent(course.name)}&ll=${course.location.latitude},${course.location.longitude}&z=15&t=m`}
              allowFullScreen
            ></iframe>
            
            {/* Overlay position info on the map */}
            {position && (
              <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 p-3">
                <p className="text-sm font-medium">Your current position</p>
                <p className="text-xs text-gray-600">
                  {position.latitude.toFixed(5)}, {position.longitude.toFixed(5)}
                </p>
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Distance to Pin</h2>
            <div className="text-center">
              <p className="text-3xl font-bold text-golf-green">{distance || "---"} yards</p>
              <p className="text-sm text-gray-500 mt-1">
                Recommended Club: {distance ? getRecommendedClub(distance) : "---"}
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-4">
            <h2 className="text-lg font-semibold mb-3">Shot Tracker</h2>
            <Button 
              className="w-full bg-golf-green hover:bg-golf-green-dark"
              onClick={() => {
                toast({
                  title: "Shot recorded",
                  description: `Shot recorded at hole ${currentHole}`,
                });
              }}
            >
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
