
import { GolfCourse } from "@/types/golf";

export const sampleCourses: GolfCourse[] = [
  {
    id: "pebble-beach",
    name: "Pebble Beach Golf Links",
    location: {
      latitude: 36.5691,
      longitude: -121.9478
    },
    address: "1700 17-Mile Drive, Pebble Beach, CA 93953",
    holes: 18,
    website: "https://www.pebblebeach.com",
    imageUrl: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "augusta-national",
    name: "Augusta National Golf Club",
    location: {
      latitude: 33.5022,
      longitude: -82.0232
    },
    address: "2604 Washington Rd, Augusta, GA 30904",
    holes: 18,
    website: "https://www.masters.com",
    imageUrl: "https://images.unsplash.com/photo-1590934802187-fcbf8e5ff70c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2874&q=80"
  },
  {
    id: "st-andrews",
    name: "St Andrews Links",
    location: {
      latitude: 56.3408,
      longitude: -2.8253
    },
    address: "W Sands Rd, Saint Andrews KY16 9XL, United Kingdom",
    holes: 18,
    website: "https://www.standrews.com",
    imageUrl: "https://images.unsplash.com/photo-1595841055375-8d245dce9c24?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
  },
  {
    id: "torrey-pines",
    name: "Torrey Pines Golf Course",
    location: {
      latitude: 32.9141,
      longitude: -117.2471
    },
    address: "11480 N Torrey Pines Rd, La Jolla, CA 92037",
    holes: 18,
    website: "https://www.torreypinesgolfcourse.com",
    imageUrl: "https://images.unsplash.com/photo-1587174486074-ce9ceb0a888d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
  },
  {
    id: "bethpage-black",
    name: "Bethpage Black Course",
    location: {
      latitude: 40.7413,
      longitude: -73.4653
    },
    address: "99 Quaker Meeting House Rd, Farmingdale, NY 11735",
    holes: 18,
    website: "https://parks.ny.gov/golf/11/details.aspx",
    imageUrl: "https://images.unsplash.com/photo-1580155955583-a32f26fa40be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
  }
];

export function getNearestCourses(latitude: number, longitude: number, limit: number = 10): GolfCourse[] {
  // Calculate distance for each course from the given coordinates
  const coursesWithDistance = sampleCourses.map(course => {
    const distance = calculateDistance(
      latitude, 
      longitude, 
      course.location.latitude, 
      course.location.longitude
    );
    
    return {
      ...course,
      distance
    };
  });
  
  // Sort by distance and return the nearest courses
  return coursesWithDistance
    .sort((a, b) => (a.distance || 0) - (b.distance || 0))
    .slice(0, limit);
}

// Calculate distance between two coordinates in miles using the Haversine formula
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3959; // Radius of the earth in miles
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const distance = R * c; // Distance in miles
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

function deg2rad(deg: number): number {
  return deg * (Math.PI/180);
}
