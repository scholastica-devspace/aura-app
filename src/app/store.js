import { configureStore } from '@reduxjs/toolkit'

//import manually
import activeuserSlice from '../features/counter/activeuserSlice'



export const store = configureStore({
  reducer: {
    activeuser: activeuserSlice
  }
})


