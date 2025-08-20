import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function Roadmap({ teamId }) {
    const [currentLevel, setCurrentLevel] = useState(0)
    const navigate = useNavigate()

    const totalStages = 6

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

    // Define positions along a smooth curve
    const positions = [
        { x: 150, y: 200, label: 'The Logical Labyrinth' },
        { x: 300, y: 280, label: 'Binary Whisper' },
        { x: 450, y: 200, label: 'Vision Glitch' },
        { x: 600, y: 280, label: 'AI Decoder' },
        { x: 750, y: 200, label: 'Final Heist' },
        { x: 900, y: 150, label: 'Vault' }
    ]

    const handleStageClick = (stage) => {
        if (stage <= currentLevel + 1) {
            navigate(`/puzzle/${stage}`)
        }
    }

    return (
        <div className="roadmap">
            <h2>🗺️ MISSION MAP</h2>
            <p>Current Level: {currentLevel}</p>

            {/* Curved Glowing Path */}
            <svg className="roadmap-path" width="100%" height="400" style={{ position: 'relative', zIndex: 0 }}>
                <defs>
                    <linearGradient id="road-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0f0" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#0ff" stopOpacity="0.6" />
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
                    d="M 150 200 
                       C 250 100, 400 300, 550 200 
                       C 700 100, 850 250, 1000 150"
                    fill="none"
                    stroke="url(#road-gradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glow)"
                />
            </svg>

            {/* Stages as glowing nodes */}
            {positions.map((pos, index) => {
                const stage = index + 1
                const isUnlocked = stage <= currentLevel + 1
                const isCompleted = stage <= currentLevel
                const isCurrent = stage === currentLevel + 1

                return (
                    <div
                        key={stage}
                        className={`stage-node ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}`}
                        style={{
                            left: pos.x,
                            top: pos.y,
                            cursor: isUnlocked ? 'pointer' : 'not-allowed',
                            opacity: isUnlocked ? 1 : 0.3,
                        }}
                        onClick={() => handleStageClick(stage)}
                    >
                        <div className="node-circle">
                            {isCompleted ? '✅' : stage}
                        </div>
                        <div className="node-label">{pos.label}</div>
                    </div>
                )
            })}
        </div>
    )
}
