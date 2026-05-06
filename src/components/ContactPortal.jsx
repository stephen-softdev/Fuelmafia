import React, { useState } from 'react';

const ContactPortal = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setMessage('');

        // Simulate API Call
        setTimeout(() => {
            setIsSubmitting(false);
            setMessage('Access request submitted securely. Our Investor Relations team will contact you within 24 hours.');
            e.target.reset();
            
            setTimeout(() => {
                setMessage('');
            }, 8000);
        }, 1500);
    };

    return (
        <section className="section contact" id="contact">
            <div className="container">
                <div className="contact-wrapper fade-in-up">
                    <div className="contact-info">
                        <h2>Institutional Investor Portal</h2>
                        <p>Request detailed financial projections, technical whitepapers, and operational data room access.</p>
                        <div className="contact-details">
                            <div className="contact-item">
                                <span className="contact-icon">🏢</span>
                                <p><strong>Corporate HQ:</strong><br/>Financial District, Energy Corridor</p>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">📞</span>
                                <p><strong>Direct Line:</strong><br/><a href="tel:+919361332181" className="text-gold">+919361332181</a></p>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">✉️</span>
                                <p><strong>Email:</strong><br/><a href="mailto:fuelmafiaa@gmail.com" className="text-gold">fuelmafiaa@gmail.com</a></p>
                            </div>
                        </div>
                    </div>
                    <div className="contact-form-container">
                        <form id="investorForm" className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="fullName">Full Name / Title</label>
                                <input type="text" id="fullName" required placeholder="John Doe, Managing Director" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="institution">Institution / Firm</label>
                                <input type="text" id="institution" required placeholder="Global Capital Partners" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Corporate Email</label>
                                <input type="email" id="email" required placeholder="j.doe@institution.com" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="interest">Area of Interest</label>
                                <select id="interest" required defaultValue="">
                                    <option value="" disabled>Select an option...</option>
                                    <option value="financials">Financial Projections & Yield Data</option>
                                    <option value="technical">Technical Whitepapers (Bergius Process)</option>
                                    <option value="supply">Bulk Supply / Off-take Agreements</option>
                                    <option value="other">Other Inquiry</option>
                                </select>
                            </div>
                            <button 
                                type="submit" 
                                className="btn-primary w-100" 
                                disabled={isSubmitting}
                                style={{ opacity: isSubmitting ? 0.7 : 1 }}
                            >
                                {isSubmitting ? 'Processing Request...' : 'Request Access'}
                            </button>
                            {message && (
                                <div className="form-message success">{message}</div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactPortal;
