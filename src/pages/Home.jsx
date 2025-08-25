// src/pages/Home.jsx

import { Link } from 'react-router-dom'
import { FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Home() {
    return (
        <div className="home-container">
            <div className="glitch-title" data-text="ALGOHEIST">ALGOHEIST</div>
            <h2 className="tagline">A Cyber Puzzle Heist</h2>
            <h3 className="club-name">Organized by Amity Competitive Programming Club (ACPC)</h3>

            <div className="mission-brief">
                <p>
                    🔐 An AI has locked away the ultimate algorithm.<br />
                    🕵️‍♂️ Only the sharpest minds can crack the code.<br />
                    ⏳ <strong>45 minutes. 10 levels. 1 escape.</strong><br />
                    🎯 5 physical hunts + 5 logic puzzles<br />
                    🔄 Each team gets a unique puzzle sequence
                </p>
            </div>

            <div className="actions">
                <Link to="/login" className="btn primary large">
                    Begin Mission
                </Link>
            </div>

            {/* Social Links Section */}
            <div className="social-links">
                <a
                    href="https://www.linkedin.com/company/amity-competitive-programming-club/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaLinkedin size={28} />
                </a>
                <a
                    href="https://www.instagram.com/acpc_amity/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaInstagram size={28} />
                </a>
                <a
                    href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaWhatsapp size={28} />
                </a>
            </div>

            <footer className="home-footer">
                <p>© 2025 AlgoHeist | Powered by Logic & Latency</p>
            </footer>
        </div>
    )
}