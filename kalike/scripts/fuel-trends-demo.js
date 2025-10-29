/**
 * Fuel Usage Trends Demo
 * Interactive chart showing cooking fuel changes from 1976 to 1996
 */

(function() {
    const container = document.getElementById('fuel-trends');
    if (!container) return;

    container.innerHTML = `
        <div class="trends-interface">
            <div class="chart-controls">
                <h4>📊 Cooking Fuel Usage in India</h4>
                <p>See how cooking fuel preferences changed over 20 years (1976-1996)</p>
                <div class="view-selector">
                    <button class="view-btn active" onclick="showView('comparison')">📊 Compare Years</button>
                    <button class="view-btn" onclick="showView('1976')">1976 Only</button>
                    <button class="view-btn" onclick="showView('1996')">1996 Only</button>
                    <button class="view-btn" onclick="showView('animation')">🎬 Animate Change</button>
                </div>
            </div>

            <div class="chart-display">
                <canvas id="trends-canvas" width="700" height="500"></canvas>
            </div>

            <div class="insights-section">
                <h4>💡 Key Insights</h4>
                <div id="insights-content"></div>
            </div>

            <div class="fuel-info-section">
                <h4>ℹ️ About These Fuels</h4>
                <div class="fuel-info-grid">
                    <div class="fuel-info-card">
                        <div class="fuel-icon">🪵</div>
                        <h5>Wood & Upla</h5>
                        <p>Traditional biomass fuels used in rural areas. While renewable, burning them indoors creates harmful smoke.</p>
                    </div>
                    <div class="fuel-info-card">
                        <div class="fuel-icon">🛢️</div>
                        <h5>Kerosene</h5>
                        <p>Petroleum-based fuel used for cooking and lighting. Subsidized by government but produces smoke.</p>
                    </div>
                    <div class="fuel-info-card">
                        <div class="fuel-icon">🔥</div>
                        <h5>LPG (Cooking Gas)</h5>
                        <p>Clean-burning fuel in cylinders. Much healthier and more efficient than wood or kerosene.</p>
                    </div>
                    <div class="fuel-info-card">
                        <div class="fuel-icon">⚡</div>
                        <h5>Others</h5>
                        <p>Includes electricity, biogas, and coal. Small but growing segment of cooking fuel use.</p>
                    </div>
                </div>
            </div>
        </div>

        <style>
            .trends-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .chart-controls, .chart-display, .insights-section, .fuel-info-section {
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                border-radius: 8px;
            }

            .chart-controls h4, .insights-section h4, .fuel-info-section h4 {
                color: #047857;
                margin-bottom: 1rem;
            }

            .view-selector {
                display: flex;
                gap: 0.5rem;
                margin-top: 1rem;
                flex-wrap: wrap;
            }

            .view-btn {
                padding: 0.75rem 1.5rem;
                background: white;
                border: 2px solid #047857;
                color: #047857;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .view-btn:hover {
                background: #f0fdf4;
            }

            .view-btn.active {
                background: #047857;
                color: white;
            }

            #trends-canvas {
                display: block;
                margin: 0 auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .insight-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                margin-bottom: 1rem;
                border-left: 4px solid #047857;
            }

            .insight-card:last-child {
                margin-bottom: 0;
            }

            .insight-card strong {
                color: #047857;
                display: block;
                margin-bottom: 0.5rem;
            }

            .stat-highlight {
                display: inline-block;
                background: #fef3c7;
                color: #d97706;
                padding: 0.25rem 0.5rem;
                border-radius: 4px;
                font-weight: 600;
            }

            .fuel-info-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
            }

            .fuel-info-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                text-align: center;
            }

            .fuel-icon {
                font-size: 3rem;
                margin-bottom: 0.5rem;
            }

            .fuel-info-card h5 {
                color: #047857;
                margin-bottom: 0.5rem;
            }

            .fuel-info-card p {
                color: #6b7280;
                font-size: 0.9rem;
                line-height: 1.5;
            }
        </style>
    `;

    // Initialize with comparison view
    showView('comparison');
})();

// Data from the chapter (1976 vs 1996)
const fuelData = {
    1976: {
        'Wood/Upla': 85,
        'Kerosene': 8,
        'LPG': 5,
        'Others': 2
    },
    1996: {
        'Wood/Upla': 60,
        'Kerosene': 12,
        'LPG': 25,
        'Others': 3
    }
};

const fuelColors = {
    'Wood/Upla': '#92400e',
    'Kerosene': '#dc2626',
    'LPG': '#2563eb',
    'Others': '#6b7280'
};

let currentView = 'comparison';
let animationFrame = 0;

