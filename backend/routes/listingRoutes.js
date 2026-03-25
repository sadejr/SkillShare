import express from 'express'
const router = express.Router()
import {
  getListings,
  getListing,
  getMyListings,
  createListing,
  updateListing,
  deleteListing,
} from '../controllers/listingController.js'
import { protect } from '../middleware/authMiddleware.js'

router.route('/').get(getListings).post(protect, createListing)
router.route('/mine').get(protect, getMyListings)
router.route('/:id').get(getListing).put(protect, updateListing).delete(protect, deleteListing)

export default router