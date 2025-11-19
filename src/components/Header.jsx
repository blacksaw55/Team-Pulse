import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { switchRole } from '../redux/slices/roleSlice'
import { setTheme } from '../redux/slices/uiSlice'
import { motion } from 'framer-motion'

export default function Header(){
  const dispatch = useDispatch()
  const role = useSelector(s => s.role.currentRole)
  const user = useSelector(s => s.role.currentUser)
  const theme = useSelector(s => s.ui.theme)

  return (
    <header className='flex items-center justify-between p-4 bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-10'>
      <div className='flex items-center gap-4'>
        <div className='text-2xl font-bold'>Team Pulse</div>
        <div className='text-sm text-gray-500 dark:text-gray-300'>Productivity Dashboard</div>
      </div>

      <div className='flex items-center gap-4'>
        <div className='hidden md:block text-sm text-gray-600 dark:text-gray-300'>Signed in as <span className='font-medium'>{user}</span></div>

        <div className='flex items-center gap-2 bg-gray-100 dark:bg-slate-700 p-1 rounded'>
          <button className={'px-3 py-1 rounded '+(role==='member'?'bg-white dark:bg-slate-900 shadow':'text-gray-600 dark:text-gray-300')} onClick={()=>dispatch(switchRole('member'))}>Member</button>
          <button className={'px-3 py-1 rounded '+(role==='lead'?'bg-white dark:bg-slate-900 shadow':'text-gray-600 dark:text-gray-300')} onClick={()=>dispatch(switchRole('lead'))}>Team Lead</button>
        </div>

        <motion.button whileTap={{ scale: 0.95 }} className='p-2 rounded bg-transparent border border-gray-200 dark:border-slate-600' onClick={()=>dispatch(setTheme(theme==='light'?'dark':'light'))}>
          {theme==='light' ? '🌙' : '☀️'}
        </motion.button>
      </div>
    </header>
  )
}
