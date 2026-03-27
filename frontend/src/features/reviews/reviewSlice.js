import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import reviewService from './reviewService'

const initialState = {
  reviews: [],
  myReviews: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
}

export const createReview = createAsyncThunk('reviews/create', async (reviewData, thunkAPI) => {
  try {
    return await reviewService.createReview(reviewData)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const getUserReviews = createAsyncThunk('reviews/getByUser', async (userId, thunkAPI) => {
  try {
    return await reviewService.getUserReviews(userId)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const getMyReviews = createAsyncThunk('reviews/getMine', async (_, thunkAPI) => {
  try {
    return await reviewService.getMyReviews()
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false
      state.isError = false
      state.isSuccess = false
      state.message = ''
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createReview.pending, (state) => {
        state.isLoading = true
      })
      .addCase(createReview.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.reviews.push(action.payload)
      })
      .addCase(createReview.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getUserReviews.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getUserReviews.fulfilled, (state, action) => {
        state.isLoading = false
        state.reviews = action.payload
      })
      .addCase(getUserReviews.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getMyReviews.fulfilled, (state, action) => {
        state.myReviews = action.payload
      })
  },
})

export const { reset } = reviewSlice.actions
export default reviewSlice.reducer
