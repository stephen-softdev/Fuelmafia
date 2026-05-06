import React from 'react';

const Logistics = () => {
    return (
        <section className="section logistics bg-slate" id="logistics">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>B2B Logistics & Supply</h2>
                    <p>Uninterrupted, high-volume energy delivery for critical industries.</p>
                </div>
                <div className="grid-2">
                    <div className="card dark-card fade-in-up">
                        <div className="card-icon gold">📑</div>
                        <h3>Direct Supply Contracts</h3>
                        <p>We offer fixed-rate, long-term supply agreements for manufacturing plants and national infrastructure projects, insulating you from spot market shocks.</p>
                    </div>
                    <div className="card dark-card fade-in-up delay-1">
                        <div className="card-icon gold">🚛</div>
                        <h3>Fleet Operations</h3>
                        <p>Premium-grade diesel and petrol tailored for large-scale logistics and transportation fleets, maximizing engine longevity and fuel efficiency.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Logistics;
