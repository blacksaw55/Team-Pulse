import { configureStore } from '@reduxjs/toolkit'
import membersReducer from './slices/membersSlice'
import roleReducer from './slices/roleSlice'
import uiReducer from './slices/uiSlice'

const STORAGE_KEY = 'team_pulse_v2'
const loadState = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if(!s) return undefined
    return JSON.parse(s)
  } catch(e){ return undefined }
}
const saveState = (state) => {
  try{
    const toSave = {
      members: state.members,
      role: state.role,
      ui: state.ui
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave))
  }catch(e){}
}

const preloaded = loadState()

export const store = configureStore({
  reducer: {
    members: membersReducer,
    role: roleReducer,
    ui: uiReducer
  },
  preloadedState: preloaded
})

store.subscribe(()=>{
  saveState(store.getState())
})
