import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { getPuzzle } from '../puzzles/data'

export default function Game({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const [code, setCode] = useState('')
    const [message, setMessage] = useState('')
    const [timeLeft, setTimeLeft] = useState(30 * 60) // 30 min = 1800 sec
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadProgress = async () => {
            const { data, error } = await supabase
                .from('progress')
                .select('current_level, start_time')
                .eq('team_id', teamId)
                .single()

            if (error) {
                console.error('Failed to load progress:', error)
                setMessage('Error loading game. Please try again.')
                setLoading(false)
                return
            }

            setCurrentLevel(data.current_level)

            // Initialize timer based on start_time
            const startTime = new Date(data.start_time).getTime()
            const tick = () => {
                const now = new Date().getTime()
                const elapsedSec = Math.floor((now - startTime) / 1000)
                const remaining = 30 * 60 - elapsedSec // 30 minutes total
                setTimeLeft(remaining > 0 ? remaining : 0)
            }

            // Run once immediately, then every second
            tick()
            const timerId = setInterval(tick, 1000)

            // Cleanup interval on unmount
            setLoading(false)
            return () => clearInterval(timerId)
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
            const newLevel = currentLevel + 1
            setCurrentLevel(newLevel)
            setCode('')
            setMessage('✅ Correct! Loading next puzzle...')

            // Update Supabase progress
            await supabase
                .from('progress')
                .update({ current_level: newLevel })
                .eq('team_id', teamId)

            // Optional: Refetch timer logic will continue normally
        } else {
            setMessage('❌ Wrong code. Try again.')
        }
    }

    if (loading) {
        return <div className="game-container">🎮 Loading your mission...</div>
    }

    // Game over if time's up
    if (timeLeft <= 0) {
        return (
            <div className="game-container">
                <h2>⏰ Time's Up!</h2>
                <p>The AI has locked you out. Better luck next time!</p>
            </div>
        )
    }

    const puzzle = getPuzzle(currentLevel + 1)

    if (!puzzle) {
        return (
            <div className="game-container">
                <h2>🎉 Congratulations, Team {teamId}!</h2>
                <p>You've escaped the AI and cracked all the puzzles!</p>
                <p>Total time: {Math.floor((30 * 60 - timeLeft) / 60)}:{String((30 * 60 - timeLeft) % 60).padStart(2, '0')}</p>
            </div>
        )
    }

    return (
        <div className="game-container">
            <div className="header">
                <h2>Level {currentLevel + 1}</h2>
                <span className="team-badge">Team: {teamId}</span>
            </div>

            {/* Dynamic Countdown Timer */}
            <div className="timer">
                ⏳ Time Left: {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
            </div>

            {/* Puzzle Content */}
            <div className="puzzle-content">
                <h3>{puzzle.title}</h3>
                <p><em>{puzzle.description}</em></p>
                <div dangerouslySetInnerHTML={{ __html: puzzle.content }} />
            </div>

            {/* Code Input Form */}
            <form onSubmit={handleSubmit} className="code-form">
                <input
                    type="text"
                    placeholder="Enter unlock code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="input"
                    disabled={timeLeft <= 0}
                />
                <button type="submit" className="btn success" disabled={timeLeft <= 0}>
                    Unlock
                </button>
            </form>

            {message && (
                <div className={`message ${message.includes('Wrong') ? 'error' : message.includes('Correct') ? 'success' : ''}`}>
                    {message}
                </div>
            )}
        </div>
    )
}