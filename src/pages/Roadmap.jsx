import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Roadmap({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const navigate = useNavigate()

    useEffect(() => {
        const loadProgress = async () => {
            const { data } = await supabase
                .from('progress')
                .select('current_level')
                .eq('team_id', teamId)
                .single()
            setCurrentLevel(data?.current_level || 0)
        }
        loadProgress()
    }, [teamId])

    const positions = [
        { y: 100, x: 50, label: 'The Logical Labyrinth' },
        { y: 200, x: -50, label: 'Binary Whisper' },
        { y: 300, x: 70, label: 'Vision Glitch' },
        { y: 400, x: -70, label: 'AI Decoder' },
        { y: 500, x: 60, label: 'Final Heist' },
        { y: 600, x: 0, label: 'Vault' }
    ]

    const handleStageClick = (stage, isUnlocked) => {
        if (isUnlocked) navigate(`/puzzle/${stage}`)
    }

    return (
        <div className="roadmap-vertical">
            <h2>🗺️ MISSION MAP</h2>
            <p>Current Level: {currentLevel}</p>

            <svg
                className="roadmap-svg"
                viewBox="0 0 300 700"
                preserveAspectRatio="xMidYMid meet"
            >
                {/* Glowing snake-like path */}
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

                {/* Nodes along path */}
                {positions.map((pos, index) => {
                    const stage = index + 1
                    const isUnlocked = stage <= currentLevel + 1
                    const isCompleted = stage <= currentLevel
                    const isCurrent = stage === currentLevel + 1

                    return (
                        <g
                            key={stage}
                            transform={`translate(${150 + pos.x}, ${pos.y})`}
                            onClick={() => handleStageClick(stage, isUnlocked)}
                            style={{ cursor: isUnlocked ? 'pointer' : 'not-allowed', opacity: isUnlocked ? 1 : 0.3 }}
                        >
                            <circle r="25" className={`node-circle ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}`} />
                            <text y="5" textAnchor="middle" className="node-text">
                                {isCompleted ? '✅' : stage}
                            </text>
                            <text y="45" textAnchor="middle" className="node-label">
                                {pos.label}
                            </text>
                        </g>
                    )
                })}
            </svg>
        </div>
    )
}
