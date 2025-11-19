import { describe, it, expect } from 'vitest'
import roleReducer, { switchRole } from '../redux/slices/roleSlice'

describe('role reducer', ()=>{
  it('switches role', ()=>{
    const next = roleReducer({ currentRole: 'member', currentUser: 'John' }, switchRole('lead'))
    expect(next.currentRole).toBe('lead')
  })
})
