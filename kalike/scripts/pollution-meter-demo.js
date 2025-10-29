/**
 * Pollution Comparison Demo
 * Interactive visualization of pollution levels from different fuel types
 */

(function() {
    const container = document.getElementById('pollution-meter');
    if (!container) return;

    container.innerHTML = `
        <div class="pollution-interface">
            <div class="fuel-selector">
                <h4>⛽ Select Fuel Type to Analyze</h4>
                <div class="fuel-buttons">
                    <button class="fuel-btn active" data-fuel="petrol" onclick="selectFuel('petrol')">
                        🚗 Petrol
                    </button>
                    <button class="fuel-btn" data-fuel="diesel" onclick="selectFuel('diesel')">
                        🚙 Diesel
                    </button>
                    <button class="fuel-btn" data-fuel="cng" onclick="selectFuel('cng')">
                        🌿 CNG
                    </button>
                    <button class="fuel-btn" data-fuel="electric" onclick="selectFuel('electric')">
                        ⚡ Electric
                    </button>
                </div>
            </div>

            <div class="pollution-display">
                <h4>💨 Pollution Levels (per 100 km)</h4>
                <canvas id="pollution-canvas" width="600" height="400"></canvas>
            </div>

            <div class="pollutant-details">
                <h4>🔬 Pollutant Breakdown</h4>
                <div id="pollutant-info"></div>
            </div>

            <div class="health-impact">
                <h4>⚕️ Health & Environmental Impact</h4>
                <div id="health-info"></div>
            </div>

            <div class="comparison-mode">
                <h4>📊 Compare All Fuels</h4>
                <button onclick="showPollutionComparison()" class="compare-btn">Show Comparison</button>
                <div id="pollution-comparison"></div>
            </div>
        </div>

        <style>
            .pollution-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .fuel-selector, .pollution-display, .pollutant-details, .health-impact, .comparison-mode {
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                border-radius: 8px;
            }

            .fuel-selector h4, .pollution-display h4, .pollutant-details h4, .health-impact h4, .comparison-mode h4 {
                color: #047857;
                margin-bottom: 1rem;
            }

            .fuel-buttons {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
                gap: 1rem;
            }

            .fuel-btn {
                padding: 1rem;
                background: white;
                border: 2px solid #047857;
                color: #047857;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                font-size: 1rem;
                transition: all 0.3s ease;
            }

            .fuel-btn:hover {
                background: #f0fdf4;
                transform: translateY(-2px);
            }

            .fuel-btn.active {
                background: #047857;
                color: white;
            }

            #pollution-canvas {
                display: block;
                margin: 1rem auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .pollutant-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
            }

            .pollutant-card {
                background: white;
                padding: 1rem;
                border-radius: 8px;
                border-left: 4px solid #047857;
            }

            .pollutant-name {
                color: #047857;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }

            .pollutant-amount {
                font-size: 1.5rem;
                font-weight: 700;
                color: #374151;
                margin-bottom: 0.5rem;
            }

            .pollutant-level {
                display: inline-block;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.85rem;
                font-weight: 600;
            }

            .level-low {
                background: #dcfce7;
                color: #16a34a;
            }

            .level-medium {
                background: #fef3c7;
                color: #f59e0b;
            }

            .level-high {
                background: #fee2e2;
                color: #dc2626;
            }

            .level-zero {
                background: #dbeafe;
                color: #2563eb;
            }

            .health-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
            }

            .compare-btn {
                padding: 0.75rem 2rem;
                background: #047857;
                color: white;
                border: none;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                font-size: 1rem;
                transition: all 0.3s ease;
            }

            .compare-btn:hover {
                background: #065f46;
                transform: translateY(-2px);
            }
        </style>
    `;

    // Initialize with petrol
    selectFuel('petrol');
})();

