import express from 'express'
const router = express.Router()
import { createReview, getUserReviews, getMyReviews } from '../controllers/reviewController.js'
import { protect } from '../middleware/authMiddleware.js'

router.route('/').post(protect, createReview)
router.route('/mine').get(protect, getMyReviews)
router.route('/:userId').get(getUserReviews)

export default router
