import { useState, useEffect } from 'react'
import Login from './pages/Login'
import Game from './pages/Game'

function App() {
  const [teamId, setTeamId] = useState(null) // null = not logged in, string = logged in
  const [loading, setLoading] = useState(true)

  // Check on load if team is already logged in (via localStorage)
  useEffect(() => {
    const savedTeam = localStorage.getItem('teamId')
    if (savedTeam) setTeamId(savedTeam)
    setLoading(false)
  }, [])

  if (loading) {
    return <div className="app">Loading...</div>
  }

  return <div className="app">{teamId ? <Game teamId={teamId} /> : <Login setTeamId={setTeamId} />}</div>
}

export default App