// Pollution data (approximate values per 100 km)
const pollutionData = {
    petrol: {
        co2: 18.5, // kg
        co: 4.2, // g
        nox: 1.5, // g
        pm: 0.5, // g (particulate matter)
        hc: 2.1, // g (hydrocarbons)
        color: '#ef4444',
        health: {
            risk: 'High',
            description: 'Petrol vehicles emit significant amounts of carbon monoxide, nitrogen oxides, and hydrocarbons. These pollutants can cause respiratory problems, aggravate asthma, and contribute to smog formation.',
            diseases: ['Respiratory infections', 'Asthma', 'Lung damage', 'Cardiovascular issues']
        }
    },
    diesel: {
        co2: 21.5, // kg
        co: 1.8, // g
        nox: 6.5, // g
        pm: 3.2, // g
        hc: 0.9, // g
        color: '#78350f',
        health: {
            risk: 'Very High',
            description: 'Diesel vehicles produce high levels of particulate matter and nitrogen oxides. The tiny particles can penetrate deep into lungs and bloodstream, causing serious health problems.',
            diseases: ['Lung cancer', 'Heart disease', 'Chronic bronchitis', 'Premature death']
        }
    },
    cng: {
        co2: 14.8, // kg
        co: 2.1, // g
        nox: 0.8, // g
        pm: 0.1, // g
        hc: 1.2, // g
        color: '#16a34a',
        health: {
            risk: 'Low',
            description: 'CNG burns much cleaner than petrol or diesel. It produces significantly less particulate matter and nitrogen oxides, making it a healthier choice for both people and the environment.',
            diseases: ['Minimal respiratory impact', 'Reduced cardiovascular stress']
        }
    },
    electric: {
        co2: 6.6, // kg (from electricity generation)
        co: 0, // g
        nox: 0, // g
        pm: 0, // g
        hc: 0, // g
        color: '#2563eb',
        health: {
            risk: 'Minimal',
            description: 'Electric vehicles produce zero tailpipe emissions! While electricity generation may produce some emissions, EVs are much cleaner overall and don\'t pollute the local air where people breathe.',
            diseases: ['No direct emissions', 'Clean air in cities']
        }
    }
};

let currentFuel = 'petrol';

window.selectFuel = function(fuelType) {
    currentFuel = fuelType;

    // Update button states
    document.querySelectorAll('.fuel-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-fuel="${fuelType}"]`).classList.add('active');

    // Draw pollution chart
    drawPollutionChart(fuelType);

    // Update pollutant details
    updatePollutantDetails(fuelType);

    // Update health impact
    updateHealthImpact(fuelType);
};

function drawPollutionChart(fuelType) {
    const canvas = document.getElementById('pollution-canvas');
    const ctx = canvas.getContext('2d');
    const data = pollutionData[fuelType];

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Set up chart
    const padding = 60;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Find max value for scaling
    const maxCO2 = 25; // Fixed scale for consistent comparison
    const maxOther = 7;

    // Draw title
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.fillStyle = '#047857';
    ctx.textAlign = 'center';
    ctx.fillText(`Pollution from ${fuelType.toUpperCase()} (per 100 km)`, canvas.width / 2, 30);

    // Draw bars
    const pollutants = [
        { name: 'CO₂', value: data.co2, unit: 'kg', max: maxCO2 },
        { name: 'CO', value: data.co, unit: 'g', max: maxOther },
        { name: 'NOₓ', value: data.nox, unit: 'g', max: maxOther },
        { name: 'PM', value: data.pm, unit: 'g', max: maxOther },
        { name: 'HC', value: data.hc, unit: 'g', max: maxOther }
    ];

    const barWidth = chartWidth / pollutants.length - 20;
    const barSpacing = 20;

    pollutants.forEach((pollutant, index) => {
        const x = padding + index * (barWidth + barSpacing);
        const height = (pollutant.value / pollutant.max) * chartHeight;
        const y = padding + chartHeight - height;

        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, y + height);
        gradient.addColorStop(0, data.color);
        gradient.addColorStop(1, data.color + '80');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, height);

        // Draw value
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.textAlign = 'center';
        ctx.fillText(`${pollutant.value} ${pollutant.unit}`, x + barWidth / 2, y - 10);

        // Draw label
        ctx.font = '12px Inter, sans-serif';
        ctx.fillStyle = '#6b7280';
        ctx.fillText(pollutant.name, x + barWidth / 2, padding + chartHeight + 30);
    });

    // Draw baseline
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding + chartHeight);
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.stroke();
}

