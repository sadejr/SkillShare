import asyncHandler from 'express-async-handler'
import Review from '../models/reviewModel.js'
import Match from '../models/matchModel.js'
import User from '../models/userModel.js'

// @desc    Create a review for a completed swap
// @route   POST /api/reviews
// @access  Private
const createReview = asyncHandler(async (req, res) => {
  const { match: matchId, rating, comment } = req.body

  if (!matchId || !rating) {
    res.status(400)
    throw new Error('Please provide match ID and rating')
  }

  const match = await Match.findById(matchId)

  if (!match) {
    res.status(404)
    throw new Error('Match not found')
  }

  // Can only review completed swaps
  if (match.status !== 'completed') {
    res.status(400)
    throw new Error('Can only review completed swaps')
  }

  const userId = req.user._id.toString()
  const isParticipant =
    match.owner.toString() === userId || match.requester.toString() === userId

  if (!isParticipant) {
    res.status(401)
    throw new Error('Not authorized to review this swap')
  }

  // Cannot review same match twice
  const alreadyReviewed = await Review.findOne({
    match: matchId,
    reviewer: req.user._id,
  })

  if (alreadyReviewed) {
    res.status(400)
    throw new Error('Already reviewed this swap')
  }

  // Reviewee is the other participant
  const revieweeId =
    match.owner.toString() === userId ? match.requester : match.owner

  const review = await Review.create({
    match: matchId,
    reviewer: req.user._id,
    reviewee: revieweeId,
    rating,
    comment: comment || '',
  })

  // Recalculate reviewee's average rating
  const allReviews = await Review.find({ reviewee: revieweeId })
  const avgRating =
    allReviews.reduce((acc, r) => acc + r.rating, 0) / allReviews.length

  await User.findByIdAndUpdate(revieweeId, {
    rating: Math.round(avgRating * 10) / 10,
    reviewCount: allReviews.length,
  })

  res.status(201).json(review)
})

// @desc    Get reviews for a user
// @route   GET /api/reviews/:userId
// @access  Public
const getUserReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ reviewee: req.params.userId }).populate(
    'reviewer',
    'name'
  )

  res.json(reviews)
})

// @desc    Get reviews submitted by the current user
// @route   GET /api/reviews/mine
// @access  Private
const getMyReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ reviewer: req.user._id })
  res.json(reviews)
})

export { createReview, getUserReviews, getMyReviews }
