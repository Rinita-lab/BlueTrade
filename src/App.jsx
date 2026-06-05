import { useState } from 'react'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'

function App() {
 

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-[#0b0f1a] via-[#0f172a] to-[#020617] flex items-center justify-center p-4">
  
  <div className="
    w-full max-w-[1700px] h-[95vh]
    rounded-3xl
    border border-blue-500/20
    bg-gradient-to-br from-gray-900/80 to-gray-800/60
    backdrop-blur-xl
    shadow-[0_0_60px_rgba(37,99,235,0.15)]
    overflow-hidden
  ">
    
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>

  </div>
</div>
    </>     
  )
}

export default App;
