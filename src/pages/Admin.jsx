import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
    const [teams, setTeams] = useState([])
    const [loading, setLoading] = useState(true)
    const [timeLeft, setTimeLeft] = useState(0)
    const [password, setPassword] = useState('')
    const [authenticated, setAuthenticated] = useState(false)

    // Admin password from environment
    const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD

    // Check if already logged in
    useEffect(() => {
        const saved = localStorage.getItem('admin_authenticated')
        if (saved === 'true') {
            setAuthenticated(true)
        }
    }, [])

    const handleLogin = (e) => {
        e.preventDefault()
        if (password === ADMIN_PASSWORD) {
            setAuthenticated(true)
            localStorage.setItem('admin_authenticated', 'true') // ← Save login
        } else {
            alert('❌ Wrong password')
        }
    }

    const handleLogout = () => {
        setAuthenticated(false)
        localStorage.removeItem('admin_authenticated') // ← Clear on logout
    }

    useEffect(() => {
        if (!authenticated) return

        const loadEventTime = async () => {
            const { data: config } = await supabase
                .from('config')
                .select('value')
                .eq('key', 'event_start_time')
                .single()

            const eventStart = new Date(config.value).getTime()
            const tick = () => {
                const now = Date.now()
                const elapsed = Math.floor((now - eventStart) / 1000)
                const remaining = 30 * 60 - elapsed
                setTimeLeft(remaining > 0 ? remaining : 0)
            }
            tick()
            const timer = setInterval(tick, 1000)
            return () => clearInterval(timer)
        }

        const fetchLeaderboard = async () => {
            const { data } = await supabase
                .from('leaderboard')
                .select('*')
                .order('total_points', { ascending: false })
                .order('start_time', { ascending: true })

            setTeams(data || [])
            setLoading(false)
        }

        loadEventTime()
        fetchLeaderboard()

        const channel = supabase
            .channel('leaderboard-changes')
            .on(
                'postgres_changes',
                { event: 'UPDATE', schema: 'public', table: 'progress' },
                fetchLeaderboard
            )
            .subscribe()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [authenticated])

    if (!authenticated) {
        return (
            <div className="admin-login">
                <h2>🔐 Admin Access</h2>
                <form
                    onSubmit={handleLogin}
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        maxWidth: '300px',
                        margin: '20px auto'
                    }}
                >
                    <input
                        type="password"
                        placeholder="Enter admin password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="input"
                        style={{ padding: '10px', fontSize: '1rem' }}
                    />
                    <button type="submit" className="btn primary">
                        Login
                    </button>
                </form>
            </div>
        )
    }

    if (loading) return <div className="admin">Loading leaderboard...</div>

    const exportToCSV = () => {
        const headers = ['Rank', 'Team', 'Level', 'Hints Used', 'Total Points', 'Start Time']
        const rows = teams.map((team, i) => [
            i + 1,
            team.team_id,
            team.current_level,
            team.hints_used,
            team.total_points,
            new Date(team.start_time).toLocaleTimeString()
        ])

        const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `algoheist-leaderboard-${new Date().toISOString().split('T')[0]}.csv`
        a.click()
    }

    return (
        <div className="admin">
            <h2>🏆 ALGOHEIST LEADERBOARD</h2>
            <div className="admin-controls">
                <p><strong>Time Left:</strong> {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</p>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={exportToCSV} className="btn" style={{ background: '#001a4d' }}>
                        📤 Export CSV
                    </button>
                    <button onClick={handleLogout} className="btn" style={{ background: '#300', color: '#f00' }}>
                        Logout
                    </button>
                </div>
            </div>

            <table className="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Team</th>
                        <th>Progress</th>
                        <th>Hints</th>
                        <th>Total Points</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, i) => (
                        <tr key={team.team_id}>
                            <td><strong>{i + 1}</strong></td>
                            <td><code>{team.team_id}</code></td>
                            <td>
                                <div className="progress-bar">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width: `${Math.min((team.current_level / 6) * 100, 100)}%`,
                                            background: team.current_level === 6 ? '#0f8' : '#0ff'
                                        }}
                                    ></div>
                                </div>
                                Level {team.current_level}
                            </td>
                            <td>{team.hints_used}</td>
                            <td><strong>{team.total_points}</strong></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p style={{ textAlign: 'center', color: '#0f8', marginTop: '20px', fontSize: '0.9rem' }}>
                🔁 Real-time updates enabled • No manual refresh needed
            </p>
        </div>
    )
}