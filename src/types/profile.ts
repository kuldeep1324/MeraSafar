export interface MemoryAlbum {
  id: string;
  city: string;
  subLocations: string[];
  photoCount: number; // max 20
  coverColor: string;
  dateVisited: string;
}

export interface ContributedGuide {
  id: string;
  city: string;
  title: string;
  helpfulVotes: number;
  date: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  bio: string;
  isLocalExpert: boolean;
  badges: string[];
  stats: {
    tripsLogged: number;
    helpfulVotes: number;
    citiesExplored: number;
  };
  albums: MemoryAlbum[];
  guides: ContributedGuide[];
}
