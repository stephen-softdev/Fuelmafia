import React from 'react';

const BergiusAdvantage = () => {
    return (
        <section className="section bergius" id="bergius">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>The Bergius Advantage</h2>
                    <p>High-pressure hydrogenation converting low-cost coal to premium energy yields at 400°C – 500°C.</p>
                </div>
                
                <div className="flowchart-container fade-in-up">
                    <div className="flow-node">
                        <div className="node-title">Low-Cost Coal</div>
                        <div className="node-icon">⛏️</div>
                    </div>
                    <div className="flow-arrow">→</div>
                    <div className="flow-node highlight-node">
                        <div className="node-title">High-Pressure Hydrogenation</div>
                        <div className="node-subtitle">400°C – 500°C | 200+ atm</div>
                        <div className="node-icon">⚡</div>
                    </div>
                    <div className="flow-arrow">→</div>
                    <div className="flow-yields">
                        <div className="flow-node end-node petrol">
                            <div className="node-title">Premium Petrol</div>
                            <div className="node-icon">⛽</div>
                        </div>
                        <div className="flow-node end-node diesel">
                            <div className="node-title">Heavy Diesel</div>
                            <div className="node-icon">🛢️</div>
                        </div>
                        <div className="flow-node end-node lpg">
                            <div className="node-title">LPG</div>
                            <div className="node-icon">🔥</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BergiusAdvantage;