window.showView = function(view) {
    currentView = view;

    // Update button states
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Draw appropriate chart
    if (view === 'animation') {
        animateTransition();
    } else if (view === 'comparison') {
        drawComparisonChart();
    } else {
        drawSingleYearChart(view);
    }

    // Update insights
    updateInsights(view);
};

function drawComparisonChart() {
    const canvas = document.getElementById('trends-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 80;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Title
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillStyle = '#047857';
    ctx.textAlign = 'center';
    ctx.fillText('Cooking Fuel Usage in India: 1976 vs 1996', canvas.width / 2, 35);

    // Draw grouped bars
    const fuels = Object.keys(fuelData[1976]);
    const groupWidth = chartWidth / fuels.length;
    const barWidth = (groupWidth - 40) / 2;

    fuels.forEach((fuel, index) => {
        const x = padding + index * groupWidth;
        const value1976 = fuelData[1976][fuel];
        const value1996 = fuelData[1996][fuel];

        // 1976 bar
        const height1976 = (value1976 / 100) * chartHeight;
        const y1976 = padding + chartHeight - height1976;

        ctx.fillStyle = fuelColors[fuel];
        ctx.globalAlpha = 0.7;
        ctx.fillRect(x + 10, y1976, barWidth, height1976);

        // Value label
        ctx.globalAlpha = 1;
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.textAlign = 'center';
        ctx.fillText(`${value1976}%`, x + 10 + barWidth / 2, y1976 - 5);

        // 1996 bar
        const height1996 = (value1996 / 100) * chartHeight;
        const y1996 = padding + chartHeight - height1996;

        ctx.fillStyle = fuelColors[fuel];
        ctx.globalAlpha = 1;
        ctx.fillRect(x + 10 + barWidth + 10, y1996, barWidth, height1996);

        // Value label
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.fillText(`${value1996}%`, x + 10 + barWidth + 10 + barWidth / 2, y1996 - 5);

        // Fuel name
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'center';
        const labelX = x + groupWidth / 2;
        ctx.fillText(fuel, labelX, padding + chartHeight + 30);
    });

    // Legend
    ctx.fillStyle = '#6b7280';
    ctx.font = '14px Inter, sans-serif';
    ctx.textAlign = 'center';

    ctx.globalAlpha = 0.7;
    ctx.fillRect(canvas.width / 2 - 100, padding + chartHeight + 50, 20, 20);
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
    ctx.fillText('1976', canvas.width / 2 - 75, padding + chartHeight + 65);

    ctx.fillRect(canvas.width / 2 + 10, padding + chartHeight + 50, 20, 20);
    ctx.fillText('1996', canvas.width / 2 + 35, padding + chartHeight + 65);

    // Y-axis
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, padding + chartHeight);
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.stroke();

    // Y-axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 100; i += 20) {
        const y = padding + chartHeight - (i / 100) * chartHeight;
        ctx.fillText(`${i}%`, padding - 10, y + 4);

        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(padding + chartWidth, y);
        ctx.stroke();
    }
}

function drawSingleYearChart(year) {
    const canvas = document.getElementById('trends-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const padding = 80;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Title
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.fillStyle = '#047857';
    ctx.textAlign = 'center';
    ctx.fillText(`Cooking Fuel Usage in India (${year})`, canvas.width / 2, 35);

    // Draw bars
    const data = fuelData[year];
    const fuels = Object.keys(data);
    const barWidth = (chartWidth / fuels.length) - 30;

    fuels.forEach((fuel, index) => {
        const value = data[fuel];
        const x = padding + index * (chartWidth / fuels.length) + 15;
        const height = (value / 100) * chartHeight;
        const y = padding + chartHeight - height;

        // Bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + height);
        gradient.addColorStop(0, fuelColors[fuel]);
        gradient.addColorStop(1, fuelColors[fuel] + '80');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, height);

        // Value
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.textAlign = 'center';
        ctx.fillText(`${value}%`, x + barWidth / 2, y - 10);

        // Label
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.fillText(fuel, x + barWidth / 2, padding + chartHeight + 30);
    });

    // Axes
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, padding + chartHeight);
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.stroke();

    // Y-axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Inter, sans-serif';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 100; i += 20) {
        const y = padding + chartHeight - (i / 100) * chartHeight;
        ctx.fillText(`${i}%`, padding - 10, y + 4);
    }
}

