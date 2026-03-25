import asyncHandler from 'express-async-handler'
import Listing from '../models/listingModel.js'

// @desc    Get all listings
// @route   GET /api/listings
// @access  Public
const getListings = asyncHandler(async (req, res) => {
  let query = {}

  // Filter by skill (searches in both offered and wanted)
  if (req.query.skill) {
    query.$or = [
      { skillOffered: { $regex: req.query.skill, $options: 'i' } },
      { skillWanted: { $regex: req.query.skill, $options: 'i' } },
    ]
  }

  // Filter by category
  if (req.query.category) {
    query.category = { $regex: req.query.category, $options: 'i' }
  }

  // Filter by experience level
  if (req.query.level) {
    query.experienceLevel = { $regex: req.query.level, $options: 'i' }
  }

  const listings = await Listing.find(query).populate('user', 'name email')
  res.json(listings)
})

// @desc    Get single listing
// @route   GET /api/listings/:id
// @access  Public
const getListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id).populate('user', 'name email')

  if (listing) {
    res.json(listing)
  } else {
    res.status(404)
    throw new Error('Listing not found')
  }
})

// @desc    Get user's listings
// @route   GET /api/listings/mine
// @access  Private
const getMyListings = asyncHandler(async (req, res) => {
  const listings = await Listing.find({ user: req.user._id })
  res.json(listings)
})

// @desc    Create new listing
// @route   POST /api/listings
// @access  Private
const createListing = asyncHandler(async (req, res) => {
  const { skillOffered, skillWanted, description, category, experienceLevel } = req.body

  if (!skillOffered || !skillWanted || !description || !category || !experienceLevel) {
    res.status(400)
    throw new Error('Please add all fields')
  }

  const listing = await Listing.create({
    user: req.user._id,
    skillOffered,
    skillWanted,
    description,
    category,
    experienceLevel,
  })

  res.status(201).json(listing)
})

// @desc    Update listing
// @route   PUT /api/listings/:id
// @access  Private
const updateListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id)

  if (!listing) {
    res.status(404)
    throw new Error('Listing not found')
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the listing user
  if (listing.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  const updatedListing = await Listing.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  })

  res.json(updatedListing)
})

// @desc    Delete listing
// @route   DELETE /api/listings/:id
// @access  Private
const deleteListing = asyncHandler(async (req, res) => {
  const listing = await Listing.findById(req.params.id)

  if (!listing) {
    res.status(404)
    throw new Error('Listing not found')
  }

  // Check for user
  if (!req.user) {
    res.status(401)
    throw new Error('User not found')
  }

  // Make sure the logged in user matches the listing user
  if (listing.user.toString() !== req.user.id) {
    res.status(401)
    throw new Error('User not authorized')
  }

  await listing.deleteOne()

  res.json({ message: 'Listing removed' })
})

export { getListings, getListing, getMyListings, createListing, updateListing, deleteListing }