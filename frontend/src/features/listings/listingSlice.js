import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import listingService from './listingService'

const initialState = {
  listings: [],
  listing: null,
  myListings: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
}

export const getListings = createAsyncThunk('listings/getAll', async (params, thunkAPI) => {
  try {
    return await listingService.getListings(params)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const getListing = createAsyncThunk('listings/get', async (id, thunkAPI) => {
  try {
    return await listingService.getListing(id)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const getMyListings = createAsyncThunk('listings/getMine', async (_, thunkAPI) => {
  try {
    return await listingService.getMyListings()
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const createListing = createAsyncThunk('listings/create', async (listingData, thunkAPI) => {
  try {
    return await listingService.createListing(listingData)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const deleteListing = createAsyncThunk('listings/delete', async (id, thunkAPI) => {
  try {
    return await listingService.deleteListing(id)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const listingSlice = createSlice({
  name: 'listings',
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
      .addCase(getListings.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getListings.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.listings = action.payload
      })
      .addCase(getListings.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getListing.pending, (state) => {
        state.isLoading = true
        state.listing = null
      })
      .addCase(getListing.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.listing = action.payload
      })
      .addCase(getListing.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(getMyListings.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getMyListings.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.myListings = action.payload
      })
      .addCase(getMyListings.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(createListing.pending, (state) => {
        state.isLoading = true
      })
      .addCase(createListing.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.myListings.push(action.payload)
      })
      .addCase(createListing.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(deleteListing.fulfilled, (state, action) => {
        state.myListings = state.myListings.filter((l) => l._id !== action.meta.arg)
      })
  },
})

export const { reset } = listingSlice.actions
export default listingSlice.reducer
