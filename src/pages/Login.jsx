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

// Helper to pick N random items from array
function pickRandom(array, n) {
    const shuffled = [...array]
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, n);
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

        const { data: progress } = await supabase
            .from('progress')
            .select('team_id')
            .eq('team_id', id)
            .single()

        if (!progress) {
            // Separate riddles and puzzles
            const allPuzzles = Array.from({ length: 24 }, (_, i) => i + 1)

            const riddles = allPuzzles.filter(id => {
                const p = [null, {
                    id: 1,
                    type: "riddle"
                }, {
                        id: 2,
                        type: "puzzle"
                    }, {
                        id: 3,
                        type: "riddle"
                    }, {
                        id: 4,
                        type: "puzzle"
                    }, {
                        id: 5,
                        type: "riddle"
                    }, {
                        id: 6,
                        type: "puzzle"
                    }, {
                        id: 7,
                        type: "riddle"
                    }, {
                        id: 8,
                        type: "puzzle"
                    }, {
                        id: 9,
                        type: "riddle"
                    }, {
                        id: 10,
                        type: "puzzle"
                    }, {
                        id: 11,
                        type: "riddle"
                    }, {
                        id: 12,
                        type: "puzzle"
                    }, {
                        id: 13,
                        type: "riddle"
                    }, {
                        id: 14,
                        type: "puzzle"
                    }, {
                        id: 15,
                        type: "riddle"
                    }, {
                        id: 16,
                        type: "puzzle"
                    }, {
                        id: 17,
                        type: "riddle"
                    }, {
                        id: 18,
                        type: "puzzle"
                    }, {
                        id: 19,
                        type: "riddle"
                    }, {
                        id: 20,
                        type: "puzzle"
                    }, {
                        id: 21,
                        type: "riddle"
                    }, {
                        id: 22,
                        type: "puzzle"
                    }, {
                        id: 23,
                        type: "riddle"
                    }, {
                        id: 24,
                        type: "puzzle"
                    }][id]
                return p?.type === 'riddle'
            })

            const puzzlesOnly = allPuzzles.filter(id => {
                const p = [null, {
                    id: 1,
                    type: "riddle"
                }, {
                        id: 2,
                        type: "puzzle"
                    }, {
                        id: 3,
                        type: "riddle"
                    }, {
                        id: 4,
                        type: "puzzle"
                    }, {
                        id: 5,
                        type: "riddle"
                    }, {
                        id: 6,
                        type: "puzzle"
                    }, {
                        id: 7,
                        type: "riddle"
                    }, {
                        id: 8,
                        type: "puzzle"
                    }, {
                        id: 9,
                        type: "riddle"
                    }, {
                        id: 10,
                        type: "puzzle"
                    }, {
                        id: 11,
                        type: "riddle"
                    }, {
                        id: 12,
                        type: "puzzle"
                    }, {
                        id: 13,
                        type: "riddle"
                    }, {
                        id: 14,
                        type: "puzzle"
                    }, {
                        id: 15,
                        type: "riddle"
                    }, {
                        id: 16,
                        type: "puzzle"
                    }, {
                        id: 17,
                        type: "riddle"
                    }, {
                        id: 18,
                        type: "puzzle"
                    }, {
                        id: 19,
                        type: "riddle"
                    }, {
                        id: 20,
                        type: "puzzle"
                    }, {
                        id: 21,
                        type: "riddle"
                    }, {
                        id: 22,
                        type: "puzzle"
                    }, {
                        id: 23,
                        type: "riddle"
                    }, {
                        id: 24,
                        type: "puzzle"
                    }][id]
                return p?.type === 'puzzle'
            })

            // Shuffle within types
            const shuffledRiddles = seededShuffle([...riddles], id + '-riddles')
            const shuffledPuzzles = seededShuffle([...puzzlesOnly], id + '-puzzles')

            // Pick 5 from each
            const selectedRiddles = shuffledRiddles.slice(0, 5)
            const selectedPuzzles = shuffledPuzzles.slice(0, 5)

            // Interleave: riddle → puzzle → riddle → puzzle → ...
            const interleaved = []
            for (let i = 0; i < 5; i++) {
                if (selectedRiddles[i]) interleaved.push(selectedRiddles[i])
                if (selectedPuzzles[i]) interleaved.push(selectedPuzzles[i])
            }

            await supabase.from('progress').insert({
                team_id: id,
                current_level: 0,
                start_time: new Date().toISOString(),
                puzzle_order: interleaved,
                score: 0,
                hints_used: 0,
                total_points: 0
            })
        }

        localStorage.setItem('teamId', id)
        window.location.href = '/start'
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