
import { GolfCourse } from "@/types/golf";
import { Link } from "react-router-dom";
import { MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CourseCardProps {
  course: GolfCourse;
}

const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-shadow hover:shadow-md">
      <div 
        className="h-36 w-full bg-cover bg-center"
        style={{ 
          backgroundImage: course.imageUrl 
            ? `url(${course.imageUrl})` 
            : "url(https://images.unsplash.com/photo-1580155955583-a32f26fa40be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYyMDF8MHwxfHNlYXJjaHwxfHxnb2xmJTIwY291cnNlfGVufDB8fHx8MTY5MTAwMjc0M3ww&ixlib=rb-4.0.3&q=80&w=1080)" 
        }}
      ></div>
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2 text-gray-800">{course.name}</h3>
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin className="h-4 w-4 mr-2" />
          <span className="text-sm">{course.address}</span>
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm">{course.holes} holes</span>
          {course.distance && (
            <span className="text-sm font-medium">{course.distance} miles away</span>
          )}
        </div>
        <div className="flex space-x-2">
          <Button 
            asChild
            className="flex-1 bg-golf-green hover:bg-golf-green-dark"
          >
            <Link to={`/play/${course.id}`}>
              Play Round
            </Link>
          </Button>
          {course.website && (
            <Button 
              variant="outline" 
              asChild
              className="flex items-center"
            >
              <a href={course.website} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
