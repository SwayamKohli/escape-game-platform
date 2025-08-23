import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getPuzzle } from '../puzzles/data'

export default function PuzzleView({ teamId }) {
    const { id } = useParams()
    const puzzleId = parseInt(id)
    const [code, setCode] = useState('')
    const [message, setMessage] = useState('')
    const [currentLevel, setCurrentLevel] = useState(0)
    const navigate = useNavigate()

    const puzzle = getPuzzle(puzzleId)

    // Load current level from Supabase
    useEffect(() => {
        const loadProgress = async () => {
            const { data, error } = await supabase
                .from('progress')
                .select('current_level')
                .eq('team_id', teamId)
                .single()

            if (error) {
                console.error('Failed to load progress:', error)
            } else {
                setCurrentLevel(data.current_level)
            }
        }
        loadProgress()
    }, [teamId])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        if (!puzzle) return

        const correct = code.trim() === puzzle.unlockCode

        if (correct) {
            const newLevel = currentLevel + 1

            // Update Supabase: increment current_level
            await supabase
                .from('progress')
                .update({ current_level: newLevel })
                .eq('team_id', teamId)

            setMessage('✅ Correct! Unlocking next stage...')
            setTimeout(() => {
                navigate('/game') // back to roadmap
            }, 1500)
        } else {
            setMessage('❌ Wrong code. Try again.')
        }
    }

    if (!puzzle) {
        return (
            <div className="puzzle-view">
                <h2>⚠️ Stage Not Found</h2>
                <button onClick={() => navigate('/game')} className="btn">
                    Back to Map
                </button>
            </div>
        )
    }

    return (
        <div className="puzzle-view">
            <h2>Stage {puzzleId}</h2>
            <h3>{puzzle.title}</h3>
            <p><em>{puzzle.description}</em></p>
            <p>🔍 Find the object: <strong>{puzzle.location}</strong></p>
            <div dangerouslySetInnerHTML={{ __html: puzzle.content }} />

            <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
                <input
                    type="text"
                    placeholder="Enter unlock code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="input"
                />
                <button type="submit" className="btn success">Submit</button>
            </form>

            {message && (
                <div className={`message ${message.includes('Wrong') ? 'error' : 'success'}`}>
                    {message}
                </div>
            )}

            <button onClick={() => navigate('/game')} className="btn">
                ← Back to Map
            </button>
        </div>
    )
}