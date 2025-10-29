/**
 * Fuel Consumption Calculator Demo
 * Calculate and compare fuel usage and costs for different vehicles
 */

(function() {
    const container = document.getElementById('fuel-calculator');
    if (!container) return;

    container.innerHTML = `
        <div class="calculator-interface">
            <div class="vehicle-selector">
                <h4>🚗 Select Vehicle Type</h4>
                <select id="vehicle-type" onchange="updateCalculator()">
                    <option value="motorcycle">🏍️ Motorcycle (40 km/L)</option>
                    <option value="car-petrol">🚗 Car - Petrol (15 km/L)</option>
                    <option value="car-diesel">🚙 Car - Diesel (20 km/L)</option>
                    <option value="car-cng">🚕 Car - CNG (25 km/kg)</option>
                    <option value="car-electric">⚡ Electric Car (5 km/kWh)</option>
                    <option value="bus">🚌 Bus (6 km/L)</option>
                    <option value="truck">🚚 Truck (4 km/L)</option>
                </select>
            </div>

            <div class="distance-input">
                <h4>📏 Enter Distance</h4>
                <label>
                    Distance to travel (km):
                    <input type="number" id="distance" value="100" min="1" max="1000" onchange="updateCalculator()" />
                </label>
            </div>

            <div class="fuel-prices">
                <h4>💰 Current Fuel Prices (per liter/kg/kWh)</h4>
                <div class="price-grid">
                    <label>
                        Petrol (₹):
                        <input type="number" id="petrol-price" value="100" min="1" onchange="updateCalculator()" />
                    </label>
                    <label>
                        Diesel (₹):
                        <input type="number" id="diesel-price" value="90" min="1" onchange="updateCalculator()" />
                    </label>
                    <label>
                        CNG (₹/kg):
                        <input type="number" id="cng-price" value="75" min="1" onchange="updateCalculator()" />
                    </label>
                    <label>
                        Electricity (₹/kWh):
                        <input type="number" id="electric-price" value="8" min="1" onchange="updateCalculator()" />
                    </label>
                </div>
            </div>

            <div class="results-section">
                <h4>📊 Results</h4>
                <div id="calculator-results"></div>
            </div>

            <div class="comparison-section">
                <h4>🔄 Compare All Vehicles</h4>
                <button onclick="showComparison()" class="compare-btn">Show Comparison</button>
                <div id="comparison-chart"></div>
            </div>
        </div>

        <style>
            .calculator-interface {
                background: white;
                padding: 1.5rem;
                border-radius: 12px;
            }

            .vehicle-selector, .distance-input, .fuel-prices, .results-section, .comparison-section {
                margin-bottom: 2rem;
                padding: 1.5rem;
                background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
                border-radius: 8px;
            }

            .vehicle-selector h4, .distance-input h4, .fuel-prices h4, .results-section h4, .comparison-section h4 {
                color: #047857;
                margin-bottom: 1rem;
            }

            #vehicle-type, #distance {
                width: 100%;
                padding: 0.75rem;
                border: 2px solid #047857;
                border-radius: 8px;
                font-size: 1rem;
                margin-top: 0.5rem;
            }

            .price-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
                gap: 1rem;
                margin-top: 1rem;
            }

            .price-grid label {
                display: flex;
                flex-direction: column;
                color: #047857;
                font-weight: 500;
            }

            .price-grid input {
                margin-top: 0.5rem;
                padding: 0.5rem;
                border: 2px solid #047857;
                border-radius: 6px;
            }

            .results-card {
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
                border-left: 4px solid #047857;
            }

            .result-row {
                display: flex;
                justify-content: space-between;
                padding: 0.75rem 0;
                border-bottom: 1px solid #e5e7eb;
            }

            .result-row:last-child {
                border-bottom: none;
            }

            .result-label {
                color: #6b7280;
                font-weight: 500;
            }

            .result-value {
                color: #047857;
                font-weight: 600;
                font-size: 1.1rem;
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

            .comparison-bar-chart {
                margin-top: 1.5rem;
                background: white;
                padding: 1.5rem;
                border-radius: 8px;
            }

            .bar-row {
                margin-bottom: 1rem;
            }

            .bar-label {
                color: #047857;
                font-weight: 500;
                margin-bottom: 0.25rem;
            }

            .bar-container {
                background: #e5e7eb;
                height: 30px;
                border-radius: 6px;
                overflow: hidden;
                position: relative;
            }

            .bar-fill {
                height: 100%;
                background: linear-gradient(90deg, #047857 0%, #10b981 100%);
                display: flex;
                align-items: center;
                justify-content: flex-end;
                padding-right: 0.5rem;
                color: white;
                font-weight: 600;
                font-size: 0.9rem;
                transition: width 1s ease;
            }

            .eco-badge {
                display: inline-block;
                background: #10b981;
                color: white;
                padding: 0.25rem 0.75rem;
                border-radius: 12px;
                font-size: 0.85rem;
                font-weight: 600;
                margin-left: 0.5rem;
            }
        </style>
    `;

    // Initialize
    updateCalculator();
})();

