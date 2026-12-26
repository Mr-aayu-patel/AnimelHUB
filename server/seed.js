import bcrypt from 'bcryptjs';
import { connectDB } from './config/db.js';
import { Listing } from './models/Listing.js';
import { User } from './models/User.js';

async function seed() {
  await connectDB();

  const existingListings = await Listing.countDocuments();
  if (existingListings > 0) {
    console.log(`[seed] Skipped: ${existingListings} listings already exist.`);
    process.exit(0);
  }

  const demoEmail = 'seller-demo@animal-hub.example';
  let seller = await User.findOne({ email: demoEmail });
  if (!seller) {
    const passwordHash = await bcrypt.hash('AnimalHub#Demo2026', 10);
    seller = await User.create({
      fullName: 'Patel Dairy Farm',
      email: demoEmail,
      phone: '+91 9876543210',
      passwordHash,
      role: 'seller',
      location: 'Nashik, MH',
      storeName: 'Patel Dairy Farm',
      verified: true,
    });
  }

  await Listing.insertMany([
    {
      ownerId: seller._id,
      kind: 'animal',
      category: 'livestock',
      subcategory: 'Cows & buffalo',
      title: 'Healthy cattle',
      subtitle: 'Verified seller',
      emoji: '🐄',
      price: 45000,
      location: 'Nashik, MH',
      distanceKm: 2.4,
      verified: true,
      availability: 'Available now',
      status: 'active',
      breed: 'Gir Cow',
      age: '3.5 years',
      gender: 'Female',
      condition: 'Healthy & vaccinated',
      healthInfo: 'Recent vet check completed. FMD and HS vaccinated.',
      description:
        'Well-cared dairy cow yielding fresh milk daily. Calm temperament, raised on natural fodder, ready for direct farm pickup or local transport.',
      sellerName: 'Patel Dairy Farm',
      sellerSince: '2024',
    },
    {
      ownerId: seller._id,
      kind: 'animal',
      category: 'livestock',
      subcategory: 'Goats & sheep',
      title: 'Goat',
      subtitle: 'Local seller',
      emoji: '🐐',
      price: 12500,
      location: 'Satpur, MH',
      distanceKm: 4.1,
      verified: false,
      availability: 'Available now',
      status: 'active',
      breed: 'Osmanabadi',
      age: '1.5 years',
      gender: 'Male',
      condition: 'Active & healthy',
      healthInfo: 'Dewormed last month with clean health record.',
      description:
        'Healthy local farm goat raised on green fodder and grains. Suitable for farming or breeding.',
      sellerName: 'Ramesh Agro',
      sellerSince: '2025',
    },
    {
      ownerId: seller._id,
      kind: 'animal',
      category: 'pets',
      subcategory: 'Dogs',
      title: 'Pet dog',
      subtitle: 'Vaccinated',
      emoji: '🐕',
      price: 18000,
      location: 'College Road, MH',
      distanceKm: 3.2,
      verified: true,
      availability: 'Available now',
      status: 'active',
      breed: 'Golden Retriever',
      age: '8 months',
      gender: 'Male',
      condition: 'Playful & house-trained',
      healthInfo: 'All core vaccinations and rabies shot completed with booklet.',
      description:
        'Friendly, affectionate family companion raised indoors. Enjoys walks and gets along well with children.',
      sellerName: 'Green Paws Kennel',
      sellerSince: '2023',
    },
    {
      ownerId: seller._id,
      kind: 'product',
      category: 'products',
      subcategory: 'Feed & nutrition',
      title: 'Premium animal feed',
      subtitle: 'Verified seller',
      emoji: '🌾',
      price: 1200,
      location: 'Panchavati, MH',
      distanceKm: 1.8,
      verified: true,
      availability: '25 bags in stock',
      status: 'active',
      quantity: '50 kg bag',
      condition: 'Fresh stock',
      healthInfo: 'High-protein balanced cattle and goat feed with essential minerals.',
      description:
        'Nutrient-rich farm feed formulated for better digestion, energy, and daily milk yield. Pickup or local delivery available.',
      sellerName: 'Kisan Nutrition Store',
      sellerSince: '2022',
    },
  ]);

  console.log('[seed] Created demo seller and 4 initial Animal-Hub listings.');
  process.exit(0);
}

seed().catch((error) => {
  console.error('[seed] Failed:', error.message);
  process.exit(1);
});
