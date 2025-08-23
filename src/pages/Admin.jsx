import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Admin() {
    const [teams, setTeams] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchLeaderboard = async () => {
            const { data } = await supabase
                .from('leaderboard')
                .select('*')

            setTeams(data || [])
            setLoading(false)
        }

        const channel = supabase
            .channel('leaderboard-changes')
            .on(
                'postgres_changes',
                { event: 'UPDATE', schema: 'public', table: 'progress' },
                fetchLeaderboard
            )
            .subscribe()

        fetchLeaderboard()

        return () => {
            supabase.removeChannel(channel)
        }
    }, [])

    if (loading) return <div className="admin">Loading leaderboard...</div>

    return (
        <div className="admin">
            <h2>🏆 ALGOHEIST LEADERBOARD</h2>
            <p>Last updated: {new Date().toLocaleTimeString()}</p>

            <table className="leaderboard-table">
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Team</th>
                        <th>Level</th>
                        <th>Hints</th>
                        <th>Total Points</th>
                    </tr>
                </thead>
                <tbody>
                    {teams.map((team, i) => (
                        <tr key={team.team_id}>
                            <td><strong>{i + 1}</strong></td>
                            <td>{team.team_id}</td>
                            <td>Level {team.current_level}</td>
                            <td>{team.hints_used}</td>
                            <td><strong>{team.total_points}</strong></td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <button onClick={() => window.location.reload()} className="btn">
                Refresh
            </button>
        </div>
    )
}