function animateTransition() {
    const canvas = document.getElementById('trends-canvas');
    const ctx = canvas.getContext('2d');

    const totalFrames = 60;
    let frame = 0;

    function animate() {
        if (frame > totalFrames || currentView !== 'animation') {
            return;
        }

        const progress = frame / totalFrames;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const padding = 80;
        const chartWidth = canvas.width - padding * 2;
        const chartHeight = canvas.height - padding * 2;

        // Title
        ctx.font = 'bold 20px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'center';
        ctx.fillText('Cooking Fuel Usage Change: 1976 → 1996', canvas.width / 2, 35);

        // Draw animated bars
        const fuels = Object.keys(fuelData[1976]);
        const barWidth = (chartWidth / fuels.length) - 30;

        fuels.forEach((fuel, index) => {
            const value1976 = fuelData[1976][fuel];
            const value1996 = fuelData[1996][fuel];
            const currentValue = value1976 + (value1996 - value1976) * progress;

            const x = padding + index * (chartWidth / fuels.length) + 15;
            const height = (currentValue / 100) * chartHeight;
            const y = padding + chartHeight - height;

            // Bar
            const gradient = ctx.createLinearGradient(0, y, 0, y + height);
            gradient.addColorStop(0, fuelColors[fuel]);
            gradient.addColorStop(1, fuelColors[fuel] + '80');
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, height);

            // Value
            ctx.font = 'bold 16px Inter, sans-serif';
            ctx.fillStyle = '#374151';
            ctx.textAlign = 'center';
            ctx.fillText(`${Math.round(currentValue)}%`, x + barWidth / 2, y - 10);

            // Label
            ctx.font = '13px Inter, sans-serif';
            ctx.fillStyle = '#047857';
            ctx.fillText(fuel, x + barWidth / 2, padding + chartHeight + 30);

            // Change indicator
            const change = value1996 - value1976;
            if (change !== 0) {
                ctx.font = '12px Inter, sans-serif';
                ctx.fillStyle = change > 0 ? '#16a34a' : '#dc2626';
                const arrow = change > 0 ? '↑' : '↓';
                ctx.fillText(`${arrow}${Math.abs(change)}%`, x + barWidth / 2, y - 30);
            }
        });

        // Axes
        ctx.strokeStyle = '#d1d5db';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, padding + chartHeight);
        ctx.lineTo(padding + chartWidth, padding + chartHeight);
        ctx.stroke();

        // Y-axis labels
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'right';
        for (let i = 0; i <= 100; i += 20) {
            const y = padding + chartHeight - (i / 100) * chartHeight;
            ctx.fillText(`${i}%`, padding - 10, y + 4);
        }

        // Year indicator
        const year = Math.round(1976 + (1996 - 1976) * progress);
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'right';
        ctx.fillText(`Year: ${year}`, canvas.width - padding, 70);

        frame++;
        requestAnimationFrame(animate);
    }

    animate();
}

function updateInsights(view) {
    const container = document.getElementById('insights-content');

    if (view === 'comparison' || view === 'animation') {
        container.innerHTML = `
            <div class="insight-card">
                <strong>🪵 Traditional Fuels Declining</strong>
                <p>Wood and Upla usage dropped from <span class="stat-highlight">85% to 60%</span> - a decrease of 25 percentage points. This shows many families are moving away from traditional biomass fuels.</p>
            </div>
            <div class="insight-card">
                <strong>🔥 LPG Adoption Soaring</strong>
                <p>LPG usage increased dramatically from <span class="stat-highlight">5% to 25%</span> - a 5-fold increase! This is great news for health, as LPG burns much cleaner than wood or kerosene.</p>
            </div>
            <div class="insight-card">
                <strong>🛢️ Kerosene Also Increasing</strong>
                <p>Kerosene use rose from <span class="stat-highlight">8% to 12%</span>. While cleaner than wood, kerosene still produces harmful smoke and is being phased out in favor of LPG.</p>
            </div>
            <div class="insight-card">
                <strong>💡 Why This Matters</strong>
                <p>Cleaner cooking fuels mean healthier families! Indoor air pollution from burning wood and upla causes serious respiratory problems, especially for women and children who spend more time near cooking areas.</p>
            </div>
        `;
    } else if (view === '1976') {
        container.innerHTML = `
            <div class="insight-card">
                <strong>📅 1976: Traditional Dominance</strong>
                <p>In 1976, <span class="stat-highlight">85%</span> of Indian households relied on wood and upla for cooking. Only 5% had access to LPG, which was mostly limited to urban areas.</p>
            </div>
        `;
    } else if (view === '1996') {
        container.innerHTML = `
            <div class="insight-card">
                <strong>📅 1996: Gradual Modernization</strong>
                <p>By 1996, <span class="stat-highlight">25%</span> of households were using LPG, showing significant progress. However, 60% still depended on wood and upla, indicating much work remained to be done.</p>
            </div>
        `;
    }
}
