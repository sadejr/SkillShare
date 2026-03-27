import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../features/auth/authSlice'
import listingReducer from '../features/listings/listingSlice'
import matchReducer from '../features/matches/matchSlice'
import reviewReducer from '../features/reviews/reviewSlice'
import messageReducer from '../features/messages/messageSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    listings: listingReducer,
    matches: matchReducer,
    reviews: reviewReducer,
    messages: messageReducer,
  },
})
