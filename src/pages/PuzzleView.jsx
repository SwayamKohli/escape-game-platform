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
    const [puzzleOrder, setPuzzleOrder] = useState([])
    const [score, setScore] = useState(0)
    const [hintsUsed, setHintsUsed] = useState(0)
    const [hintUsed, setHintUsed] = useState(false)
    const [showHintModal, setShowHintModal] = useState(false)
    const [showLogoutModal, setShowLogoutModal] = useState(false)
    const [loading, setLoading] = useState(true)
    const navigate = useNavigate()

    useEffect(() => {
        const loadProgress = async () => {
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

            const used = localStorage.getItem(`hint-${teamId}-${puzzleId}`) === 'true'
            setHintUsed(used)
            setLoading(false)
        }
        loadProgress()
    }, [teamId, puzzleId])

    // Find this puzzle's index in shuffled order
    const puzzleIndex = puzzleOrder.indexOf(puzzleId)
    const puzzle = getPuzzle(puzzleId)

    // If puzzle not found or not yet unlocked
    if (loading || !puzzle || puzzleIndex === -1 || puzzleIndex > currentLevel) {
        return (
            <div className="puzzle-view">
                <h2>🔒 Stage Locked</h2>
                <p>This puzzle is not available yet.</p>
                <button onClick={() => navigate('/game')} className="btn">Back to Map</button>
            </div>
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMessage('')

        const correct = code.trim() === puzzle.unlockCode

        if (correct) {
            if (puzzleIndex === currentLevel) {
                const newLevel = currentLevel + 1
                const pointsEarned = 100

                await supabase
                    .from('progress')
                    .update({
                        current_level: newLevel,
                        score: score + pointsEarned
                    })
                    .eq('team_id', teamId)

                setMessage(`✅ Correct! +100 points!`)
                setTimeout(() => {
                    navigate('/game')
                }, 1500)
            } else {
                setMessage('✅ Already solved!')
                setTimeout(() => {
                    navigate('/game')
                }, 1500)
            }
        } else {
            setMessage('❌ Wrong code. Try again.')
        }
    }

    const confirmHint = async () => {
        await supabase
            .from('progress')
            .update({
                hints_used: hintsUsed + 1,
                score: Math.max(0, score - puzzle.hintCost)
            })
            .eq('team_id', teamId)

        localStorage.setItem(`hint-${teamId}-${puzzleId}`, 'true')
        setHintUsed(true)
        setHintsUsed(hintsUsed + 1)
        setScore(Math.max(0, score - puzzle.hintCost))
        setMessage(`💡 Hint unlocked! -${puzzle.hintCost} points`)
        setShowHintModal(false)
    }

    const handleLogout = () => {
        setShowLogoutModal(true)
    }

    return (
        <div className="puzzle-view">
            <h2>{puzzle.title}</h2>

            {/* For Riddles: Show type , but not description & location */}
            {puzzle.type === 'riddle' && (
                <>
                    <p><strong>Type:</strong> 🔍 Physical Hunt</p>
                    <p>Scan the QR code there to get the unlock code.</p>
                </>
            )}

            {/* For Puzzles: Show description and type */}
            {puzzle.type === 'puzzle' && (
                <>
                    <p><em>{puzzle.description}</em></p>
                    <p><strong>Type:</strong> 🧠 Logic Puzzle</p>
                </>
            )}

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
                    onClick={() => setShowHintModal(true)}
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

            {/* Logout and Back Buttons */}
            <div style={{
                display: 'flex',
                gap: '10px',
                marginTop: '20px',
                justifyContent: 'center'
            }}>
                <button onClick={() => navigate('/game')} className="btn">
                    ← Back to Map
                </button>
                <button
                    onClick={handleLogout}
                    className="btn"
                    style={{
                        background: '#300',
                        color: '#f00',
                        padding: '8px 16px',
                        fontWeight: 'bold'
                    }}
                >
                    Logout
                </button>
            </div>

            {/* Modal */}
            {showHintModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>💡 Use a Hint?</h3>
                        <p>This will cost <strong>{puzzle.hintCost} points</strong>.</p>
                        <p>You will not be able to undo this.</p>
                        <div className="modal-actions">
                            <button
                                onClick={() => setShowHintModal(false)}
                                className="btn"
                                style={{ background: '#333' }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmHint}
                                className="btn success"
                            >
                                Yes, Deduct
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Logout Modal */}
            {showLogoutModal && (
                <div className="modal-overlay">
                    <div className="modal">
                        <h3>⚠️ Logout?</h3>
                        <p>Your progress is saved.</p>
                        <p>Are you sure you want to exit?</p>
                        <div className="modal-actions">
                            <button
                                onClick={() => setShowLogoutModal(false)}
                                className="btn"
                                style={{ background: '#333' }}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => {
                                    localStorage.removeItem('teamId')
                                    window.location.href = '/exit'
                                }}
                                className="btn logout"
                            >
                                Yes, Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}