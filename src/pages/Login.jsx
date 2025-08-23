import { useState } from 'react'
import { supabase } from '../lib/supabase'

// Deterministic shuffle using teamId as seed
function seededShuffle(array, seed) {
    let currentIndex = array.length, randomValue
    const random = mulberry32(seed)

    while (currentIndex !== 0) {
        randomValue = Math.floor(random() * currentIndex)
        currentIndex--
            ;[array[currentIndex], array[randomValue]] = [array[randomValue], array[currentIndex]]
    }

    return array
}

function mulberry32(seedStr) {
    let seed = 0
    for (let i = 0; i < seedStr.length; i++) {
        seed = seedStr.charCodeAt(i) + ((seed << 5) - seed)
    }
    return function () {
        let t = seed += 0x6D2B79F5
        t = Math.imul(t ^ t >>> 15, t | 1)
        t ^= t + Math.imul(t ^ t >>> 7, t | 61)
        return ((t ^ t >>> 14) >>> 0) / 4294967296
    }
}

export default function Login({ setTeamId }) {
    const [id, setId] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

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

        const { progress } = await supabase
            .from('progress')
            .select('team_id')
            .eq('team_id', id)
            .single()

        if (!progress) {
            const totalPuzzles = 3 // Update to 5-6 when final puzzles are ready
            const order = Array.from({ length: totalPuzzles }, (_, i) => i + 1)
            const shuffledOrder = seededShuffle([...order], id) // Shuffle using teamId

            await supabase.from('progress').insert({
                team_id: id,
                current_level: 0,
                start_time: new Date().toISOString(),
                puzzle_order: shuffledOrder,
                score: 0,
                hints_used: 0,
                total_points: 0
            })
        }

        localStorage.setItem('teamId', id)
        window.location.href = '/game'
    }

    return (
        <div className="login-container">
            <h1>🔐 AlgoHeist</h1>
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