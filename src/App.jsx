import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BmiCalculator from './assets/BMI/BmiCalculator' 

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <BmiCalculator/>
      </div>
     
    </>
  )
}

export default App
