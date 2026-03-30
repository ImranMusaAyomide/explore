import { useState } from 'react'
import './App.css'
import Hero from './Hero'
import Feature from './Feature'
import Work from './Work'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Hero />
     <Feature />
     <Work />
    </>
  )
}

export default App
