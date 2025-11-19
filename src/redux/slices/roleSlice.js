import { createSlice } from '@reduxjs/toolkit'

const initialState = { currentRole: 'member', currentUser: 'John Doe' }

const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    switchRole: (state, action) => { state.currentRole = action.payload },
    setUser: (state, action) => { state.currentUser = action.payload }
  }
})

export const { switchRole, setUser } = roleSlice.actions
export default roleSlice.reducer
