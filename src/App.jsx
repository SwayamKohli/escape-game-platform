import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Exit from './pages/Exit'
import Roadmap from './pages/Roadmap'
import PuzzleView from './pages/PuzzleView'
import Admin from './pages/Admin'
import StartScreen from './pages/StartScreen'

function App() {
  const [teamId, setTeamId] = useState(null)

  useEffect(() => {
    const savedTeam = localStorage.getItem('teamId')
    if (savedTeam) setTeamId(savedTeam)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('teamId')
    setTeamId(null)
  }

  return (
    <Router>
      <div className="app">
        {/* Header */}
        <header className="app-header">
          <Link to="/" className="logo">ALGOHEIST</Link>
          {teamId && (
            <button onClick={handleLogout} className="btn logout">
              Logout
            </button>
          )}
        </header>

        {/* Pages */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login setTeamId={setTeamId} />} />
            <Route path="/start" element={teamId ? <StartScreen teamId={teamId} /> : <Login setTeamId={setTeamId} />} />
            <Route path="/game" element={teamId ? <Roadmap teamId={teamId} /> : <Login setTeamId={setTeamId} />} />
            <Route path="/puzzle/:id" element={teamId ? <PuzzleView teamId={teamId} /> : <Login setTeamId={setTeamId} />} />
            <Route path="/exit" element={<Exit />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App