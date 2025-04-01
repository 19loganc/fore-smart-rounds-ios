
import { Club, ClubType, SkillLevel } from "@/types/golf";

export const defaultClubs: Club[] = [
  // Woods
  {
    id: "driver",
    name: "Driver",
    type: "Wood",
    distances: {
      [SkillLevel.Beginner]: 200,
      [SkillLevel.Intermediate]: 230,
      [SkillLevel.Pro]: 270,
    },
  },
  {
    id: "3-wood",
    name: "3 Wood",
    type: "Wood",
    distances: {
      [SkillLevel.Beginner]: 180,
      [SkillLevel.Intermediate]: 210,
      [SkillLevel.Pro]: 240,
    },
  },
  {
    id: "5-wood",
    name: "5 Wood",
    type: "Wood",
    distances: {
      [SkillLevel.Beginner]: 170,
      [SkillLevel.Intermediate]: 190,
      [SkillLevel.Pro]: 220,
    },
  },
  
  // Hybrids
  {
    id: "3-hybrid",
    name: "3 Hybrid",
    type: "Hybrid",
    distances: {
      [SkillLevel.Beginner]: 170,
      [SkillLevel.Intermediate]: 190,
      [SkillLevel.Pro]: 210,
    },
  },
  {
    id: "4-hybrid",
    name: "4 Hybrid",
    type: "Hybrid",
    distances: {
      [SkillLevel.Beginner]: 160,
      [SkillLevel.Intermediate]: 180,
      [SkillLevel.Pro]: 200,
    },
  },
  
  // Irons
  {
    id: "4-iron",
    name: "4 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 150,
      [SkillLevel.Intermediate]: 170,
      [SkillLevel.Pro]: 190,
    },
  },
  {
    id: "5-iron",
    name: "5 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 140,
      [SkillLevel.Intermediate]: 160,
      [SkillLevel.Pro]: 180,
    },
  },
  {
    id: "6-iron",
    name: "6 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 130,
      [SkillLevel.Intermediate]: 150,
      [SkillLevel.Pro]: 170,
    },
  },
  {
    id: "7-iron",
    name: "7 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 120,
      [SkillLevel.Intermediate]: 140,
      [SkillLevel.Pro]: 160,
    },
  },
  {
    id: "8-iron",
    name: "8 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 110,
      [SkillLevel.Intermediate]: 130,
      [SkillLevel.Pro]: 150,
    },
  },
  {
    id: "9-iron",
    name: "9 Iron",
    type: "Iron",
    distances: {
      [SkillLevel.Beginner]: 100,
      [SkillLevel.Intermediate]: 120,
      [SkillLevel.Pro]: 140,
    },
  },
  
  // Wedges
  {
    id: "pw",
    name: "Pitching Wedge",
    type: "Wedge",
    distances: {
      [SkillLevel.Beginner]: 90,
      [SkillLevel.Intermediate]: 110,
      [SkillLevel.Pro]: 130,
    },
  },
  {
    id: "gap-wedge",
    name: "Gap Wedge",
    type: "Wedge",
    distances: {
      [SkillLevel.Beginner]: 80,
      [SkillLevel.Intermediate]: 100,
      [SkillLevel.Pro]: 120,
    },
  },
  {
    id: "sw",
    name: "Sand Wedge",
    type: "Wedge",
    distances: {
      [SkillLevel.Beginner]: 70,
      [SkillLevel.Intermediate]: 90,
      [SkillLevel.Pro]: 110,
    },
  },
  {
    id: "lw",
    name: "Lob Wedge",
    type: "Wedge",
    distances: {
      [SkillLevel.Beginner]: 60,
      [SkillLevel.Intermediate]: 80,
      [SkillLevel.Pro]: 100,
    },
  },
  
  // Putter
  {
    id: "putter",
    name: "Putter",
    type: "Putter",
    distances: {
      [SkillLevel.Beginner]: 10,
      [SkillLevel.Intermediate]: 10,
      [SkillLevel.Pro]: 10,
    },
  },
];

export function getClubsWithCustomDistances(customDistances: { [clubId: string]: number }) {
  return defaultClubs.map(club => {
    if (customDistances[club.id]) {
      return {
        ...club,
        customDistance: customDistances[club.id]
      };
    }
    return club;
  });
}

export function getClubsByType(clubs: Club[]): Record<ClubType, Club[]> {
  return clubs.reduce((grouped, club) => {
    if (!grouped[club.type]) {
      grouped[club.type] = [];
    }
    grouped[club.type].push(club);
    return grouped;
  }, {} as Record<ClubType, Club[]>);
}

export function getClubById(clubId: string): Club | undefined {
  return defaultClubs.find(club => club.id === clubId);
}

export function getRecommendedClub(distance: number, skillLevel: SkillLevel, customDistances: { [clubId: string]: number }): Club | null {
  const clubs = getClubsWithCustomDistances(customDistances);
  
  // Sort clubs by how close their distance is to the target distance
  const sortedClubs = [...clubs]
    .map(club => {
      const clubDistance = club.customDistance || club.distances[skillLevel];
      return {
        club,
        difference: Math.abs(distance - clubDistance)
      };
    })
    .sort((a, b) => a.difference - b.difference);
  
  return sortedClubs[0]?.club || null;
}
