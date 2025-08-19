import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { getPuzzle } from '../puzzles/data'

export default function Game({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const [code, setCode] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(true)

    // Load team's progress on mount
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
            setLoading(false)
        }
        loadProgress()
    }, [teamId])

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')
        const puzzle = getPuzzle(currentLevel + 1)
        if (!puzzle) {
            setMessage('🎉 You’ve completed all puzzles!')
            return
        }

        if (code.trim() === puzzle.unlockCode) {
            // Correct! Move to next level
            const newLevel = currentLevel + 1
            setCurrentLevel(newLevel)
            setCode('')
            setMessage('✅ Correct! Loading next puzzle...')

            // Update Supabase
            await supabase
                .from('progress')
                .update({ current_level: newLevel })
                .eq('team_id', teamId)
        } else {
            setMessage('❌ Wrong code. Try again.')
        }
    }

    if (loading) {
        return <div className="game-container">Loading your game...</div>
    }

    const puzzle = getPuzzle(currentLevel + 1)

    if (!puzzle) {
        return (
            <div className="game-container">
                <h2>🎉 Congratulations!</h2>
                <p>You've escaped the AI!</p>
            </div>
        )
    }

    return (
        <div className="game-container">
            <div className="header">
                <h2>Level {currentLevel + 1}</h2>
                <span className="team-badge">Team: {teamId}</span>
            </div>

            {/* Countdown Timer Placeholder */}
            <div className="timer">⏳ Time: 30:00</div>

            {/* Puzzle Content */}
            <div className="puzzle-content">
                <h3>{puzzle.title}</h3>
                <p><em>{puzzle.description}</em></p>
                <div dangerouslySetInnerHTML={{ __html: puzzle.content }} />
            </div>

            {/* Code Input */}
            <form onSubmit={handleSubmit} className="code-form">
                <input
                    type="text"
                    placeholder="Enter unlock code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="input"
                />
                <button type="submit" className="btn success">
                    Unlock
                </button>
            </form>

            {message && <div className={`message ${message.includes('Wrong') ? 'error' : 'success'}`}>{message}</div>}
        </div>
    )
}