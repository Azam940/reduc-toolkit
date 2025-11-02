import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  value: 0,
  products: [],
  users: [],
  loading: false
}

export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.value += 1
        },
        desc: (state) => {
            if(state.value > 0)
            state.value -= 1
        },
        incrementByAmount: (state, action) => {
            state.value += action.payload
        }
    }
})

export const {increment, desc, incrementByAmount} = counterSlice.actions

export default counterSlice.reducer