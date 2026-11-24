import { createSlice } from '@reduxjs/toolkit'

export const activeuserSlice = createSlice({

  name: 'activeuser',
  initialState: {
    value: localStorage.getItem("userinfo") ?
      JSON.parse(localStorage.getItem("userinfo")) : null

  },

  reducers: {
    activeuserinfo: (state, action) => {
      // console.log(state.value)
      // console.log(action.payload)

      state.value = action.payload

    },

  }
})

export const { activeuserinfo } = activeuserSlice.actions

export default activeuserSlice.reducer



