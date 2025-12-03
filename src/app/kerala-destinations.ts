
export interface Destination {
  id: string; 
  name: string;
  category: 'Mountain' | 'Beach' | 'City' | 'Nature' | 'Backwaters';
  imageUrl: string;
}


export const KERALA_DESTINATIONS: Destination[] = [
  {
    id: 'munnar',
    name: 'Munnar',
    category: 'Mountain',
    imageUrl: 'http://localhost:3000/images/munnar.jpg'
  },
  {
    id: 'varkala',
    name: 'Varkala',
    category: 'Beach',
    imageUrl: 'https://images.pexels.com/photos/1032650/pexels-photo-1032650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'kochi',
    name: 'Kochi',
    category: 'City',
    imageUrl: 'http://localhost:3000/images/kochi1.jpg'
  },
  {
    id: 'thekkady',
    name: 'Thekkady',
    category: 'Nature',
    imageUrl: 'https://images.pexels.com/photos/247431/pexels-photo-247431.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'alleppey',
    name: 'Alleppey',
    category: 'Backwaters',
    imageUrl: 'http://localhost:3000/images/backwaters.jpg'
  },
  {
    id: 'kovalam',
    name: 'Kovalam',
    category: 'Beach',
    imageUrl: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'wayanad',
    name: 'Wayanad',
    category: 'Mountain',
    imageUrl: 'https://images.pexels.com/photos/16725257/pexels-photo-16725257.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'kumarakom',
    name: 'Kumarakom',
    category: 'Backwaters',
    imageUrl: 'https://images.pexels.com/photos/14730076/pexels-photo-14730076.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];
