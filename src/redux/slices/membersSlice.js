import { createSlice, nanoid } from '@reduxjs/toolkit'
import { addDays } from 'date-fns'

const now = new Date()
const TEN_MIN = 10 * 60 * 1000

const initialMembers = [
  { id: 'm1', name: 'Alice', status: 'Working', lastActive: now.toISOString(), tasks: [
      { id: 't1', title: 'Design header', due: addDays(now,2).toISOString(), progress: 30, completed: false },
      { id: 't2', title: 'Fix navbar', due: addDays(now,5).toISOString(), progress: 0, completed: false }
    ] },
  { id: 'm2', name: 'Bob', status: 'Break', lastActive: now.toISOString(), tasks: [] },
  { id: 'm3', name: 'Charlie', status: 'Meeting', lastActive: now.toISOString(), tasks: [
      { id: 't3', title: 'Prepare slides', due: addDays(now,1).toISOString(), progress: 70, completed: false }
    ] },
  { id: 'm4', name: 'Diana', status: 'Offline', lastActive: now.toISOString(), tasks: [] }
]

const membersSlice = createSlice({
  name: 'members',
  initialState: { list: initialMembers, filter: 'all', sortBy: 'default' },
  reducers: {
    setMembers: (state, action) => { state.list = action.payload },
    updateStatus: (state, action) => {
      const { id, status } = action.payload
      const m = state.list.find(x => x.id === id)
      if (m) { m.status = status; m.lastActive = new Date().toISOString() }
    },
    assignTask: {
      reducer: (state, action) => {
        const { memberId, task } = action.payload
        const m = state.list.find(x => x.id === memberId)
        if (m) {
          m.tasks = m.tasks || []
          m.tasks.push(task)
          m.lastActive = new Date().toISOString()
        }
      },
      prepare: ({ memberId, title, due }) => {
        return { payload: { memberId, task: { id: nanoid(), title, due, progress: 0, completed: false } } }
      }
    },
    updateTaskProgress: (state, action) => {
      const { memberId, taskId, delta } = action.payload
      const m = state.list.find(x => x.id === memberId)
      if (!m) return
      const t = m.tasks.find(x => x.id === taskId)
      if (!t) return
      t.progress = Math.max(0, Math.min(100, t.progress + delta))
      t.completed = t.progress === 100
      m.lastActive = new Date().toISOString()
    },
    setFilter: (state, action) => { state.filter = action.payload },
    setSort: (state, action) => { state.sortBy = action.payload },
    completeTask: (state, action) => {
      const { memberId, taskId } = action.payload
      const m = state.list.find(x => x.id === memberId)
      if (!m) return
      const t = m.tasks.find(x => x.id === taskId)
      if (t) { t.progress = 100; t.completed = true; m.lastActive = new Date().toISOString() }
    },
    resetInactive: (state, action) => {
      const threshold = Date.now() - (action.payload || TEN_MIN)
      for(const m of state.list){
        const last = new Date(m.lastActive).getTime()
        if (last < threshold){
          m.status = 'Offline'
        }
      }
    }
  }
})

export const { setMembers, updateStatus, assignTask, updateTaskProgress, setFilter, setSort, completeTask, resetInactive } = membersSlice.actions

export const resetInactiveStatuses = (timeout=TEN_MIN) => (dispatch) => {
  dispatch(resetInactive(timeout))
}

export default membersSlice.reducer
