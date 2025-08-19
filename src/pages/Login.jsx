import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Login({ setTeamId }) {
    const [id, setId] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        // Step 1: Check if team exists in `teams` table
        const { data, error: fetchError } = await supabase
            .from('teams')
            .select('id, password')
            .eq('id', id)
            .single()

        if (fetchError || !data) {
            setError('Invalid team ID.')
            setLoading(false)
            return
        }

        if (data.password !== password) {
            setError('Incorrect password.')
            setLoading(false)
            return
        }

        // Step 2: Check or insert into `progress` table
        let { data: progress } = await supabase
            .from('progress')
            .select('current_level')
            .eq('team_id', id)
            .single()

        if (!progress) {
            // New team: initialize progress
            await supabase.from('progress').insert({
                team_id: id,
                current_level: 0,
                start_time: new Date().toISOString()
            })
        }

        // Save team ID locally and go to game
        localStorage.setItem('teamId', id)
        localStorage.setItem('teamId', id)
        window.location.href = '/game'
        setLoading(false)
    }

    return (
        <div className="login-container">
            <h1>🔐 Escape the AI</h1>
            <p>Enter your team credentials to begin</p>

            {error && <div className="error">{error}</div>}

            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="Team ID"
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                    required
                    disabled={loading}
                    className="input"
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    disabled={loading}
                    className="input"
                />
                <button type="submit" disabled={loading} className="btn primary">
                    {loading ? 'Logging in...' : 'Start Game'}
                </button>
            </form>
        </div>
    )
}