/**
 * Conservation Impact Demo
 * Interactive tool showing how small changes make big differences
 */

(function() {
    const container = document.getElementById('conservation-impact');
    if (!container) return;

    container.innerHTML = `
        <div class="conservation-interface">
            <div class="action-selector">
                <h4>🌱 Choose Your Conservation Actions</h4>
                <p>Select the actions you're willing to take and see your impact!</p>
                <div class="actions-grid">
                    <label class="action-checkbox">
                        <input type="checkbox" value="walk" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🚶</div>
                            <div class="action-name">Walk for Short Trips</div>
                            <div class="action-desc">Instead of taking vehicle for trips under 1 km</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="cycle" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🚴</div>
                            <div class="action-name">Cycle Regularly</div>
                            <div class="action-desc">Use bicycle for trips under 5 km</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="public" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🚌</div>
                            <div class="action-name">Use Public Transport</div>
                            <div class="action-desc">Take bus/metro instead of car</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="carpool" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🚗</div>
                            <div class="action-name">Carpool</div>
                            <div class="action-desc">Share rides with neighbors</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="no-idle" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🔴</div>
                            <div class="action-name">Turn Off Engine</div>
                            <div class="action-desc">Don't idle when waiting</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="trees" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">🌳</div>
                            <div class="action-name">Plant Trees</div>
                            <div class="action-desc">Plant and care for trees yearly</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="plastic" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">♻️</div>
                            <div class="action-name">Reduce Plastic</div>
                            <div class="action-desc">Use reusable bags and bottles</div>
                        </div>
                    </label>

                    <label class="action-checkbox">
                        <input type="checkbox" value="electricity" onchange="calculateImpact()">
                        <div class="action-card">
                            <div class="action-icon">💡</div>
                            <div class="action-name">Save Electricity</div>
                            <div class="action-desc">Turn off unused lights and fans</div>
                        </div>
                    </label>
                </div>
            </div>

            <div class="impact-display">
                <h4>📊 Your Annual Impact</h4>
                <div id="impact-results"></div>
            </div>

            <div class="scale-selector">
                <h4>🌍 Scale It Up!</h4>
                <p>See what happens when more people join you:</p>
                <div class="scale-controls">
                    <button onclick="scaleImpact(1)" class="scale-btn active">Just You</button>
                    <button onclick="scaleImpact(10)" class="scale-btn">10 Friends</button>
                    <button onclick="scaleImpact(100)" class="scale-btn">100 People</button>
                    <button onclick="scaleImpact(1000)" class="scale-btn">1,000 People</button>
                    <button onclick="scaleImpact(1000000)" class="scale-btn">1 Million People!</button>
                </div>
                <div id="scaled-impact"></div>
            </div>

            <div class="visualization">
                <h4>📈 Impact Visualization</h4>
                <canvas id="impact-canvas" width="700" height="400"></canvas>
            </div>
        </div>

        <style>
            .conservation-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .action-selector, .impact-display, .scale-selector, .visualization {
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                border-radius: 8px;
            }

            .action-selector h4, .impact-display h4, .scale-selector h4, .visualization h4 {
                color: #047857;
                margin-bottom: 1rem;
            }

            .actions-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1rem;
                margin-top: 1rem;
            }

            .action-checkbox {
                cursor: pointer;
            }

            .action-checkbox input[type="checkbox"] {
                display: none;
            }

            .action-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                border: 2px solid #e5e7eb;
                transition: all 0.3s ease;
                text-align: center;
            }

            .action-checkbox:hover .action-card {
                border-color: #047857;
                transform: translateY(-2px);
            }

            .action-checkbox input:checked + .action-card {
                border-color: #047857;
                background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%);
            }

            .action-icon {
                font-size: 2.5rem;
                margin-bottom: 0.5rem;
            }

            .action-name {
                color: #047857;
                font-weight: 600;
                margin-bottom: 0.25rem;
            }

            .action-desc {
                color: #6b7280;
                font-size: 0.85rem;
            }

            .impact-metrics {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                gap: 1.5rem;
            }

            .metric-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                text-align: center;
                border-left: 4px solid #047857;
            }

            .metric-value {
                font-size: 2.5rem;
                font-weight: 700;
                color: #047857;
                margin-bottom: 0.5rem;
            }

            .metric-label {
                color: #6b7280;
                font-weight: 500;
            }

            .metric-equivalent {
                margin-top: 0.5rem;
                color: #047857;
                font-size: 0.9rem;
            }

            .scale-controls {
                display: flex;
                gap: 0.5rem;
                margin: 1rem 0;
                flex-wrap: wrap;
            }

            .scale-btn {
                padding: 0.75rem 1.5rem;
                background: white;
                border: 2px solid #047857;
                color: #047857;
                border-radius: 8px;
                cursor: pointer;
                font-weight: 500;
                transition: all 0.3s ease;
            }

            .scale-btn:hover {
                background: #f0fdf4;
            }

            .scale-btn.active {
                background: #047857;
                color: white;
            }

            #impact-canvas {
                display: block;
                margin: 1rem auto;
                background: white;
                border-radius: 8px;
                max-width: 100%;
                height: auto;
            }

            .celebration {
                background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
                padding: 1.5rem;
                border-radius: 8px;
                border-left: 4px solid #f59e0b;
                margin-top: 1rem;
                text-align: center;
            }

            .celebration strong {
                color: #d97706;
                font-size: 1.2rem;
            }
        </style>
    `;

    // Initialize
    calculateImpact();
})();

