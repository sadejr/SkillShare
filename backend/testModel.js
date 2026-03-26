import dotenv from 'dotenv'
dotenv.config()
import connectDB from './config/db.js'
import User from './models/userModel.js'

const testUser = async () => {
  await connectDB();

  // Test 1: Create a valid user
  const user = await User.create({
    name: 'Test User',
    email: 'test@test.com',
    password: 'hashedpassword123',
    bio: 'I love coding',
    skillsOffered: ['JavaScript', 'React'],
    skillsWanted: ['Python', 'Machine Learning']
  });
  console.log('✅ User created:', user.name, user.email);
  console.log('✅ Timestamps exist:', !!user.createdAt, !!user.updatedAt);
  console.log('✅ Default rating:', user.rating === 0);

  // Test 2: Try creating user without required fields
  try {
    await User.create({ name: 'No Email' });
    console.log('❌ Should have thrown validation error');
  } catch (err) {
    console.log('✅ Validation works — missing email caught');
  }

  // Cleanup
  await User.deleteOne({ email: 'test@test.com' });
  console.log('✅ Test user cleaned up');
  process.exit();
};
testUser();