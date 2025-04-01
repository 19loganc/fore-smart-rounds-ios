
export enum SkillLevel {
  Beginner = "Beginner",
  Intermediate = "Intermediate",
  Pro = "Pro"
}

export interface Club {
  id: string;
  name: string;
  type: ClubType;
  distances: {
    [SkillLevel.Beginner]: number;
    [SkillLevel.Intermediate]: number;
    [SkillLevel.Pro]: number;
  };
  customDistance?: number;
}

export type ClubType = 
  | "Wood" 
  | "Iron" 
  | "Wedge" 
  | "Putter" 
  | "Hybrid";

export interface GolfCourse {
  id: string;
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  address: string;
  holes: number;
  website?: string;
  imageUrl?: string;
  distance?: number; // Distance from current location in miles
}

export interface Shot {
  id: string;
  clubId: string;
  distance: number;
  accuracy: ShotAccuracy;
  timestamp: Date;
  holeNumber: number;
  courseId: string;
}

export type ShotAccuracy = 
  | "Perfect" 
  | "Good" 
  | "Off" 
  | "Poor";

export interface Round {
  id: string;
  courseId: string;
  date: Date;
  players: Player[];
  holes: number[];
  completed: boolean;
}

export interface Player {
  id: string;
  name: string;
  skillLevel: SkillLevel;
  scores?: { [holeNumber: number]: number };
  totalScore?: number;
}

export interface AppSettings {
  skillLevel: SkillLevel;
  customClubDistances: { [clubId: string]: number };
  username: string;
  useMiles: boolean; // If false, use kilometers
}
