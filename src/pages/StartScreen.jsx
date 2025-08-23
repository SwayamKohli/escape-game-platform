import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function StartScreen({ teamId }) {
    const [eventStartTime, setEventStartTime] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const loadStartTime = async () => {
            const { data, error } = await supabase
                .from('config')
                .select('value')
                .eq('key', 'event_start_time')
                .single()

            if (error) {
                setError('Failed to load event time.')
                setLoading(false)
                return
            }

            // Convert to milliseconds
            setEventStartTime(new Date(data.value).getTime())
            setLoading(false)
        }

        loadStartTime()
    }, [])

    if (loading) return <div className="start-screen">Loading event...</div>
    if (error) return <div className="start-screen error">{error}</div>

    const now = Date.now()
    const hasStarted = now >= eventStartTime

    return (
        <div className="start-screen">
            <h1>🔐 ALGOHEIST</h1>
            <p className="tagline">The AI Heist Begins Soon</p>

            {hasStarted ? (
                <>
                    <p>The event has started!</p>
                    <button
                        onClick={() => {
                            // Mark as started for this team
                            localStorage.setItem(`start-accepted-${teamId}`, 'true')
                            navigate('/game')
                        }}
                        className="btn primary large"
                    >
                        Begin Mission
                    </button>
                </>
            ) : (
                <div className="countdown">
                    <p>Event starts in:</p>
                    <div className="clock">
                        <span className="time">
                            {Math.floor((eventStartTime - now) / 1000 / 60)}:
                            {String(Math.floor((eventStartTime - now) / 1000) % 60).padStart(2, '0')}
                        </span>
                    </div>
                    <p>Stay ready.</p>
                </div>
            )}
        </div>
    )
}