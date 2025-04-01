
import { useState, useEffect } from "react";
import { useSettings } from "@/context/SettingsContext";
import { GolfCourse } from "@/types/golf";
import { findCoursesWithMapKit, ukCourses, sampleCourses } from "@/data/courseData";
import CourseCard from "@/components/CourseCard";
import NavBar from "@/components/NavBar";
import BottomNav from "@/components/BottomNav";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Compass } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Courses = () => {
  const { settings } = useSettings();
  const { toast } = useToast();
  const [courses, setCourses] = useState<GolfCourse[]>(sampleCourses);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<GeolocationCoordinates | null>(null);
  const [countryFilter, setCountryFilter] = useState<'UK' | 'All'>('All');

  const handleLocationRequest = async () => {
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
      async (position) => {
        setUserLocation(position.coords);
        try {
          const nearestCourses = await findCoursesWithMapKit(
            position.coords.latitude,
            position.coords.longitude,
            countryFilter
          );
          setCourses(nearestCourses);
          toast({
            title: "Location found",
            description: `Showing golf courses near your location${countryFilter === 'UK' ? ' in the UK' : ''}.`,
          });
        } catch (error) {
          console.error("Error finding courses:", error);
          toast({
            title: "Error finding courses",
            description: "Could not find courses near your location.",
            variant: "destructive",
          });
        }
        setIsLoading(false);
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

  const handleSearch = async () => {
    if (!searchTerm.trim() && !userLocation) {
      setCourses(countryFilter === 'UK' ? ukCourses : sampleCourses);
      return;
    }

    if (userLocation) {
      try {
        const searchedCourses = await findCoursesWithMapKit(
          userLocation.latitude,
          userLocation.longitude,
          countryFilter,
          searchTerm
        );
        setCourses(searchedCourses);
      } catch (error) {
        console.error("Error searching courses:", error);
        toast({
          title: "Search error",
          description: "Could not search for courses.",
          variant: "destructive",
        });
      }
    } else {
      // Basic filtering if no location available
      const filteredCourses = (countryFilter === 'UK' ? ukCourses : sampleCourses).filter(
        course => course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setCourses(filteredCourses);
    }
  };

  // Update courses when country filter changes
  useEffect(() => {
    if (userLocation) {
      handleLocationRequest();
    } else {
      setCourses(countryFilter === 'UK' ? ukCourses : sampleCourses);
    }
  }, [countryFilter]);

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      <NavBar />
      
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Find Golf Courses</h1>
        
        <div className="mb-6">
          <div className="flex flex-col gap-3 mb-4">
            <div className="flex gap-2">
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
                className="bg-golf-green hover:bg-golf-green-dark"
              >
                Search
              </Button>
            </div>
            
            <div className="flex gap-2">
              <Select value={countryFilter} onValueChange={(value) => setCountryFilter(value as 'UK' | 'All')}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Filter by country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Countries</SelectItem>
                  <SelectItem value="UK">UK Only</SelectItem>
                </SelectContent>
              </Select>
              
              <Button 
                onClick={handleLocationRequest}
                variant="outline"
                className="whitespace-nowrap"
                disabled={isLoading}
              >
                {isLoading ? (
                  "Finding..."
                ) : (
                  <>
                    <Compass className="h-5 w-5 mr-1" />
                    Near Me
                  </>
                )}
              </Button>
            </div>
          </div>
          
          {userLocation && (
            <div className="flex items-center text-sm text-gray-600 mb-4">
              <MapPin className="h-4 w-4 mr-1 text-golf-green" />
              <span>Showing courses near your location {countryFilter === 'UK' ? '(UK only)' : ''}</span>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
      
      <BottomNav />
    </div>
  );
};

export default Courses;
