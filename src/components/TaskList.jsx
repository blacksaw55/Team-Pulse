import React from 'react'
import { useDispatch } from 'react-redux'
import { updateTaskProgress, completeTask } from '../redux/slices/membersSlice'
import { format } from 'date-fns'
import { motion } from 'framer-motion'

export default function TaskList({ member }){
  const dispatch = useDispatch()
  if(!member) return <div className='p-4 text-gray-500 dark:text-gray-300'>Select a member to view tasks</div>

  return (
    <div className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm flex flex-col gap-3'>
      <div className='text-lg font-semibold'>{member.name} — Tasks</div>
      {member.tasks && member.tasks.length>0 ? member.tasks.map(t=> (
        <motion.div key={t.id} className='p-2 border rounded flex items-center justify-between gap-4' layout>
          <div className='flex-1'>
            <div className='font-medium'>{t.title}</div>
            <div className='text-sm text-gray-500 dark:text-gray-300'>Due: {format(new Date(t.due), 'PPP')}</div>
            <div className='mt-2 progress-track'>
              <div style={{ width: t.progress + '%' }} className='progress-fill bg-indigo-600'></div>
            </div>
          </div>
          <div className='flex flex-col items-end gap-2'>
            <div className='text-sm'>{t.progress}%</div>
            <div className='flex gap-1'>
              <button onClick={()=>dispatch(updateTaskProgress({ memberId: member.id, taskId: t.id, delta: -10 }))} className='px-2 py-1 border rounded'>-10</button>
              <button onClick={()=>dispatch(updateTaskProgress({ memberId: member.id, taskId: t.id, delta: 10 }))} className='px-2 py-1 border rounded'>+10</button>
              <button onClick={()=>dispatch(completeTask({ memberId: member.id, taskId: t.id }))} className='px-2 py-1 border rounded'>Complete</button>
            </div>
          </div>
        </motion.div>
      )) : <div className='text-gray-400 dark:text-gray-400'>No tasks assigned</div>}
    </div>
  )
}
