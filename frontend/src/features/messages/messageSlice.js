import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import messageService from './messageService'

const initialState = {
  messagesByMatch: {},
  isLoading: false,
  isError: false,
  message: '',
}

export const getMessages = createAsyncThunk('messages/get', async (matchId, thunkAPI) => {
  try {
    const data = await messageService.getMessages(matchId)
    return { matchId, data }
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const sendMessage = createAsyncThunk('messages/send', async (payload, thunkAPI) => {
  try {
    const data = await messageService.sendMessage(payload)
    return { matchId: payload.matchId, data }
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const messageSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getMessages.pending, (state) => {
        state.isLoading = true
        state.isError = false
      })
      .addCase(getMessages.fulfilled, (state, action) => {
        state.isLoading = false
        state.messagesByMatch[action.payload.matchId] = action.payload.data
      })
      .addCase(getMessages.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        const { matchId, data } = action.payload
        if (!state.messagesByMatch[matchId]) state.messagesByMatch[matchId] = []
        state.messagesByMatch[matchId].push(data)
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.isError = true
        state.message = action.payload
      })
  },
})

export default messageSlice.reducer
