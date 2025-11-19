import React, { useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import { useDispatch, useSelector } from 'react-redux'
import { setTheme } from './redux/slices/uiSlice'
import { resetInactiveStatuses } from './redux/slices/membersSlice'

export default function App(){
  const dispatch = useDispatch()
  const theme = useSelector(s=>s.ui.theme)

  useEffect(()=>{
    const html = document.documentElement
    if(theme === 'dark') html.classList.add('dark')
    else html.classList.remove('dark')
  }, [theme])

  useEffect(()=>{
    const id = setInterval(()=>{
      dispatch(resetInactiveStatuses())
    }, 60_000)
    return ()=> clearInterval(id)
  }, [dispatch])

  return <div className='min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100'><Dashboard/></div>
}
