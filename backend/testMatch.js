const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config({ path: '../.env' });
const connectDB = require('./config/db');
const Match = require('./models/matchModel');

const testMatch = async () => {
  await connectDB();

  const fakeId = new mongoose.Types.ObjectId();

  const match = await Match.create({
    listing: fakeId,
    requester: fakeId,
    owner: fakeId,
    status: 'pending',
    message: 'Let\'s swap skills',
  });

  console.log('✅ Match created:', match.status);

  try {
    await Match.create({
      listing: fakeId,
      requester: fakeId,
      owner: fakeId,
      status: 'invalid',
    });
    console.log('❌ Should have thrown invalid status');
  } catch (error) {
    console.log('✅ Enum validation works for status');
  }

  await Match.deleteOne({ _id: match._id });
  console.log('✅ Cleaned up');
  process.exit();
};

testMatch();