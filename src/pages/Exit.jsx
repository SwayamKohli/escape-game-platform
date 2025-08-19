import { useEffect } from 'react'

export default function Exit() {
    useEffect(() => {
        // Clear team session
        localStorage.removeItem('teamId')
    }, [])

    return (
        <div className="exit-container">
            <h1>🚨 MISSION ENDED</h1>
            <p>You've logged out of the AlgoHeist system.</p>
            <p>Thank you for playing!</p>

            <div className="exit-actions">
                <a href="/" className="btn primary">Return Home</a>
            </div>
        </div>
    )
}