function updatePollutantDetails(fuelType) {
    const data = pollutionData[fuelType];
    const container = document.getElementById('pollutant-info');

    const pollutants = [
        {
            name: 'Carbon Dioxide (CO₂)',
            amount: `${data.co2} kg`,
            level: data.co2 > 20 ? 'high' : data.co2 > 15 ? 'medium' : data.co2 > 10 ? 'low' : 'low',
            info: 'Main greenhouse gas contributing to climate change'
        },
        {
            name: 'Carbon Monoxide (CO)',
            amount: `${data.co} g`,
            level: data.co > 3 ? 'high' : data.co > 1.5 ? 'medium' : data.co > 0 ? 'low' : 'zero',
            info: 'Toxic gas that reduces oxygen delivery in blood'
        },
        {
            name: 'Nitrogen Oxides (NOₓ)',
            amount: `${data.nox} g`,
            level: data.nox > 5 ? 'high' : data.nox > 2 ? 'medium' : data.nox > 0 ? 'low' : 'zero',
            info: 'Causes acid rain and respiratory problems'
        },
        {
            name: 'Particulate Matter (PM)',
            amount: `${data.pm} g`,
            level: data.pm > 2 ? 'high' : data.pm > 0.5 ? 'medium' : data.pm > 0 ? 'low' : 'zero',
            info: 'Tiny particles that penetrate deep into lungs'
        },
        {
            name: 'Hydrocarbons (HC)',
            amount: `${data.hc} g`,
            level: data.hc > 1.8 ? 'high' : data.hc > 1 ? 'medium' : data.hc > 0 ? 'low' : 'zero',
            info: 'Contributes to smog and air pollution'
        }
    ];

    let html = '<div class="pollutant-grid">';
    pollutants.forEach(pollutant => {
        html += `
            <div class="pollutant-card">
                <div class="pollutant-name">${pollutant.name}</div>
                <div class="pollutant-amount">${pollutant.amount}</div>
                <div class="pollutant-level level-${pollutant.level}">
                    ${pollutant.level === 'zero' ? 'Zero Emission' : pollutant.level.toUpperCase()}
                </div>
                <p style="margin-top: 0.5rem; color: #6b7280; font-size: 0.9rem;">${pollutant.info}</p>
            </div>
        `;
    });
    html += '</div>';

    container.innerHTML = html;
}

function updateHealthImpact(fuelType) {
    const data = pollutionData[fuelType];
    const container = document.getElementById('health-info');

    const riskColors = {
        'Very High': '#dc2626',
        'High': '#f59e0b',
        'Low': '#16a34a',
        'Minimal': '#2563eb'
    };

    container.innerHTML = `
        <div class="health-card">
            <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                <div style="flex: 1;">
                    <span style="font-size: 0.9rem; color: #6b7280;">Health Risk Level:</span>
                    <div style="font-size: 1.5rem; font-weight: 700; color: ${riskColors[data.health.risk]}; margin-top: 0.25rem;">
                        ${data.health.risk}
                    </div>
                </div>
            </div>
            <p style="color: #374151; line-height: 1.6; margin-bottom: 1rem;">
                ${data.health.description}
            </p>
            <div style="background: #f9fafb; padding: 1rem; border-radius: 6px;">
                <strong style="color: #047857;">Associated Health Concerns:</strong>
                <ul style="margin-top: 0.5rem; padding-left: 1.5rem; color: #6b7280;">
                    ${data.health.diseases.map(disease => `<li>${disease}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
}

window.showPollutionComparison = function() {
    const container = document.getElementById('pollution-comparison');

    let html = '<div style="margin-top: 1.5rem; background: white; padding: 1.5rem; border-radius: 8px;">';
    html += '<h5 style="color: #047857; margin-bottom: 1rem;">Total Pollution Comparison (per 100 km)</h5>';

    // Calculate total pollution score (weighted)
    const scores = Object.entries(pollutionData).map(([fuel, data]) => {
        const score = data.co2 + (data.co * 0.5) + (data.nox * 0.5) + (data.pm * 0.5) + (data.hc * 0.5);
        return { fuel, score, data };
    });

    scores.sort((a, b) => a.score - b.score);
    const maxScore = scores[scores.length - 1].score;

    scores.forEach(item => {
        const widthPercent = (item.score / maxScore) * 100;
        html += `
            <div style="margin-bottom: 1rem;">
                <div style="color: ${item.data.color}; font-weight: 600; margin-bottom: 0.25rem; text-transform: uppercase;">
                    ${item.fuel}
                </div>
                <div style="background: #e5e7eb; height: 30px; border-radius: 6px; overflow: hidden;">
                    <div style="width: ${widthPercent}%; height: 100%; background: ${item.data.color}; display: flex; align-items: center; justify-content: flex-end; padding-right: 0.5rem; color: white; font-weight: 600;">
                        ${item.score.toFixed(1)}
                    </div>
                </div>
            </div>
        `;
    });

    const cleanest = scores[0];
    const dirtiest = scores[scores.length - 1];
    const reduction = ((1 - cleanest.score / dirtiest.score) * 100).toFixed(1);

    html += `
        <div style="margin-top: 1.5rem; padding: 1rem; background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); border-radius: 8px; border-left: 4px solid #16a34a;">
            <strong>🌟 Key Insight:</strong> Switching from ${dirtiest.fuel.toUpperCase()} to ${cleanest.fuel.toUpperCase()} reduces pollution by ${reduction}%!
        </div>
    `;

    html += '</div>';
    container.innerHTML = html;
};
