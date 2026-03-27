import asyncHandler from 'express-async-handler'
import Message from '../models/messageModel.js'
import Match from '../models/matchModel.js'

const isParticipant = (match, userId) => {
  const uid = userId.toString()
  return match.owner.toString() === uid || match.requester.toString() === uid
}

// @desc    Get messages for a match
// @route   GET /api/messages/:matchId
// @access  Private
const getMessages = asyncHandler(async (req, res) => {
  const match = await Match.findById(req.params.matchId)
  if (!match) {
    res.status(404)
    throw new Error('Match not found')
  }
  if (!isParticipant(match, req.user._id)) {
    res.status(401)
    throw new Error('Not authorized')
  }

  const messages = await Message.find({ match: req.params.matchId })
    .populate('sender', 'name')
    .sort({ createdAt: 1 })

  res.json(messages)
})

// @desc    Send a message
// @route   POST /api/messages
// @access  Private
const sendMessage = asyncHandler(async (req, res) => {
  const { matchId, content } = req.body

  if (!matchId || !content?.trim()) {
    res.status(400)
    throw new Error('Match ID and content are required')
  }

  const match = await Match.findById(matchId)
  if (!match) {
    res.status(404)
    throw new Error('Match not found')
  }
  if (match.status !== 'accepted') {
    res.status(400)
    throw new Error('Can only message in active swaps')
  }
  if (!isParticipant(match, req.user._id)) {
    res.status(401)
    throw new Error('Not authorized')
  }

  const message = await Message.create({
    match: matchId,
    sender: req.user._id,
    content: content.trim(),
  })

  const populated = await message.populate('sender', 'name')
  res.status(201).json(populated)
})

export { getMessages, sendMessage }
