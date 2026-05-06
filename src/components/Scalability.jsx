import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Scalability = () => {
    const data = {
        labels: ['Phase 1 (Pilot)', 'Phase 2', 'Phase 3 (Expansion)', 'Phase 4', 'Phase 5 (Full Scale)'],
        datasets: [{
            label: 'Daily Production Yield (Metric Tons)',
            data: [50, 200, 450, 750, 1000],
            borderColor: '#D4AF37', // Industrial Gold
            backgroundColor: 'rgba(212, 175, 55, 0.1)',
            borderWidth: 3,
            pointBackgroundColor: '#0A1128', // Deep Navy
            pointBorderColor: '#D4AF37',
            pointBorderWidth: 2,
            pointRadius: 6,
            pointHoverRadius: 8,
            fill: true,
            tension: 0.4 // Smooth curves
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    font: {
                        family: "'Inter', sans-serif",
                        size: 14
                    },
                    color: '#3A405A'
                }
            },
            tooltip: {
                backgroundColor: '#0A1128',
                titleFont: { family: "'Roboto', sans-serif", size: 14 },
                bodyFont: { family: "'Inter', sans-serif", size: 13 },
                padding: 12,
                displayColors: false,
                callbacks: {
                    label: function(context) {
                        return context.parsed.y + ' MT / Day';
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(58, 64, 90, 0.1)',
                    drawBorder: false
                },
                ticks: {
                    font: { family: "'Inter', sans-serif" },
                    color: '#5C6784',
                    callback: function(value) {
                        return value + ' MT';
                    }
                }
            },
            x: {
                grid: {
                    display: false,
                    drawBorder: false
                },
                ticks: {
                    font: { family: "'Inter', sans-serif" },
                    color: '#5C6784'
                }
            }
        },
        interaction: {
            intersect: false,
            mode: 'index',
        },
    };

    return (
        <section className="section scalability" id="scalability">
            <div className="container">
                <div className="section-header fade-in-up">
                    <h2>Growth & Scalability</h2>
                    <p>Projected production scaling from 50 MT to 1,000 MT per day.</p>
                </div>
                <div className="chart-container fade-in-up">
                    <Line data={data} options={options} />
                </div>
            </div>
        </section>
    );
};

export default Scalability;
