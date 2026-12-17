
// createting my portfolio guided by youtube 
import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { use } from 'react'

const App =() =>{
  const[darkMode, setDarkMode] = useState(true)

  useEffect(() =>{
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,

    });
    document.documentElement.classList.add('dark');
  },[]);
  useEffect(()=>{
    AOS.refresh()
  },[darkMode])
  const toggleDarkMode = () => (
    const newMode = !darkMode;    
    setDarkMode(newMode);
    document.documentElement.classList.toggle('dark');

  )
  return(
    <div>
      <h1 class = 'text-3xl font-bold under line'>
        Hello world!

      </h1>
    </div>

  )
}

export default App
