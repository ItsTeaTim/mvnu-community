import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Connecting to API...')

  useEffect(() => {
    fetch('http://localhost:5000/api/db-test')
      .then(response => response.json())
      .then(data => setMessage(`${data.message} — ${data.time}`))
      .catch(error => {
        console.error(error)
        setMessage('Could not connect to API')
      })
  }, [])

  return (
    <div>
      <h1>MVNU Community</h1>
      <p>{message}</p>
    </div>
  )
}

export default App