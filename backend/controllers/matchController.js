import asyncHandler from 'express-async-handler'
import Match from '../models/matchModel.js'
import Listing from '../models/listingModel.js'

// @desc    Create a match request
// @route   POST /api/matches
// @access  Private
const createMatch = asyncHandler(async (req, res) => {
  const { listing: listingId, message } = req.body

  if (!listingId) {
    res.status(400)
    throw new Error('Please provide a listing ID')
  }

  const listing = await Listing.findById(listingId)

  if (!listing) {
    res.status(404)
    throw new Error('Listing not found')
  }

  // Cannot request your own listing
  if (listing.user.toString() === req.user._id.toString()) {
    res.status(400)
    throw new Error('Cannot request your own listing')
  }

  const match = await Match.create({
    listing: listingId,
    requester: req.user._id,
    owner: listing.user,
    message: message || '',
  })

  res.status(201).json(match)
})

// @desc    Get matches for logged in user (incoming and outgoing)
// @route   GET /api/matches
// @access  Private
const getMatches = asyncHandler(async (req, res) => {
  const matches = await Match.find({
    $or: [{ requester: req.user._id }, { owner: req.user._id }],
  })
    .populate('listing', 'skillOffered skillWanted')
    .populate('requester', 'name email')
    .populate('owner', 'name email')

  res.json(matches)
})

// @desc    Update match status (accept or decline)
// @route   PUT /api/matches/:id
// @access  Private (listing owner only)
const updateMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.id)

  if (!match) {
    res.status(404)
    throw new Error('Match not found')
  }

  // Only the listing owner can accept or decline
  if (match.owner.toString() !== req.user._id.toString()) {
    res.status(401)
    throw new Error('Not authorized to update this match')
  }

  const { status } = req.body

  if (!['accepted', 'declined'].includes(status)) {
    res.status(400)
    throw new Error('Status must be accepted or declined')
  }

  match.status = status
  const updatedMatch = await match.save()

  res.json(updatedMatch)
})

// @desc    Mark match as completed
// @route   PUT /api/matches/:id/complete
// @access  Private (either participant)
const completeMatch = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.id)

  if (!match) {
    res.status(404)
    throw new Error('Match not found')
  }

  const userId = req.user._id.toString()
  const isParticipant =
    match.owner.toString() === userId || match.requester.toString() === userId

  if (!isParticipant) {
    res.status(401)
    throw new Error('Not authorized')
  }

  if (match.status !== 'accepted') {
    res.status(400)
    throw new Error('Can only complete an accepted match')
  }

  match.status = 'completed'
  const updatedMatch = await match.save()

  res.json(updatedMatch)
})

export { createMatch, getMatches, updateMatch, completeMatch }
