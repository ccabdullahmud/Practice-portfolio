import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/Header'
import Card from './components/Card'
import Banner from './components/Banner'
import CardHover from './components/CardHover'
import MainGrid from './components/MainGrid'


function App() {

  return (
    <>
      <div className="min-h-screen w-screen flex justify-center">
      {/* constrain width */}
      <div className="w-2/3">
        <Header/>
        <Banner/>
        <MainGrid/>
      </div>
    </div>

    </>
  )
}

export default App
