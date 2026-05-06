import React from 'react';

const Sustainability = () => {
    return (
        <section className="section sustainability" id="sustainability">
            <div className="container split-layout">
                <div className="split-content fade-in-up">
                    <h2>Zero-Waste Circular Economy</h2>
                    <p>Our commitment to ESG compliance goes beyond emissions. We monetize every byproduct of the Bergius process, ensuring a true zero-waste industrial cycle.</p>
                    <ul className="feature-list">
                        <li>
                            <div className="feature-icon">🌿</div>
                            <div className="feature-text">
                                <strong>Sulfur Recovery</strong> 
                                <span>Refined into agricultural-grade fertilizers to support domestic food security.</span>
                            </div>
                        </li>
                        <li>
                            <div className="feature-icon">🏗️</div>
                            <div className="feature-text">
                                <strong>Slag Repurposing</strong> 
                                <span>Processed into high-strength additives for the cement and construction industry.</span>
                            </div>
                        </li>
                        <li>
                            <div className="feature-icon">💧</div>
                            <div className="feature-text">
                                <strong>Water Recycling</strong>
                                <span>Closed-loop cooling systems minimizing freshwater consumption by 85%.</span>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="split-image fade-in-up delay-1">
                    <img src="/clean_lab_1778074956232.png" alt="Clean Energy Laboratory Environment" />
                </div>
            </div>
        </section>
    );
};

export default Sustainability;
