
export interface Park {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  category: 'Savannah' | 'Mountain' | 'Marine' | 'Forest';
  highlights: string[];
}

export interface Wildlife {
  name: string;
  scientificName: string;
  status: 'Endangered' | 'Vulnerable' | 'Least Concern' | 'Near Threatened';
  description: string;
  habitat: string;
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}
