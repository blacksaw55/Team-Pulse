import { describe, it, expect } from 'vitest'
import membersReducer, { updateStatus, assignTask, updateTaskProgress } from '../redux/slices/membersSlice'

describe('members reducer', ()=>{
  const initial = { list: [{ id: 'm1', name: 'A', status: 'Working', lastActive: new Date().toISOString(), tasks: [] }], filter: 'all', sortBy: 'default' }

  it('should update status', ()=>{
    const next = membersReducer(initial, updateStatus({ id: 'm1', status: 'Break' }))
    expect(next.list[0].status).toBe('Break')
  })

  it('should assign task', ()=>{
    const state = { list: [{ id: 'm1', name: 'A', status: 'Working', lastActive: new Date().toISOString(), tasks: [] }], filter: 'all', sortBy: 'default' }
    const withTask = membersReducer(state, assignTask.prepare({ memberId: 'm1', title: 't', due: new Date().toISOString() }).payload ? membersReducer(state, { type: 'members/assignTask', payload: { memberId: 'm1', task: { id: 't1', title: 't', due: new Date().toISOString(), progress:0, completed:false } } }) : null)
    expect(withTask.list[0].tasks.length).toBe(1)
  })

  it('should update progress', ()=>{
    const state = { list: [{ id: 'm1', name:'A', status:'Working', lastActive: new Date().toISOString(), tasks:[{ id:'t1', title:'x', due: new Date().toISOString(), progress: 0, completed:false }] }], filter:'all', sortBy:'default' }
    const next = membersReducer(state, updateTaskProgress({ memberId: 'm1', taskId: 't1', delta: 50 }))
    expect(next.list[0].tasks[0].progress).toBe(50)
  })
})
