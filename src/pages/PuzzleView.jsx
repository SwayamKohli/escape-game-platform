import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getPuzzle } from '../puzzles/data'

export default function PuzzleView({ teamId }) {
    const { id } = useParams() // stage number
    const stage = parseInt(id)
    const [code, setCode] = useState('')
    const [message, setMessage] = useState('')
    const navigate = useNavigate()

    const puzzle = getPuzzle(stage)

    useEffect(() => {
        // Auto-scroll to top
        window.scrollTo(0, 0)
    }, [stage])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        if (!puzzle) return

        const correct = code.trim() === puzzle.unlockCode

        if (correct) {
            // Update progress
            await supabase
                .from('progress')
                .update({ current_level: stage })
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
            <h2>Stage {stage}</h2>
            <h3>{puzzle.title}</h3>
            <p><em>{puzzle.description}</em></p>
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