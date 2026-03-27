import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'
import generateToken from '../utils/generateToken.js'
import bcrypt from 'bcryptjs'

// @desc    Register a new user
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Please add all fields')
  }

  if (name.trim().length < 4) {
    res.status(400)
    throw new Error('Name must be at least 4 characters')
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    res.status(400)
    throw new Error('Invalid email address')
  }

  if (password.length < 8) {
    res.status(400)
    throw new Error('Password must be at least 8 characters')
  }
  if (!/[A-Z]/.test(password)) {
    res.status(400)
    throw new Error('Password must contain at least one uppercase letter')
  }
  if (!/[0-9]/.test(password)) {
    res.status(400)
    throw new Error('Password must contain at least one number')
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    res.status(400)
    throw new Error('Password must contain at least one special character')
  }

  // Check if user exists
  const userExists = await User.findOne({ email })

  if (userExists) {
    res.status(400)
    throw new Error('User already exists')
  }

  // Hash password
  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)

  // Create user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  })

  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    })
  } else {
    res.status(400)
    throw new Error('Invalid user data')
  }
})

// @desc    Authenticate a user
// @route   POST /api/users/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  // Check for user email
  const user = await User.findOne({ email })

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
    })
  } else {
    res.status(401)
    throw new Error('Invalid credentials')
  }
})

// @desc    Get user data
// @route   GET /api/users/me
// @access  Private
const getMe = asyncHandler(async (req, res) => {
  const user = {
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    bio: req.user.bio,
    skillsOffered: req.user.skillsOffered,
    skillsWanted: req.user.skillsWanted,
    rating: req.user.rating,
    reviewCount: req.user.reviewCount,
  }
  res.status(200).json(user)
})

// @desc    Get public user profile by ID
// @route   GET /api/users/:id
// @access  Public
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select(
    'name bio skillsOffered skillsWanted rating reviewCount'
  )

  if (!user) {
    res.status(404)
    throw new Error('User not found')
  }

  res.json(user)
})

export { registerUser, loginUser, getMe, getUserById }