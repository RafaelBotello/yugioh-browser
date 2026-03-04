
import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './components/Footer'

function App() {

  return (
    <div className='bg-darkbg h-dvh w-full overflow-hidden text-white flex flex-col'>
      <main className='flex-grow flex flex-col min-h-0 m-8'>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default App
