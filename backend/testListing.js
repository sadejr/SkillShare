const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });
const connectDB = require('./config/db');
const Listing = require('./models/listingModel');

const testListing = async () => {
  await connectDB();

  const fakeUserId = new mongoose.Types.ObjectId();

  const listing = await Listing.create({
    user: fakeUserId,
    skillOffered: 'JavaScript',
    skillWanted: 'Guitar',
    description: 'I can teach JS basics, want to learn guitar',
    category: 'Programming',
    experienceLevel: 'intermediate',
  });

  console.log('✅ Listing created:', listing.skillOffered, '↔', listing.skillWanted);
  console.log('✅ Default status:', listing.status === 'open');

  try {
    await Listing.create({
      user: fakeUserId,
      skillOffered: 'Test',
      skillWanted: 'Test',
      description: 'Test',
      category: 'Test',
      experienceLevel: 'expert',
    });
    console.log('❌ Should have thrown validation error');
  } catch (err) {
    console.log('✅ Enum validation works — invalid level rejected');
  }

  await Listing.deleteOne({ _id: listing._id });
  console.log('✅ Cleaned up');
  process.exit();
};

testListing();