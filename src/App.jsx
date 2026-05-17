import { useState, useEffect } from 'react'
import Settings from './Settings.jsx'
import Popup from './Popup.jsx'

function App() {
  const [started, setStarted] = useState(false)
  const [reminder, setReminder] = useState(null)
  const isPopup = window.location.hash === '#popup'

  const handleStart = (intervals) => {
    window.electronAPI.startReminders(intervals)
    setStarted(true)
  }

  useEffect(() => {
    if (isPopup) {
      window.electronAPI.onShowReminder((data) => {
        setReminder(data)
      })
    }
  }, [])

  if (isPopup) {
    return <div>{reminder && <Popup reminder={reminder} />}</div>
  }

  if (!started) {
    return <Settings onStart={handleStart} />
  }

  return <div />
}

export default App