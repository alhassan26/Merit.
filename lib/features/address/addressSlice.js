import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

// Async thunks
export const fetchAddresses = createAsyncThunk('address/fetchAddresses', async (_, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/addresses')
    const data = await res.json()
    if (!data.success) throw new Error(data.error || 'Failed to fetch addresses')
    return data.data
  } catch (error) {
    return rejectWithValue(error.message || 'Failed to fetch addresses')
  }
})

export const addAddress = createAsyncThunk('address/addAddress', async (addressData, { rejectWithValue }) => {
  try {
    const res = await fetch('/api/addresses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(addressData),
    })
    const data = await res.json()
    if (!data.success) throw new Error(data.error || 'Failed to add address')
    return data.data
  } catch (error) {
    return rejectWithValue(error.message || 'Failed to add address')
  }
})

export const deleteAddress = createAsyncThunk('address/deleteAddress', async (addressId, { rejectWithValue }) => {
  try {
    const res = await fetch(`/api/addresses/${addressId}`, { method: 'DELETE' })
    const data = await res.json()
    if (!data.success) throw new Error(data.error || 'Failed to delete address')
    return addressId
  } catch (error) {
    return rejectWithValue(error.message || 'Failed to delete address')
  }
})

const addressSlice = createSlice({
  name: 'address',
  initialState: {
    list: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearAddresses: (state) => {
      state.list = []
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchAddresses
      .addCase(fetchAddresses.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAddresses.fulfilled, (state, action) => {
        state.loading = false
        state.list = action.payload
      })
      .addCase(fetchAddresses.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // addAddress
      .addCase(addAddress.pending, (state) => {
        state.loading = true
      })
      .addCase(addAddress.fulfilled, (state, action) => {
        state.loading = false
        state.list.unshift(action.payload)
      })
      .addCase(addAddress.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      // deleteAddress
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.list = state.list.filter((addr) => addr.id !== action.payload)
      })
  },
})

export const { clearAddresses } = addressSlice.actions
export default addressSlice.reducer