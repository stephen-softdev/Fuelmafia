import React from 'react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-logo-container">
                        <img src="/logo.png" alt="Fuel Mafia Logo" className="brand-logo footer-brand-logo" />
                        <div className="footer-logo">FUEL <span>MAFIA</span></div>
                    </div>
                    <p>Architecting Energy Independence through Advanced CTL Technologies.</p>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} <strong className="text-gold">Fuel Mafia</strong>. All rights reserved. | Precision Energy Engineering</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
