
export interface Room {
  id: string;
  name: string;
  type: 'Standard' | 'Deluxe' | 'Suite' | 'Family';
  price: number;
  description: string;
  amenities: string[];
  capacity: number;
  imageKey: string;
}

export const ROOMS: Room[] = [
  {
    id: 'room-1',
    name: 'Executive Deluxe Room',
    type: 'Deluxe',
    price: 3500,
    description: 'A spacious and elegantly designed room featuring modern decor and premium comforts for a spiritual retreat.',
    amenities: ['Air Conditioning', 'Free WiFi', 'Flat Screen TV', 'Hot Water', 'Coffee Maker'],
    capacity: 2,
    imageKey: 'deluxe-room'
  },
  {
    id: 'room-2',
    name: 'Om Sai Royal Suite',
    type: 'Suite',
    price: 5500,
    description: 'Experience ultimate luxury with a separate living area, plush bedding, and panoramic views of the Shirdi landscape.',
    amenities: ['Mini Bar', 'Bathtub', 'Balcony', 'Room Service', 'Air Conditioning', 'Premium Linen'],
    capacity: 3,
    imageKey: 'suite-room'
  },
  {
    id: 'room-3',
    name: 'Standard Serenity Room',
    type: 'Standard',
    price: 2200,
    description: 'A cozy and clean room perfect for pilgrims looking for comfort and convenience near the temple.',
    amenities: ['Free WiFi', 'Hot Water', 'Daily Housekeeping', 'Power Backup'],
    capacity: 2,
    imageKey: 'standard-room'
  },
  {
    id: 'room-4',
    name: 'Family Gathering Suite',
    type: 'Family',
    price: 4800,
    description: 'Designed for larger groups or families traveling together, offering multiple beds and shared space.',
    amenities: ['Interconnected Rooms', 'Multiple Beds', 'Kid Friendly', 'WiFi', 'Air Conditioning'],
    capacity: 4,
    imageKey: 'deluxe-room'
  }
];
