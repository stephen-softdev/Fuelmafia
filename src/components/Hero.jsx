import React from 'react';

const Hero = () => {
    return (
        <header className="hero" id="home">
            <div className="hero-overlay"></div>
            <div className="container hero-container">
                <div className="hero-content fade-in-up">
                    <h1>Architecting Energy Independence & Feedstock Arbitrage</h1>
                    <p>Pioneering high-yield coal-to-liquid (CTL) conversions via the Bergius process. Precision engineering for a robust, resilient industrial energy enterprise.</p>
                    <div className="hero-ctas">
                        <a href="#contact" className="btn-primary">Investor Relations</a>
                        <a href="#logistics" className="btn-secondary">Bulk Supply Inquiries</a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
