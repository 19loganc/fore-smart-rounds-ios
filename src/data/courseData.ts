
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
  // UK Golf Courses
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
    id: "royal-portrush",
    name: "Royal Portrush Golf Club",
    location: {
      latitude: 55.2016,
      longitude: -6.6389
    },
    address: "Dunluce Rd, Portrush BT56 8JQ, United Kingdom",
    holes: 18,
    website: "https://www.royalportrushgolfclub.com",
    imageUrl: "https://images.unsplash.com/photo-1587174486074-ce9ceb0a888d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
  },
  {
    id: "royal-birkdale",
    name: "Royal Birkdale Golf Club",
    location: {
      latitude: 53.6097,
      longitude: -3.0072
    },
    address: "Waterloo Rd, Southport PR8 2LX, United Kingdom",
    holes: 18,
    website: "https://www.royalbirkdale.com",
    imageUrl: "https://images.unsplash.com/photo-1580155955583-a32f26fa40be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80"
  },
  {
    id: "royal-troon",
    name: "Royal Troon Golf Club",
    location: {
      latitude: 55.5356,
      longitude: -4.6581
    },
    address: "Craigend Rd, Troon KA10 6EP, United Kingdom",
    holes: 18,
    website: "https://www.royaltroon.co.uk",
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "wentworth",
    name: "Wentworth Club",
    location: {
      latitude: 51.3943,
      longitude: -0.6002
    },
    address: "Wentworth Dr, Virginia Water GU25 4LS, United Kingdom",
    holes: 18,
    website: "https://www.wentworthclub.com",
    imageUrl: "https://images.unsplash.com/photo-1593111774240-d529f12cf4bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80"
  },
  {
    id: "carnoustie",
    name: "Carnoustie Golf Links",
    location: {
      latitude: 56.5001,
      longitude: -2.7120
    },
    address: "Links Parade, Carnoustie DD7 7JE, United Kingdom",
    holes: 18,
    website: "https://www.carnoustiegolflinks.com",
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  // Added Belfairs Golf Course
  {
    id: "belfairs",
    name: "Belfairs Golf Course",
    location: {
      latitude: 51.5451,
      longitude: 0.6413
    },
    address: "Eastwood Rd N, Leigh-on-Sea SS9 4LR, United Kingdom",
    holes: 18,
    website: "https://www.belfairsgolfclub.com",
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  // Added more UK golf courses
  {
    id: "sunningdale",
    name: "Sunningdale Golf Club",
    location: {
      latitude: 51.3923,
      longitude: -0.6307
    },
    address: "Ridgemount Rd, Sunningdale, Ascot SL5 9RR, United Kingdom",
    holes: 18,
    website: "https://www.sunningdale-golfclub.co.uk",
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  },
  {
    id: "the-berkshire",
    name: "The Berkshire Golf Club",
    location: {
      latitude: 51.3830,
      longitude: -0.6747
    },
    address: "Swinley Rd, Ascot SL5 8AY, United Kingdom",
    holes: 18,
    website: "https://www.theberkshire.co.uk",
    imageUrl: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
  }
];

// Filter UK courses
export const ukCourses = sampleCourses.filter(course => 
  course.address.includes("United Kingdom")
);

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

// Get nearest courses with country filter option
export function getNearestCourses(
  latitude: number, 
  longitude: number, 
  countryFilter?: 'UK' | 'All',
  limit: number = 20 // Increased limit to show more courses
): GolfCourse[] {
  // Filter courses based on country if specified
  const coursesToSearch = countryFilter === 'UK' ? ukCourses : sampleCourses;
  
  // Calculate distance for each course from the given coordinates
  const coursesWithDistance = coursesToSearch.map(course => {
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

// Function to simulate MapKit API for finding UK golf courses
export async function findCoursesWithMapKit(
  latitude: number,
  longitude: number,
  countryFilter: 'UK' | 'All' = 'All',
  searchTerm: string = ''
): Promise<GolfCourse[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  let filteredCourses = countryFilter === 'UK' ? ukCourses : sampleCourses;
  
  // If search term provided, filter by name
  if (searchTerm) {
    filteredCourses = filteredCourses.filter(course => 
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.address.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  
  // Add distances
  const coursesWithDistance = filteredCourses.map(course => {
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
  
  // Sort by distance
  return coursesWithDistance.sort((a, b) => (a.distance || 0) - (b.distance || 0));
}
