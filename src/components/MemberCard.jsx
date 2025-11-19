import React from 'react'
import { useDispatch } from 'react-redux'
import { updateStatus } from '../redux/slices/membersSlice'
import { motion } from 'framer-motion'

const badgeColor = (s)=>{
  if (s==='Working') return 'bg-emerald-100 text-emerald-800'
  if (s==='Break') return 'bg-amber-100 text-amber-800'
  if (s==='Meeting') return 'bg-indigo-100 text-indigo-800'
  return 'bg-gray-100 text-gray-700'
}

export default function MemberCard({ member, onSelect }){
  const dispatch = useDispatch()

  return (
    <motion.div whileHover={{ scale: 1.01 }} className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm flex flex-col gap-3'>
      <div className='flex items-center justify-between'>
        <div>
          <div className='font-semibold'>{member.name}</div>
          <div className={'inline-block px-2 py-1 text-xs rounded '+badgeColor(member.status)}>{member.status}</div>
        </div>
        <div className='text-sm text-gray-500 dark:text-gray-300'>{member.tasks?.filter(t=>!t.completed).length || 0} active</div>
      </div>
      <div className='flex gap-2 items-center'>
        <button onClick={()=>dispatch(updateStatus({id: member.id, status: 'Working'}))} className='px-2 py-1 rounded bg-emerald-50 text-emerald-700 text-sm'>Working</button>
        <button onClick={()=>dispatch(updateStatus({id: member.id, status: 'Break'}))} className='px-2 py-1 rounded bg-amber-50 text-amber-700 text-sm'>Break</button>
        <button onClick={()=>dispatch(updateStatus({id: member.id, status: 'Meeting'}))} className='px-2 py-1 rounded bg-indigo-50 text-indigo-700 text-sm'>Meeting</button>
        <button onClick={()=>dispatch(updateStatus({id: member.id, status: 'Offline'}))} className='px-2 py-1 rounded bg-gray-50 text-gray-700 text-sm'>Offline</button>
      </div>
      <div className='mt-2'>
        <div className='text-sm text-gray-600 dark:text-gray-300'>Tasks</div>
        <div className='flex gap-2 mt-1 flex-wrap'>
          {member.tasks && member.tasks.length>0 ? member.tasks.slice(0,3).map(t=> (
            <div key={t.id} className='text-xs p-1 bg-gray-50 dark:bg-slate-700 rounded'>{t.title} <span className='text-gray-400'>({t.progress}%)</span></div>
          )) : <div className='text-xs text-gray-400 dark:text-gray-400'>No tasks</div>}
        </div>
      </div>
      <div className='flex justify-end'>
        <button onClick={()=>onSelect(member)} className='text-sm underline text-indigo-600 dark:text-indigo-300'>View</button>
      </div>
    </motion.div>
  )
}
