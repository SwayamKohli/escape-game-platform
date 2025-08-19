import { Link } from 'react-router-dom'
import { FaLinkedin, FaInstagram, FaWhatsapp } from 'react-icons/fa'

export default function Home() {
    return (
        <div className="home-container">

            {/* Title + Tagline */}
            <header className="home-header">
                <h1 className="glitch-title" data-text="ALGOHEIST"></h1>
                <h2 className="tagline">A Cyber Puzzle Heist</h2>
                <h3 className="club-name">
                    Organized by Amity Competitive Programming Club (ACPC)
                </h3>
            </header>

            {/* Mission Brief */}
            <section className="mission-brief">
                <p>
                    🔐 An AI has locked away the ultimate algorithm.
                    <br />
                    🕵️‍♂️ Only the sharpest minds can crack the code.
                    <br />
                    ⏳ 30 minutes. 6 levels. 1 escape.
                </p>
            </section>

            {/* Action Button */}
            <div className="actions">
                <Link to="/login" className="btn primary large">
                    Begin Mission
                </Link>
            </div>

            {/* Social Links */}
            <div className="social-links">
                <a
                    href="https://www.linkedin.com/company/amity-competitive-programming-club/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaLinkedin size={30} />
                </a>
                <a
                    href="https://www.instagram.com/acpc_amity/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaInstagram size={30} />
                </a>
                <a
                    href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <FaWhatsapp size={30} />
                </a>
            </div>

            {/* Footer */}
            <footer className="home-footer">
                <p>© 2025 AlgoHeist | Powered by Logic & Latency</p>
            </footer>
        </div>
    )
}
