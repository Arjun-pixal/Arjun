export interface Ride {
  id: string;
  name: string;
  description: string;
  thrillLevel: 'High' | 'Medium' | 'Low';
  category: 'Thrill' | 'Family' | 'Relaxing';
  imagePlaceholder: string;
}

export const waterRides: Ride[] = [
  { id: 'cyclone', name: 'Cyclone', description: 'Experience the exhilarating swirl of the Cyclone.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Cyclone' },
  { id: 'welcome-shower', name: 'Welcome Shower', description: 'A refreshing start to your adventure.', thrillLevel: 'Low', category: 'Relaxing', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Welcome+Shower' },
  { id: 'multi-play-system', name: 'Multi Play System', description: 'Fun for everyone with multiple interactive features.', thrillLevel: 'Medium', category: 'Family', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Multi+Play+System' },
  { id: 'water-chute', name: 'Water Chute', description: 'Slide down at high speeds into a splash pool.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Water+Chute' },
  { id: 'spiral-slides', name: 'Spiral Slides', description: 'Twist and turn through our signature spiral slides.', thrillLevel: 'Medium', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Spiral+Slides' },
  { id: 'boomerang', name: 'Boomerang', description: 'Feel the gravity-defying drop and climb.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Boomerang' },
  { id: 'aqua-bowl', name: 'Aqua Bowl', description: 'Spin around the bowl before the final splash.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Aqua+Bowl' },
  { id: 'mat-multislide', name: 'Mat Multislide', description: 'Race your friends on this multi-lane slide.', thrillLevel: 'Medium', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Mat+Multislide' },
  { id: 'umbrella-slide', name: 'Umbrella Slide', description: 'A gentle slide under a water umbrella.', thrillLevel: 'Low', category: 'Relaxing', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Umbrella+Slide' },
  { id: 'lazy-river', name: 'Lazy River', description: 'Relax and float along the gentle current.', thrillLevel: 'Low', category: 'Relaxing', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Lazy+River' },
  { id: 'crazy-river', name: 'Crazy River', description: 'A more adventurous take on the traditional river float.', thrillLevel: 'Medium', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Crazy+River' },
  { id: 'float-riders', name: 'Float Riders', description: 'Enjoy the waves on our comfortable floats.', thrillLevel: 'Medium', category: 'Family', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Float+Riders' },
  { id: 'free-fall', name: 'Free Fall', description: 'A vertical drop that will take your breath away.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Free+Fall' },
  { id: 'wave-pool', name: 'Wave Pool', description: 'Experience the ocean right here in Madurai.', thrillLevel: 'Medium', category: 'Family', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Wave+Pool' },
  { id: 'dry-raft', name: 'Dry Raft', description: 'A unique rafting experience on water.', thrillLevel: 'Medium', category: 'Family', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Dry+Raft' },
  { id: 'side-winder', name: 'Side Winder', description: 'Slide side-to-side in this thrilling attraction.', thrillLevel: 'High', category: 'Thrill', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Side+Winder' },
  { id: 'family-ride', name: 'Family Ride', description: 'The perfect ride for the whole family to enjoy together.', thrillLevel: 'Low', category: 'Family', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Family+Ride' },
  { id: 'coutrallam', name: 'Coutrallam', description: 'Our signature 70-foot artificial waterfall.', thrillLevel: 'Medium', category: 'Relaxing', imagePlaceholder: 'https://placehold.co/600x400/0077be/ffffff?text=Coutrallam' },
];