const vehicleData = {
    'motorcycle': { mileage: 40, fuel: 'petrol', icon: '🏍️', name: 'Motorcycle' },
    'car-petrol': { mileage: 15, fuel: 'petrol', icon: '🚗', name: 'Car (Petrol)' },
    'car-diesel': { mileage: 20, fuel: 'diesel', icon: '🚙', name: 'Car (Diesel)' },
    'car-cng': { mileage: 25, fuel: 'cng', icon: '🚕', name: 'Car (CNG)' },
    'car-electric': { mileage: 5, fuel: 'electric', icon: '⚡', name: 'Electric Car' },
    'bus': { mileage: 6, fuel: 'diesel', icon: '🚌', name: 'Bus' },
    'truck': { mileage: 4, fuel: 'diesel', icon: '🚚', name: 'Truck' }
};

window.updateCalculator = function() {
    const vehicleType = document.getElementById('vehicle-type').value;
    const distance = parseFloat(document.getElementById('distance').value) || 0;
    const vehicle = vehicleData[vehicleType];

    // Get fuel prices
    const prices = {
        petrol: parseFloat(document.getElementById('petrol-price').value) || 100,
        diesel: parseFloat(document.getElementById('diesel-price').value) || 90,
        cng: parseFloat(document.getElementById('cng-price').value) || 75,
        electric: parseFloat(document.getElementById('electric-price').value) || 8
    };

    // Calculate fuel consumption and cost
    const fuelNeeded = distance / vehicle.mileage;
    const fuelCost = fuelNeeded * prices[vehicle.fuel];

    // Calculate CO2 emissions (approximate)
    let co2Emissions = 0;
    if (vehicle.fuel === 'petrol') {
        co2Emissions = fuelNeeded * 2.31; // kg CO2 per liter of petrol
    } else if (vehicle.fuel === 'diesel') {
        co2Emissions = fuelNeeded * 2.68; // kg CO2 per liter of diesel
    } else if (vehicle.fuel === 'cng') {
        co2Emissions = fuelNeeded * 1.85; // kg CO2 per kg of CNG
    } else if (vehicle.fuel === 'electric') {
        co2Emissions = fuelNeeded * 0.82; // kg CO2 per kWh (assuming grid electricity)
    }

    // Display results
    const resultsContainer = document.getElementById('calculator-results');
    resultsContainer.innerHTML = `
        <div class="results-card">
            <div class="result-row">
                <span class="result-label">Vehicle:</span>
                <span class="result-value">${vehicle.icon} ${vehicle.name}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Distance:</span>
                <span class="result-value">${distance} km</span>
            </div>
            <div class="result-row">
                <span class="result-label">Fuel Efficiency:</span>
                <span class="result-value">${vehicle.mileage} km/${vehicle.fuel === 'electric' ? 'kWh' : vehicle.fuel === 'cng' ? 'kg' : 'L'}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Fuel Needed:</span>
                <span class="result-value">${fuelNeeded.toFixed(2)} ${vehicle.fuel === 'electric' ? 'kWh' : vehicle.fuel === 'cng' ? 'kg' : 'L'}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Total Cost:</span>
                <span class="result-value">₹${fuelCost.toFixed(2)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">CO₂ Emissions:</span>
                <span class="result-value">${co2Emissions.toFixed(2)} kg</span>
            </div>
        </div>
    `;
};

window.showComparison = function() {
    const distance = parseFloat(document.getElementById('distance').value) || 100;
    const prices = {
        petrol: parseFloat(document.getElementById('petrol-price').value) || 100,
        diesel: parseFloat(document.getElementById('diesel-price').value) || 90,
        cng: parseFloat(document.getElementById('cng-price').value) || 75,
        electric: parseFloat(document.getElementById('electric-price').value) || 8
    };

    const comparisonData = [];
    let maxCost = 0;

    // Calculate for all vehicles
    Object.entries(vehicleData).forEach(([key, vehicle]) => {
        const fuelNeeded = distance / vehicle.mileage;
        const cost = fuelNeeded * prices[vehicle.fuel];
        comparisonData.push({
            name: vehicle.name,
            icon: vehicle.icon,
            cost: cost,
            isEco: vehicle.fuel === 'electric' || vehicle.fuel === 'cng'
        });
        maxCost = Math.max(maxCost, cost);
    });

    // Sort by cost
    comparisonData.sort((a, b) => a.cost - b.cost);

    // Display comparison chart
    const chartContainer = document.getElementById('comparison-chart');
    let chartHTML = '<div class="comparison-bar-chart">';

    comparisonData.forEach(item => {
        const widthPercent = (item.cost / maxCost) * 100;
        chartHTML += `
            <div class="bar-row">
                <div class="bar-label">
                    ${item.icon} ${item.name}
                    ${item.isEco ? '<span class="eco-badge">ECO-FRIENDLY</span>' : ''}
                </div>
                <div class="bar-container">
                    <div class="bar-fill" style="width: ${widthPercent}%">
                        ₹${item.cost.toFixed(2)}
                    </div>
                </div>
            </div>
        `;
    });

    chartHTML += '</div>';
    chartContainer.innerHTML = chartHTML;

    // Add insight
    const cheapest = comparisonData[0];
    const mostExpensive = comparisonData[comparisonData.length - 1];
    const savings = mostExpensive.cost - cheapest.cost;

    chartHTML += `
        <div style="margin-top: 1.5rem; padding: 1rem; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 8px; border-left: 4px solid #f59e0b;">
            <strong>💡 Insight:</strong> For ${distance} km, choosing ${cheapest.icon} ${cheapest.name} over ${mostExpensive.icon} ${mostExpensive.name} saves you ₹${savings.toFixed(2)}! That's a ${((savings/mostExpensive.cost)*100).toFixed(1)}% saving!
        </div>
    `;

    chartContainer.innerHTML = chartHTML;
};
