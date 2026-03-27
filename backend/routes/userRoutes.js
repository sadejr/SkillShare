import express from 'express'
import rateLimit from 'express-rate-limit'
const router = express.Router()
import { registerUser, loginUser, getMe, getUserById } from '../controllers/userController.js'
import { protect } from '../middleware/authMiddleware.js'

const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { message: 'Too many accounts created from this IP, please try again after 15 minutes' },
  standardHeaders: true,
  legacyHeaders: false,
})

router.post('/', registerLimiter, registerUser)
router.post('/login', loginUser)
router.get('/me', protect, getMe)
router.get('/:id', getUserById)

export default router