import { useState, useEffect } from 'react';
import logoImg from '../assets/fuel mafia.jpeg';
const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => {
        setMobileMenuOpen(false);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container nav-container">
                <div className="logo-container">
                    <img src={logoImg} alt="Fuel Mafia Logo" className="brand-logo" />
                    <div className="logo">FUEL <span>MAFIA</span></div>
                </div>
                <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
                    <li><a href="#bergius" onClick={closeMenu}>Technology</a></li>
                    <li><a href="#moat" onClick={closeMenu}>Economic Moat</a></li>
                    <li><a href="#sustainability" onClick={closeMenu}>Sustainability</a></li>
                    <li><a href="#logistics" onClick={closeMenu}>B2B Logistics</a></li>
                    <li><a href="#contact" className="btn-primary-small" onClick={closeMenu}>Investor Portal</a></li>
                </ul>
                <button 
                    className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`} 
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    aria-label="Toggle Navigation"
                >
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
