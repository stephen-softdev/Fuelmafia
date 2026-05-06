import React from 'react';

const EconomicMoat = () => {
    return (
        <section className="section moat bg-slate" id="moat">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>The Economic Moat</h2>
                    <p>A resilient arbitrage strategy designed to out-perform traditional crude refining.</p>
                </div>
                <div className="grid-3">
                    <div className="card fade-in-up">
                        <div className="card-icon">📈</div>
                        <h3>Feedstock Arbitrage</h3>
                        <p>Leveraging abundant, low-cost domestic coal reserves to produce high-value liquid fuels, securing exceptionally high-yield profit margins.</p>
                    </div>
                    <div className="card fade-in-up delay-1">
                        <div className="card-icon">🛡️</div>
                        <h3>OPEC Insulation</h3>
                        <p>Complete decoupling from global crude oil market volatility, ensuring predictable operational costs and stable long-term supply.</p>
                    </div>
                    <div className="card fade-in-up delay-2">
                        <div className="card-icon">⚙️</div>
                        <h3>Precision Engineering</h3>
                        <p>State-of-the-art fractional distillation columns and chemical reactors optimized for maximum thermodynamic efficiency.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EconomicMoat;
