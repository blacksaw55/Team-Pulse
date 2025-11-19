import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { assignTask } from '../redux/slices/membersSlice'

export default function TaskForm(){
  const dispatch = useDispatch()
  const members = useSelector(s=>s.members.list)
  const [title, setTitle] = useState('')
  const [memberId, setMemberId] = useState(members[0]?.id || '')
  const [due, setDue] = useState('')

  const submit = (e)=>{
    e.preventDefault()
    if(!title||!memberId) return
    dispatch(assignTask({ memberId, title, due: due? new Date(due).toISOString() : new Date().toISOString() }))
    setTitle('')
    setDue('')
  }

  return (
    <form onSubmit={submit} className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm flex flex-col gap-3'>
      <div className='text-sm font-semibold'>Assign Task</div>
      <select value={memberId} onChange={e=>setMemberId(e.target.value)} className='p-2 border rounded bg-white dark:bg-slate-700'>
        {members.map(m=> <option key={m.id} value={m.id}>{m.name}</option>)}
      </select>
      <input placeholder='Task title' value={title} onChange={e=>setTitle(e.target.value)} className='p-2 border rounded bg-white dark:bg-slate-700' />
      <input type='date' value={due} onChange={e=>setDue(e.target.value)} className='p-2 border rounded bg-white dark:bg-slate-700' />
      <button className='bg-indigo-600 text-white px-3 py-2 rounded'>Assign</button>
    </form>
  )
}
