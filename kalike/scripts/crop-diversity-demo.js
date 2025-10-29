window.initializeCropDiversityDemo = function() {
    const container = document.getElementById('demo-container');

    container.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; margin-top: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
            <h2 style="color: #92400e; text-align: center; margin-bottom: 10px;">🌾 Crop Diversity Simulator</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                See how crop diversity affects farming success over time
            </p>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                <div style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 20px; border-radius: 12px; border-left: 5px solid #16a34a;">
                    <h3 style="color: #92400e; margin-top: 0;">🌱 Damjibhai's Diverse Farm</h3>
                    <p style="font-size: 14px; color: #666; margin-bottom: 15px;">Growing many different crops</p>
                    <div id="diverse-crops" style="margin-bottom: 15px;"></div>
                    <button onclick="simulateDiverseFarm()" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #16a34a, #15803d); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        🌾 Harvest Year
                    </button>
                    <div id="diverse-results" style="margin-top: 15px; font-size: 14px;"></div>
                </div>

                <div style="background: linear-gradient(135deg, #fee2e2, #fecaca); padding: 20px; border-radius: 12px; border-left: 5px solid #ef4444;">
                    <h3 style="color: #92400e; margin-top: 0;">💰 Hasmukh's Cash Crop Farm</h3>
                    <p style="font-size: 14px; color: #666; margin-bottom: 15px;">Growing only one crop for market</p>
                    <div id="mono-crops" style="margin-bottom: 15px;"></div>
                    <button onclick="simulateMonoFarm()" style="width: 100%; padding: 12px; background: linear-gradient(135deg, #ef4444, #dc2626); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                        🌾 Harvest Year
                    </button>
                    <div id="mono-results" style="margin-top: 15px; font-size: 14px;"></div>
                </div>
            </div>

            <canvas id="diversity-canvas" width="800" height="300"
                style="width: 100%; max-width: 800px; height: auto; border: 2px solid #92400e; border-radius: 10px; display: block; margin: 20px auto;">
            </canvas>

            <div style="background: linear-gradient(135deg, #f3e8ff, #e9d5ff); padding: 20px; border-radius: 12px; margin-top: 25px; border-left: 5px solid #a855f7;">
                <h3 style="color: #7e22ce; margin-top: 0;">📊 Simulation Results</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e;">Years Simulated</div>
                        <div id="years-count" style="font-size: 24px; font-weight: bold; color: #16a34a;">0</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e;">Diverse Farm Total</div>
                        <div id="diverse-total" style="font-size: 24px; font-weight: bold; color: #16a34a;">₹0</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e;">Mono-crop Farm Total</div>
                        <div id="mono-total" style="font-size: 24px; font-weight: bold; color: #ef4444;">₹0</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e;">Winner</div>
                        <div id="winner-text" style="font-size: 20px; font-weight: bold; color: #a855f7;">-</div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 20px; border-radius: 12px; margin-top: 20px; border-left: 5px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">💡 What This Teaches Us</h4>
                <ul style="line-height: 1.8; color: #333;">
                    <li><strong>Risk Distribution:</strong> Diverse farming spreads risk. If one crop fails, others may succeed.</li>
                    <li><strong>Market Volatility:</strong> Cash crop prices can crash if everyone grows the same thing.</li>
                    <li><strong>Soil Health:</strong> Growing same crop repeatedly depletes specific nutrients from soil.</li>
                    <li><strong>Food Security:</strong> Diverse farming ensures family has food even if market prices fall.</li>
                    <li><strong>Sustainability:</strong> Crop rotation keeps soil healthy for future generations.</li>
                    <li><strong>Traditional Wisdom:</strong> Our ancestors grew diverse crops for good reasons!</li>
                </ul>
            </div>

            <button onclick="resetSimulation()" style="display: block; margin: 20px auto 0; padding: 12px 24px; background: #6b7280; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                🔄 Reset Simulation
            </button>
        </div>
    `;

    let diverseYears = [];
    let monoYears = [];
    let yearCount = 0;

    const crops = [
        { name: 'Bajra', color: '#fde68a', basePrice: 2000, variance: 0.3 },
        { name: 'Jowar', color: '#fed7aa', basePrice: 1800, variance: 0.3 },
        { name: 'Wheat', color: '#fef3c7', basePrice: 2500, variance: 0.4 },
        { name: 'Vegetables', color: '#bbf7d0', basePrice: 3000, variance: 0.5 },
        { name: 'Pulses', color: '#fca5a5', basePrice: 3500, variance: 0.4 }
    ];

    const cashCrop = { name: 'Cotton', color: '#f3f4f6', basePrice: 4000, variance: 0.7 };

    function updateCropDisplay() {
        const diverseDiv = document.getElementById('diverse-crops');
        const monoDiv = document.getElementById('mono-crops');

        diverseDiv.innerHTML = crops.map(crop =>
            `<div style="background: ${crop.color}; padding: 8px; border-radius: 6px; margin-bottom: 5px; font-size: 12px; font-weight: 600;">
                ${crop.name}
            </div>`
        ).join('');

        monoDiv.innerHTML = `<div style="background: ${cashCrop.color}; padding: 8px; border-radius: 6px; margin-bottom: 5px; font-weight: 600;">
            ${cashCrop.name} (Cash Crop)
        </div>`.repeat(5);
    }

    window.simulateDiverseFarm = function() {
        yearCount++;

        let totalRevenue = 0;
        let results = '<div style="line-height: 1.6;">';

        crops.forEach(crop => {
            const randomFactor = 1 + (Math.random() - 0.5) * crop.variance;
            const revenue = Math.round(crop.basePrice * randomFactor);
            totalRevenue += revenue;
            const status = randomFactor > 0.9 ? '✅' : randomFactor < 0.7 ? '⚠️' : '✔️';
            results += `<div>${status} ${crop.name}: ₹${revenue}</div>`;
        });

        results += `<div style="margin-top: 10px; font-weight: bold; color: #16a34a;">Total: ₹${totalRevenue}</div>`;
        results += `<div style="font-size: 11px; color: #666; margin-top: 5px;">Cost: ₹${Math.round(totalRevenue * 0.3)} | Profit: ₹${Math.round(totalRevenue * 0.7)}</div>`;
        results += '</div>';

        diverseYears.push(Math.round(totalRevenue * 0.7));
        document.getElementById('diverse-results').innerHTML = results;

        updateChart();
    };

    window.simulateMonoFarm = function() {
        if (diverseYears.length === 0) {
            alert('Please simulate Diverse Farm first!');
            return;
        }

        const randomFactor = 1 + (Math.random() - 0.5) * cashCrop.variance;
        const baseRevenue = cashCrop.basePrice * 5;

        // Market saturation effect
        const saturationPenalty = Math.max(0.5, 1 - (monoYears.length * 0.1));

        const revenue = Math.round(baseRevenue * randomFactor * saturationPenalty);
        const cost = Math.round(revenue * 0.5); // Higher costs for chemicals
        const profit = revenue - cost;

        let results = '<div style="line-height: 1.6;">';
        results += `<div>🌾 ${cashCrop.name}: ₹${revenue}</div>`;
        results += `<div style="font-size: 11px; color: #666; margin-top: 5px;">Market Price Factor: ${(randomFactor * saturationPenalty * 100).toFixed(0)}%</div>`;

        if (monoYears.length > 3) {
            results += `<div style="color: #ef4444; font-size: 11px; margin-top: 5px;">⚠️ Soil degradation reducing yields</div>`;
        }

        results += `<div style="margin-top: 10px; font-weight: bold; color: ${profit > 0 ? '#16a34a' : '#ef4444'};">
            Profit: ₹${profit}</div>`;
        results += `<div style="font-size: 11px; color: #666;">Cost: ₹${cost} (seeds, fertilizer, pesticides)</div>`;
        results += '</div>';

        monoYears.push(profit);
        document.getElementById('mono-results').innerHTML = results;

        updateChart();
    };

    function updateChart() {
        const canvas = document.getElementById('diversity-canvas');
        const ctx = canvas.getContext('2d');

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        ctx.strokeStyle = '#e5e7eb';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 10; i++) {
            ctx.beginPath();
            ctx.moveTo(60, i * 25);
            ctx.lineTo(canvas.width - 20, i * 25);
            ctx.stroke();
        }

        // Draw axes
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(60, 250);
        ctx.lineTo(canvas.width - 20, 250);
        ctx.moveTo(60, 10);
        ctx.lineTo(60, 250);
        ctx.stroke();

        // Labels
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('Profit (₹)', 5, 20);
        ctx.fillText('Years', canvas.width / 2 - 20, 285);

        const maxLength = Math.max(diverseYears.length, monoYears.length);
        if (maxLength === 0) return;

        const maxValue = Math.max(...diverseYears, ...monoYears.filter(v => v > 0));
        const barWidth = Math.min(50, (canvas.width - 100) / (maxLength * 2 + 1));

        // Draw bars
        diverseYears.forEach((value, index) => {
            const barHeight = (value / maxValue) * 200;
            const x = 70 + index * barWidth * 2.5;

            ctx.fillStyle = '#16a34a';
            ctx.fillRect(x, 250 - barHeight, barWidth, barHeight);

            ctx.fillStyle = '#1f2937';
            ctx.font = '10px Arial';
            ctx.fillText(index + 1, x + barWidth / 4, 265);
        });

        monoYears.forEach((value, index) => {
            const barHeight = Math.abs((value / maxValue) * 200);
            const x = 70 + index * barWidth * 2.5 + barWidth;
            const y = value >= 0 ? 250 - barHeight : 250;

            ctx.fillStyle = value >= 0 ? '#ef4444' : '#dc2626';
            ctx.fillRect(x, y, barWidth, barHeight);
        });

        // Legend
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(650, 20, 20, 15);
        ctx.fillStyle = '#1f2937';
        ctx.font = '12px Arial';
        ctx.fillText('Diverse Farm', 675, 32);

        ctx.fillStyle = '#ef4444';
        ctx.fillRect(650, 40, 20, 15);
        ctx.fillStyle = '#1f2937';
        ctx.fillText('Mono-crop Farm', 675, 52);

        // Update totals
        const diverseTotal = diverseYears.reduce((a, b) => a + b, 0);
        const monoTotal = monoYears.reduce((a, b) => a + b, 0);

        document.getElementById('years-count').textContent = maxLength;
        document.getElementById('diverse-total').textContent = '₹' + diverseTotal.toLocaleString();
        document.getElementById('mono-total').textContent = '₹' + monoTotal.toLocaleString();

        if (maxLength > 0) {
            if (diverseTotal > monoTotal) {
                document.getElementById('winner-text').innerHTML = '🌱 Diverse<br>Farm';
                document.getElementById('winner-text').style.color = '#16a34a';
            } else if (monoTotal > diverseTotal) {
                document.getElementById('winner-text').innerHTML = '💰 Mono-crop<br>Farm';
                document.getElementById('winner-text').style.color = '#ef4444';
            } else {
                document.getElementById('winner-text').textContent = 'Tie';
                document.getElementById('winner-text').style.color = '#a855f7';
            }
        }
    }

    window.resetSimulation = function() {
        diverseYears = [];
        monoYears = [];
        yearCount = 0;
        document.getElementById('diverse-results').innerHTML = '';
        document.getElementById('mono-results').innerHTML = '';
        updateChart();
    };

    updateCropDisplay();
    updateChart();
};
