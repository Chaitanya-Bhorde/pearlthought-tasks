export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  education?: string;
  experience: string;
  image: string;
  rating: number;
  reviews?: string;
  patients: string;
  about: string;
  availability?: string;
  availableDates: string[];
  timeSlots: string[];
}

export interface UserProfile {
  name: string;
  location: string;
  avatar: string;
}