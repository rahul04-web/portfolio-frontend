import { useState } from 'react'
import './App.css'
import { Navbar } from './component/Navabar'
import { Route, Routes } from 'react-router-dom'
import { Home } from './section/Home'
import { About } from './section/About'
import { Project } from './section/Project'
import { Contact } from './section/Contact'

function App() {
  return (
    <>
    <div className="min-h-screen bg-gray-900 text-white" >
      <Navbar/>
        <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/project' element={<Project/>} />
        <Route path='/contact' element={<Contact/>} />
        </Routes>
      </div>

    </>
  )
}

export default App
