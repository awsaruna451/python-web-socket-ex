import { useState } from 'react'
import WebsocketEx from './components/WebsocketEx'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <WebsocketEx />
    </>
  )
}

export default App
