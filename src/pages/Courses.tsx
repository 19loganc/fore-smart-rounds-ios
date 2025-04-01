
import { useState, useEffect } from "react";
import { useSettings } from "@/context/SettingsContext";
import { GolfCourse } from "@/types/golf";
import { getNearestCourses, sampleCourses } from "@/data/courseData";
import CourseCard from "@/components/CourseCard";
import NavBar from "@/components/NavBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Compass } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Courses = () => {
  const { settings } = useSettings();
  const { toast } = useToast();
  const [courses, setCourses] = useState<GolfCourse[]>(sampleCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<GeolocationCoordinates | null>(null);

  const handleLocationRequest = () => {
    setIsLoading(true);
    if (!navigator.geolocation) {
      toast({
        title: "Geolocation not supported",
        description: "Your browser doesn't support geolocation services.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation(position.coords);
        const nearestCourses = getNearestCourses(
          position.coords.latitude,
          position.coords.longitude
        );
        setCourses(nearestCourses);
        setIsLoading(false);
        toast({
          title: "Location found",
          description: "Showing golf courses near your location.",
        });
      },
      (error) => {
        console.error("Error getting location:", error);
        toast({
          title: "Location error",
          description: `Could not get your location: ${error.message}`,
          variant: "destructive",
        });
        setIsLoading(false);
      }
    );
  };

  const handleSearch = () => {
    if (!searchTerm.trim()) {
      setCourses(userLocation 
        ? getNearestCourses(userLocation.latitude, userLocation.longitude)
        : sampleCourses
      );
      return;
    }

    const filteredCourses = sampleCourses.filter(
      course => course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
               course.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setCourses(filteredCourses);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-golf-green mb-6">Find Golf Courses</h1>
        
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by name or location"
                className="pr-10"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            <Button 
              onClick={handleSearch}
              className="md:w-auto bg-golf-green hover:bg-golf-green-dark"
            >
              Search
            </Button>
            <Button 
              onClick={handleLocationRequest}
              variant="outline"
              className="md:w-auto"
              disabled={isLoading}
            >
              {isLoading ? (
                "Finding Courses..."
              ) : (
                <>
                  <Compass className="h-5 w-5 mr-2" />
                  Find Nearby
                </>
              )}
            </Button>
          </div>
          
          {userLocation && (
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <MapPin className="h-4 w-4 mr-1 text-golf-green" />
              <span>Showing courses near your location</span>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.length > 0 ? (
            courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-lg text-gray-500">No courses found. Try a different search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;