// Impact data per action (annual savings)
const actionImpacts = {
    walk: { fuel: 20, co2: 46, money: 2000, trees: 2 },
    cycle: { fuel: 50, co2: 115, money: 5000, trees: 5 },
    public: { fuel: 120, co2: 277, money: 8000, trees: 12 },
    carpool: { fuel: 200, co2: 462, money: 15000, trees: 20 },
    'no-idle': { fuel: 30, co2: 69, money: 3000, trees: 3 },
    trees: { fuel: 0, co2: -66, money: 0, trees: -3 }, // Negative = absorption
    plastic: { fuel: 15, co2: 35, money: 1000, trees: 1.5 },
    electricity: { fuel: 40, co2: 328, money: 4000, trees: 14 } // Coal power
};

let currentScale = 1;
let currentImpact = { fuel: 0, co2: 0, money: 0, trees: 0 };

window.calculateImpact = function() {
    const selectedActions = [];
    document.querySelectorAll('.action-checkbox input:checked').forEach(checkbox => {
        selectedActions.push(checkbox.value);
    });

    // Calculate total impact
    let totalFuel = 0;
    let totalCO2 = 0;
    let totalMoney = 0;
    let totalTrees = 0;

    selectedActions.forEach(action => {
        const impact = actionImpacts[action];
        totalFuel += impact.fuel;
        totalCO2 += impact.co2;
        totalMoney += impact.money;
        totalTrees += impact.trees;
    });

    currentImpact = {
        fuel: totalFuel,
        co2: totalCO2,
        money: totalMoney,
        trees: totalTrees
    };

    displayImpact();
    updateVisualization();
};

