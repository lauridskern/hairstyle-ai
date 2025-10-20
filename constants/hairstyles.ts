import { Hairstyle } from './types';

export const HAIRSTYLES: Hairstyle[] = [
  { id: '1', name: 'Pixie Cut', emoji: '💇‍♀️', category: 'short', creditCost: 1 },
  { id: '2', name: 'Bob Cut', emoji: '👩', category: 'short', creditCost: 1 },
  { id: '3', name: 'Long Waves', emoji: '🌊', category: 'long', creditCost: 1 },
  { id: '4', name: 'Beach Waves', emoji: '🏖️', category: 'long', creditCost: 1 },
  { id: '5', name: 'Afro', emoji: '🎭', category: 'curly', creditCost: 1 },
  { id: '6', name: 'Curly Bob', emoji: '🌀', category: 'curly', creditCost: 1 },
  { id: '7', name: 'Straight Long', emoji: '✨', category: 'straight', creditCost: 1 },
  { id: '8', name: 'Sleek Bob', emoji: '💫', category: 'straight', creditCost: 1 },
  { id: '9', name: 'Purple Ombre', emoji: '💜', category: 'colored', creditCost: 2 },
  { id: '10', name: 'Pink Hair', emoji: '🩷', category: 'colored', creditCost: 2 },
  { id: '11', name: 'Blue Streaks', emoji: '💙', category: 'colored', creditCost: 2 },
  { id: '12', name: 'Rainbow', emoji: '🌈', category: 'colored', creditCost: 3 },
  { id: '13', name: 'Mohawk', emoji: '🎸', category: 'short', creditCost: 1 },
  { id: '14', name: 'Braids', emoji: '🪢', category: 'long', creditCost: 2 },
  { id: '15', name: 'Ponytail', emoji: '🎀', category: 'long', creditCost: 1 },
  { id: '16', name: 'Man Bun', emoji: '🥖', category: 'long', creditCost: 1 },
  { id: '17', name: 'Buzz Cut', emoji: '✂️', category: 'short', creditCost: 1 },
  { id: '18', name: 'Messy Bun', emoji: '🎨', category: 'long', creditCost: 1 },
];

export const CREDITS_PER_HAIRSTYLE_PER_IMAGE = 1;
