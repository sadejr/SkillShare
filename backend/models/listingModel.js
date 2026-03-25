import mongoose from 'mongoose'

const listingSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    skillOffered: {
      type: String,
      required: [true, 'Please add a skill offered'],
    },
    skillWanted: {
      type: String,
      required: [true, 'Please add a skill wanted'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
    },
    experienceLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: [true, 'Please add an experience level'],
    },
    status: {
      type: String,
      enum: ['open', 'matched', 'closed'],
      default: 'open',
    },
  },
  {
    timestamps: true,
  }
)

const Listing = mongoose.model('Listing', listingSchema)

export default Listing