import React, { useMemo, useState } from 'react'
import Header from '../components/Header'
import MemberCard from '../components/MemberCard'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { useSelector, useDispatch } from 'react-redux'
import { setFilter, setSort } from '../redux/slices/membersSlice'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#10B981','#F59E0B','#6366F1','#9CA3AF']

export default function Dashboard(){
  const dispatch = useDispatch()
  const role = useSelector(s=>s.role.currentRole)
  const members = useSelector(s=>s.members.list)
  const filter = useSelector(s=>s.members.filter)
  const sortBy = useSelector(s=>s.members.sortBy)
  const [selected, setSelected] = useState(members[0] || null)

  const statusSummary = useMemo(()=>{
    const counts = { Working:0, Break:0, Meeting:0, Offline:0 }
    for(const m of members) counts[m.status] = (counts[m.status]||0)+1
    return counts
  }, [members])

  const filtered = useMemo(()=>{
    let list = [...members]
    if(filter !== 'all') list = list.filter(m=>m.status === filter)
    if(sortBy === 'tasks') list.sort((a,b)=> (b.tasks?.filter(t=>!t.completed).length||0) - (a.tasks?.filter(t=>!t.completed).length||0))
    return list
  }, [members, filter, sortBy])

  return (
    <div className='max-w-6xl mx-auto'>
      <Header />
      <main className='p-4 grid grid-cols-12 gap-4'>
        <section className='col-span-12 md:col-span-4 space-y-4'>
          <div className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm'>
            <div className='font-semibold'>Status Summary</div>
            <div className='text-sm text-gray-600 dark:text-gray-300'>Working · {statusSummary.Working} · Meeting · {statusSummary.Meeting} · Break · {statusSummary.Break} · Offline · {statusSummary.Offline}</div>
            <div className='h-40 mt-2'>
              <ResponsiveContainer width='100%' height='100%'>
                <PieChart>
                  <Pie data={[
                    { name: 'Working', value: statusSummary.Working },
                    { name: 'Break', value: statusSummary.Break },
                    { name: 'Meeting', value: statusSummary.Meeting },
                    { name: 'Offline', value: statusSummary.Offline },
                  ]} dataKey='value' innerRadius={30} outerRadius={60}>
                    { [0,1,2,3].map((entry, idx)=>(<Cell key={idx} fill={COLORS[idx]} />)) }
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {role === 'lead' && <TaskForm />}

          <div className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm'>
            <div className='flex items-center justify-between mb-2'>
              <div className='font-semibold'>Filters</div>
              <div className='flex gap-2'>
                <select value={filter} onChange={e=>dispatch(setFilter(e.target.value))} className='p-1 border rounded bg-white dark:bg-slate-700'>
                  <option value='all'>All</option>
                  <option value='Working'>Working</option>
                  <option value='Break'>Break</option>
                  <option value='Meeting'>Meeting</option>
                  <option value='Offline'>Offline</option>
                </select>
                <select value={sortBy} onChange={e=>dispatch(setSort(e.target.value))} className='p-1 border rounded bg-white dark:bg-slate-700'>
                  <option value='default'>Default</option>
                  <option value='tasks'>Sort by active tasks</option>
                </select>
              </div>
            </div>
            <div className='grid grid-cols-1 gap-3'>
              {filtered.map(m=> <div key={m.id} onClick={()=>setSelected(m)}><MemberCard member={m} onSelect={setSelected} /></div>)}
            </div>
          </div>
        </section>

        <section className='col-span-12 md:col-span-8 space-y-4'>
          <div className='p-4 bg-white dark:bg-slate-800 rounded shadow-sm'>
            <div className='flex items-center justify-between'>
              <div className='text-xl font-semibold'>{role === 'lead' ? 'Team Lead View' : 'Team Member View'}</div>
              <div className='text-sm text-gray-500 dark:text-gray-300'>Selected: {selected?.name || '—'}</div>
            </div>
          </div>

          <TaskList member={selected} />

        </section>
      </main>
    </div>
  )
}