function displayImpact() {
    const container = document.getElementById('impact-results');

    if (currentImpact.fuel === 0 && currentImpact.co2 === 0) {
        container.innerHTML = `
            <div style="padding: 2rem; text-align: center; color: #6b7280;">
                <p>👆 Select actions above to see your conservation impact!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="impact-metrics">
            <div class="metric-card">
                <div class="metric-value">${Math.abs(Math.round(currentImpact.fuel))}</div>
                <div class="metric-label">Liters of Fuel Saved</div>
                <div class="metric-equivalent">≈ ${Math.round(currentImpact.fuel / 50)} vehicle tank fills</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">${Math.abs(Math.round(currentImpact.co2))}</div>
                <div class="metric-label">kg CO₂ Reduced</div>
                <div class="metric-equivalent">≈ ${Math.round(Math.abs(currentImpact.trees))} trees' worth!</div>
            </div>
            <div class="metric-card">
                <div class="metric-value">₹${Math.abs(Math.round(currentImpact.money)).toLocaleString()}</div>
                <div class="metric-label">Money Saved</div>
                <div class="metric-equivalent">That's real savings!</div>
            </div>
        </div>
        ${currentImpact.fuel > 0 ? `
            <div class="celebration">
                <strong>🎉 Amazing!</strong>
                <p style="margin-top: 0.5rem; color: #92400e;">Your actions would save enough fuel to drive approximately <strong>${Math.round((currentImpact.fuel * 15) / 1000)} km</strong> and prevent <strong>${Math.round(currentImpact.co2)} kg</strong> of CO₂ from entering our atmosphere every year!</p>
            </div>
        ` : ''}
    `;

    scaleImpact(currentScale);
}

window.scaleImpact = function(scale) {
    currentScale = scale;

    // Update button states
    document.querySelectorAll('.scale-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    const scaledFuel = currentImpact.fuel * scale;
    const scaledCO2 = currentImpact.co2 * scale;
    const scaledMoney = currentImpact.money * scale;
    const scaledTrees = Math.abs(currentImpact.trees) * scale;

    const container = document.getElementById('scaled-impact');

    if (scale === 1) {
        container.innerHTML = '';
        return;
    }

    let comparison = '';
    if (scaledFuel > 1000) {
        const truckLoads = Math.round(scaledFuel / 200);
        comparison = `That's about ${truckLoads.toLocaleString()} fuel truck loads!`;
    }

    if (scaledCO2 > 10000) {
        const cars = Math.round(scaledCO2 / 4620); // Average car per year
        comparison += ` Equal to taking ${cars.toLocaleString()} cars off the road for a year!`;
    }

    container.innerHTML = `
        <div style="margin-top: 1.5rem; background: white; padding: 2rem; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <div style="font-size: 3rem; font-weight: 700; color: #047857;">
                    ${scale.toLocaleString()} People
                </div>
                <div style="color: #6b7280; margin-top: 0.5rem;">
                    Taking the same actions as you
                </div>
            </div>

            <div class="impact-metrics">
                <div class="metric-card">
                    <div class="metric-value">${Math.round(scaledFuel).toLocaleString()}</div>
                    <div class="metric-label">Liters of Fuel Saved</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">${Math.round(scaledCO2).toLocaleString()}</div>
                    <div class="metric-label">kg CO₂ Reduced</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">₹${Math.round(scaledMoney).toLocaleString()}</div>
                    <div class="metric-label">Money Saved</div>
                </div>
                <div class="metric-card">
                    <div class="metric-value">${Math.round(scaledTrees).toLocaleString()}</div>
                    <div class="metric-label">Trees Equivalent</div>
                </div>
            </div>

            ${comparison ? `
                <div style="margin-top: 1.5rem; padding: 1rem; background: linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%); border-radius: 8px; text-align: center; border-left: 4px solid #16a34a;">
                    <strong style="color: #047857;">💡 ${comparison}</strong>
                </div>
            ` : ''}

            <div class="celebration" style="margin-top: 1.5rem;">
                <strong>🌟 This is the power of collective action!</strong>
                <p style="margin-top: 0.5rem; color: #92400e;">When ${scale.toLocaleString()} people make the same changes, the impact multiplies. Small actions by many people create massive positive change for our planet!</p>
            </div>
        </div>
    `;
};

function updateVisualization() {
    const canvas = document.getElementById('impact-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentImpact.fuel === 0) {
        ctx.font = '18px Inter, sans-serif';
        ctx.fillStyle = '#6b7280';
        ctx.textAlign = 'center';
        ctx.fillText('Select actions to see visualization', canvas.width / 2, canvas.height / 2);
        return;
    }

    const padding = 60;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;

    // Title
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.fillStyle = '#047857';
    ctx.textAlign = 'center';
    ctx.fillText('Your Conservation Impact Breakdown', canvas.width / 2, 30);

    // Create pie chart
    const total = Math.abs(currentImpact.fuel) + Math.abs(currentImpact.co2 / 10) + Math.abs(currentImpact.money / 100);
    let currentAngle = -Math.PI / 2;

    const centerX = canvas.width / 2 - 100;
    const centerY = padding + chartHeight / 2;
    const radius = Math.min(chartWidth, chartHeight) / 3;

    const slices = [
        { label: 'Fuel Saved', value: Math.abs(currentImpact.fuel), color: '#2563eb' },
        { label: 'CO₂ Reduced', value: Math.abs(currentImpact.co2 / 10), color: '#16a34a' },
        { label: 'Money Saved', value: Math.abs(currentImpact.money / 100), color: '#f59e0b' }
    ];

    slices.forEach((slice, index) => {
        const sliceAngle = (slice.value / total) * Math.PI * 2;

        ctx.fillStyle = slice.color;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        // Label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 40);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 40);

        ctx.fillStyle = slice.color;
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(slice.label, labelX, labelY);
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText(`${Math.round((slice.value / total) * 100)}%`, labelX, labelY + 16);

        currentAngle += sliceAngle;
    });

    // Legend with actual values
    const legendX = canvas.width / 2 + 120;
    let legendY = padding + 40;

    ctx.textAlign = 'left';
    slices.forEach(slice => {
        ctx.fillStyle = slice.color;
        ctx.fillRect(legendX, legendY - 12, 20, 20);

        ctx.fillStyle = '#374151';
        ctx.font = '14px Inter, sans-serif';
        ctx.fillText(slice.label, legendX + 30, legendY);

        let valueText = '';
        if (slice.label === 'Fuel Saved') {
            valueText = `${Math.round(currentImpact.fuel)} L`;
        } else if (slice.label === 'CO₂ Reduced') {
            valueText = `${Math.round(currentImpact.co2)} kg`;
        } else {
            valueText = `₹${Math.round(currentImpact.money)}`;
        }

        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = slice.color;
        ctx.fillText(valueText, legendX + 30, legendY + 18);

        legendY += 60;
    });
}
