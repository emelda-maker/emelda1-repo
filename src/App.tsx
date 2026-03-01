import React, { useState } from 'react'
import { FaMinusCircle, FaPlusCircle } from 'react-icons/fa'
import { RiResetLeftFill } from 'react-icons/ri'

function App() {
  const [count, setCount]  = useState(0)
  return (
    <main className='flex justify-center items-center h-screen flex-col'>
      <b className='font-bold text-7xl '>{count}</b>

      <div className='flex items-center gap-7 text-5xl mt-9'>
        <button onClick={()=>setCount(count + 1)}><FaPlusCircle /></button>
        <button onClick={()=>setCount(count - 1)}><FaMinusCircle /></button>
        <button onClick={()=>setCount(0)}><RiResetLeftFill /></button>
      </div>
    </main>
  )
}

export default App