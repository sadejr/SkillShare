import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import matchService from './matchService'

const initialState = {
  matches: [],
  isLoading: false,
  isError: false,
  isSuccess: false,
  message: '',
}

export const getMatches = createAsyncThunk('matches/getAll', async (_, thunkAPI) => {
  try {
    return await matchService.getMatches()
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const createMatch = createAsyncThunk('matches/create', async (matchData, thunkAPI) => {
  try {
    return await matchService.createMatch(matchData)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const updateMatch = createAsyncThunk('matches/update', async (data, thunkAPI) => {
  try {
    return await matchService.updateMatch(data)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const completeMatch = createAsyncThunk('matches/complete', async (id, thunkAPI) => {
  try {
    return await matchService.completeMatch(id)
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const matchSlice = createSlice({
  name: 'matches',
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
      .addCase(getMatches.pending, (state) => {
        state.isLoading = true
      })
      .addCase(getMatches.fulfilled, (state, action) => {
        state.isLoading = false
        state.matches = action.payload
      })
      .addCase(getMatches.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(createMatch.pending, (state) => {
        state.isLoading = true
      })
      .addCase(createMatch.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.matches.push(action.payload)
      })
      .addCase(createMatch.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(updateMatch.fulfilled, (state, action) => {
        const index = state.matches.findIndex((m) => m._id === action.payload._id)
        if (index !== -1) state.matches[index] = action.payload
      })
      .addCase(completeMatch.fulfilled, (state, action) => {
        const index = state.matches.findIndex((m) => m._id === action.payload._id)
        if (index !== -1) state.matches[index] = action.payload
      })
      .addCase(completeMatch.rejected, (state, action) => {
        state.isError = true
        state.message = action.payload
      })
  },
})

export const { reset } = matchSlice.actions
export default matchSlice.reducer
