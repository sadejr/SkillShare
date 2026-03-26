import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config()
import connectDB from './config/db.js'
import Match from './models/matchModel.js'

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