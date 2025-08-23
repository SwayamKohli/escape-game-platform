import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { getPuzzle } from '../puzzles/data'

export default function Roadmap({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const [puzzleOrder, setPuzzleOrder] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        const loadProgress = async () => {
            const { data } = await supabase
                .from('progress')
                .select('current_level, puzzle_order')
                .eq('team_id', teamId)
                .single()

            setCurrentLevel(data.current_level)
            setPuzzleOrder(data.puzzle_order)
        }
        loadProgress()
    }, [teamId])

    const positions = [
        { y: 100, x: 50 },
        { y: 200, x: -50 },
        { y: 300, x: 70 },
        { y: 400, x: -70 },
        { y: 500, x: 60 },
        { y: 600, x: 0 }
    ]

    const handleStageClick = (stageIndex) => {
        if (stageIndex <= currentLevel) {
            const puzzleId = puzzleOrder[stageIndex]
            navigate(`/puzzle/${puzzleId}`)
        }
    }

    return (
        <div className="roadmap-vertical">
            <h2>🗺️ MISSION MAP</h2>
            <p>Current Level: {currentLevel}</p>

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
                />

                {positions.map((pos, index) => {
                    if (index >= puzzleOrder.length) return null
                    const isUnlocked = index <= currentLevel
                    const isCompleted = index < currentLevel
                    const isCurrent = index === currentLevel
                    const puzzleId = puzzleOrder[index]
                    const puzzle = getPuzzle(puzzleId)

                    return (
                        <g
                            key={index}
                            transform={`translate(${150 + pos.x}, ${pos.y})`}
                            onClick={() => handleStageClick(index)}
                            style={{ cursor: isUnlocked ? 'pointer' : 'not-allowed', opacity: isUnlocked ? 1 : 0.3 }}
                        >
                            <circle
                                r="25"
                                className={`node-circle ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}`}
                            />
                            <text y="5" textAnchor="middle" className="node-text">
                                {isCompleted ? '✅' : index + 1}
                            </text>
                            <text y="45" textAnchor="middle" className="node-label">
                                {puzzle?.title || 'Stage'}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}