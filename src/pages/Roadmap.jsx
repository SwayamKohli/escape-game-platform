import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Roadmap({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const [puzzleOrder, setPuzzleOrder] = useState([])
    const [score, setScore] = useState(0)
    const [hintsUsed, setHintsUsed] = useState(0)
    const [timeLeft, setTimeLeft] = useState(30 * 60)
    const [eventStartTime, setEventStartTime] = useState(null)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    const totalPuzzles = 3

    useEffect(() => {
        const loadProgress = async () => {
            // Load event start time
            const { data: config } = await supabase
                .from('config')
                .select('value')
                .eq('key', 'event_start_time')
                .single()

            const eventStart = new Date(config.value).getTime()
            setEventStartTime(eventStart)

            // Load team progress
            const { data } = await supabase
                .from('progress')
                .select('current_level, puzzle_order, score, hints_used')
                .eq('team_id', teamId)
                .single()

            if (data) {
                setCurrentLevel(data.current_level)
                setPuzzleOrder(data.puzzle_order || [])
                setScore(data.score || 0)
                setHintsUsed(data.hints_used || 0)
            }

            // Start timer based on event start time
            const tick = () => {
                const now = Date.now()
                const elapsed = Math.floor((now - eventStart) / 1000)
                const remaining = 30 * 60 - elapsed
                setTimeLeft(remaining > 0 ? remaining : 0)
            }
            tick()
            const timer = setInterval(tick, 1000)
            setLoading(false)
            return () => clearInterval(timer)
        }

        loadProgress()
    }, [teamId])

    const isGameComplete = currentLevel >= totalPuzzles

    if (loading) return <div className="roadmap-vertical">Loading...</div>

    if (timeLeft <= 0) {
        return (
            <div className="roadmap-vertical">
                <h2>⏰ Time's Up!</h2>
                <p>The AI has locked you out. Final score: {score}</p>
                <button onClick={() => navigate('/exit')} className="btn logout">Logout</button>
            </div>
        )
    }

    if (isGameComplete) {
        return (
            <div className="victory-screen">
                <h2>🎉 MISSION COMPLETE!</h2>
                <p><strong>Final Score: {score - (hintsUsed * 20)}</strong></p>
                <p>You've cracked all the puzzles. Return to the venue and await the final results.</p>
                <p>Great job, Team {teamId}!</p>
                <button onClick={() => navigate('/exit')} className="btn primary">Logout</button>
            </div>
        )
    }

    const positions = [
        { y: 100, x: 50 },
        { y: 200, x: -50 },
        { y: 300, x: 70 },
        { y: 400, x: -70 },
        { y: 500, x: 60 },
        { y: 600, x: 0 }
    ]

    const handleStageClick = (stageIndex) => {
        if (stageIndex <= currentLevel && puzzleOrder[stageIndex]) {
            const puzzleId = puzzleOrder[stageIndex]
            navigate(`/puzzle/${puzzleId}`)
        }
    }

    return (
        <div className="roadmap-vertical">
            <div className="map-header">
                <h2>🗺️ MISSION MAP</h2>
                <div className="player-stats">
                    <span className="stat">🎯 Level: {currentLevel}</span>
                    <span className="stat">💰 Score: {score}</span>
                    <span className="stat">💡 Hints: {hintsUsed}</span>
                    <div className="timer">⏳ {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</div>
                </div>
            </div>

            <svg className="roadmap-svg" viewBox="0 0 300 700" preserveAspectRatio="xMidYMid meet">
                <defs>
                    <linearGradient id="path-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#0f0" stopOpacity="0.8" />
                        <stop offset="100%" stopColor="#0ff" stopOpacity="0.8" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="4" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                <path
                    d="M 150 50 
             C 220 120, 80 180, 150 250
             C 220 320, 80 380, 150 450
             C 220 520, 80 580, 150 650"
                    fill="none"
                    stroke="url(#path-gradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glow)"
                    style={{ pointerEvents: 'none' }}
                />

                {positions.map((pos, index) => {
                    if (index >= puzzleOrder.length) return null
                    const isUnlocked = index <= currentLevel
                    const isCompleted = index < currentLevel
                    const isCurrent = index === currentLevel

                    return (
                        <g
                            key={index}
                            transform={`translate(${150 + pos.x}, ${pos.y})`}
                            onClick={() => handleStageClick(index)}
                            style={{
                                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                                opacity: isUnlocked ? 1 : 0.3,
                                pointerEvents: 'all'
                            }}
                        >
                            <circle
                                r="25"
                                className={`node-circle ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}`}
                            />
                            <text y="5" textAnchor="middle" className="node-text">
                                {isCompleted ? '✅' : index + 1}
                            </text>
                            <text y="45" textAnchor="middle" className="node-label">
                                Stage {index + 1}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}