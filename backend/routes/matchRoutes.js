import express from 'express'
const router = express.Router()
import { createMatch, getMatches, updateMatch, completeMatch } from '../controllers/matchController.js'
import { protect } from '../middleware/authMiddleware.js'

router.route('/').get(protect, getMatches).post(protect, createMatch)
router.route('/:id').put(protect, updateMatch)
router.route('/:id/complete').put(protect, completeMatch)

export default router
