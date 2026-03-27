import express from 'express'
const router = express.Router()
import { getMessages, sendMessage } from '../controllers/messageController.js'
import { protect } from '../middleware/authMiddleware.js'

router.post('/', protect, sendMessage)
router.get('/:matchId', protect, getMessages)

export default router
