export interface Hairstyle {
  id: string;
  name: string;
  emoji: string;
  category: 'short' | 'long' | 'curly' | 'straight' | 'colored';
  creditCost: number;
}

export interface UserImage {
  id: string;
  uri: string;
  timestamp: number;
}

export interface SelectedHairstyle extends Hairstyle {
  selected: boolean;
}
