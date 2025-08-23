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
    const [score, setScore] = useState(0)
    const [hintsUsed, setHintsUsed] = useState(0)
    const [hintUsed, setHintUsed] = useState(false)
    const navigate = useNavigate()

    const puzzle = getPuzzle(puzzleId)

    // Load current progress
    useEffect(() => {
        const loadProgress = async () => {
            const { data, error } = await supabase
                .from('progress')
                .select('current_level, score, hints_used')
                .eq('team_id', teamId)
                .single()

            if (error) {
                console.error('Failed to load progress:', error)
            } else {
                setCurrentLevel(data.current_level)
                setScore(data.score || 0)
                setHintsUsed(data.hints_used || 0)
            }
        }
        loadProgress()

        // Check if hint was already used for this puzzle
        const used = localStorage.getItem(`hint-${teamId}-${puzzleId}`) === 'true'
        setHintUsed(used)
    }, [teamId, puzzleId])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        if (!puzzle) return

        const correct = code.trim() === puzzle.unlockCode

        if (correct) {
            const newLevel = currentLevel + 1
            const pointsEarned = 100

            // Update progress: level up + add score
            await supabase
                .from('progress')
                .update({
                    current_level: newLevel,
                    score: score + pointsEarned
                })
                .eq('team_id', teamId)

            setMessage(`✅ Correct! +100 points! Unlocking next stage...`)
            setTimeout(() => {
                navigate('/game') // back to roadmap
            }, 1500)
        } else {
            setMessage('❌ Wrong code. Try again.')
        }
    }

    const handleHint = async () => {
        if (window.confirm(`Use a hint? ${puzzle.hintCost} points will be deducted.`)) {
            // Update hints_used and reduce score
            await supabase
                .from('progress')
                .update({
                    hints_used: hintsUsed + 1,
                    score: Math.max(0, score - puzzle.hintCost) // prevent negative
                })
                .eq('team_id', teamId)

            // Mark hint as used locally
            localStorage.setItem(`hint-${teamId}-${puzzleId}`, 'true')
            setHintUsed(true)
            setHintsUsed(hintsUsed + 1)
            setScore(Math.max(0, score - puzzle.hintCost))
            setMessage(`💡 Hint unlocked! -${puzzle.hintCost} points`)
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

            {/* Hint Button */}
            {!hintUsed && (
                <button
                    onClick={handleHint}
                    className="btn"
                    style={{
                        background: '#330',
                        color: '#f90',
                        marginTop: '10px',
                        padding: '10px 16px',
                        border: '1px solid #f90',
                        fontWeight: 'bold'
                    }}
                >
                    💡 Use Hint (-{puzzle.hintCost} pts)
                </button>
            )}

            {/* Show Hint */}
            {hintUsed && (
                <div className="hint-box" style={{
                    background: '#1a1a00',
                    border: '1px solid #aa8800',
                    padding: '12px',
                    borderRadius: '8px',
                    marginTop: '10px',
                    color: '#ffcc00'
                }}>
                    <strong>💡 Hint:</strong> {puzzle.hint}
                </div>
            )}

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