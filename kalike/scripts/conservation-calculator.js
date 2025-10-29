/**
 * Water Conservation Calculator
 * Calculate water savings from daily conservation actions
 */

let dailySavings = 0;
let yearlySavings = 0;
let moneySaved = 0;
let conservationActions = {};

function initConservationCalculator() {
    const container = document.getElementById('calculator-container');

    // Check if already initialized
    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">🚰 Water Conservation Calculator</h2>
                <p>Calculate how much water and money you can save with simple actions!</p>
            </div>

            <div style="background: linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem; border-left: 4px solid #00acc1;">
                <h3 style="color: #006064; margin-top: 0;">💡 Why This Matters</h3>
                <p style="margin: 0;">Small daily actions add up to huge savings! Use this calculator to see exactly how much water and money you can save each year by making simple changes in your daily routine.</p>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                <!-- Left Column - Actions -->
                <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                    <h3 style="color: #667eea; margin-top: 0;">Select Your Conservation Actions</h3>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('fixLeak', this.checked, 15)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Fix Leaking Tap</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 15 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('shorterShower', this.checked, 20)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Reduce Shower Time (2 min)</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 20 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('turnOffTap', this.checked, 12)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Turn Off Tap While Brushing</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 12 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('fullWash', this.checked, 30)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Run Full Loads (Washing Machine)</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 30 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('reuseWater', this.checked, 10)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Reuse Water for Plants</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 10 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('dualFlush', this.checked, 8)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Use Dual-Flush Toilet</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 8 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('collectRain', this.checked, 50)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Collect Rainwater</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 50 liters per day (monsoon)</span>
                            </div>
                        </label>
                    </div>

                    <div class="conservation-action" style="margin-bottom: 1.5rem;">
                        <label style="display: flex; align-items: center; cursor: pointer;">
                            <input type="checkbox" onchange="toggleAction('dishwasher', this.checked, 25)" style="width: 20px; height: 20px; margin-right: 1rem;">
                            <div style="flex: 1;">
                                <strong style="color: #1e293b; display: block;">Use Efficient Dishwasher</strong>
                                <span style="color: #64748b; font-size: 0.9rem;">Saves 25 liters per day</span>
                            </div>
                        </label>
                    </div>

                    <button onclick="resetCalculator()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-top: 1rem;">
                        🔄 Reset All
                    </button>
                </div>

                <!-- Right Column - Results -->
                <div>
                    <div style="background: white; padding: 2rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1.5rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Your Savings</h3>

                        <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%); border-radius: 12px; margin-bottom: 1.5rem;">
                            <div style="font-size: 3rem; font-weight: bold; color: #1e40af;" id="daily-savings">0</div>
                            <div style="font-size: 1.2rem; color: #1e40af; font-weight: 600;">Liters per Day</div>
                        </div>

                        <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%); border-radius: 12px; margin-bottom: 1.5rem;">
                            <div style="font-size: 3rem; font-weight: bold; color: #065f46;" id="yearly-savings">0</div>
                            <div style="font-size: 1.2rem; color: #065f46; font-weight: 600;">Liters per Year</div>
                        </div>

                        <div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); border-radius: 12px;">
                            <div style="font-size: 3rem; font-weight: bold; color: #92400e;">₹<span id="money-saved">0</span></div>
                            <div style="font-size: 1.2rem; color: #92400e; font-weight: 600;">Money Saved per Year</div>
                            <div style="font-size: 0.8rem; color: #78350f; margin-top: 0.5rem;">(@ ₹0.05 per liter)</div>
                        </div>
                    </div>

                    <div style="background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #10b981;">
                        <h3 style="color: #166534; margin-top: 0;">🌍 Environmental Impact</h3>
                        <div id="impact-stats">
                            <p style="margin: 0.5rem 0; color: #166534;"><strong>Select actions above to see your impact!</strong></p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #f59e0b;">
                <h3 style="color: #92400e; margin-top: 0;">🎯 Conservation Goals</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                    <div style="padding: 1rem; background: rgba(255,255,255,0.5); border-radius: 8px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🥉 Bronze</div>
                        <div style="font-weight: 600; color: #92400e;">Save 20L/day</div>
                    </div>
                    <div style="padding: 1rem; background: rgba(255,255,255,0.5); border-radius: 8px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🥈 Silver</div>
                        <div style="font-weight: 600; color: #92400e;">Save 50L/day</div>
                    </div>
                    <div style="padding: 1rem; background: rgba(255,255,255,0.5); border-radius: 8px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">🥇 Gold</div>
                        <div style="font-weight: 600; color: #92400e;">Save 100L/day</div>
                    </div>
                    <div style="padding: 1rem; background: rgba(255,255,255,0.5); border-radius: 8px;">
                        <div style="font-size: 1.5rem; margin-bottom: 0.5rem;">💎 Diamond</div>
                        <div style="font-weight: 600; color: #92400e;">Save 150L/day</div>
                    </div>
                </div>
                <div id="achievement-badge" style="text-align: center; margin-top: 1rem; font-size: 1.2rem; font-weight: 600;"></div>
            </div>
        </div>
    `;

    // Initialize
    conservationActions = {};
    updateCalculations();

    // Scroll to demo
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function toggleAction(actionName, isChecked, litersPerDay) {
    if (isChecked) {
        conservationActions[actionName] = litersPerDay;
    } else {
        delete conservationActions[actionName];
    }

    updateCalculations();
}

function updateCalculations() {
    // Calculate daily savings
    dailySavings = Object.values(conservationActions).reduce((sum, val) => sum + val, 0);

    // Calculate yearly savings
    yearlySavings = dailySavings * 365;

    // Calculate money saved (assuming ₹0.05 per liter - typical water cost in India)
    moneySaved = yearlySavings * 0.05;

    // Update UI
    document.getElementById('daily-savings').textContent = Math.round(dailySavings);
    document.getElementById('yearly-savings').textContent = Math.round(yearlySavings).toLocaleString();
    document.getElementById('money-saved').textContent = Math.round(moneySaved).toLocaleString();

    // Update environmental impact
    updateEnvironmentalImpact();

    // Check achievements
    checkAchievements();
}

function updateEnvironmentalImpact() {
    const impactDiv = document.getElementById('impact-stats');

    if (dailySavings === 0) {
        impactDiv.innerHTML = '<p style="margin: 0.5rem 0; color: #166534;"><strong>Select actions above to see your impact!</strong></p>';
        return;
    }

    // Calculate impact metrics
    const bottlesSaved = Math.round(yearlySavings / 1); // 1 liter bottles
    const poolsEquivalent = (yearlySavings / 50000).toFixed(1); // Olympic pool = 50,000 liters
    const treesWatered = Math.round(yearlySavings / 20); // 20 liters per tree per day
    const peopleHelped = Math.round(dailySavings / 50); // 50 liters per person per day minimum

    impactDiv.innerHTML = `
        <div style="line-height: 2;">
            <p style="margin: 0.5rem 0; color: #166534;">
                <strong>🚰 Bottles Saved:</strong> ${bottlesSaved.toLocaleString()} bottles/year
            </p>
            <p style="margin: 0.5rem 0; color: #166534;">
                <strong>🏊 Pool Equivalent:</strong> ${poolsEquivalent} Olympic pools/year
            </p>
            <p style="margin: 0.5rem 0; color: #166534;">
                <strong>🌳 Trees You Can Water:</strong> ${treesWatered.toLocaleString()} trees/year
            </p>
            <p style="margin: 0.5rem 0; color: #166534;">
                <strong>👥 People You Can Help:</strong> ${peopleHelped} person${peopleHelped !== 1 ? 's' : ''}/day
            </p>
        </div>
    `;
}

function checkAchievements() {
    const badgeDiv = document.getElementById('achievement-badge');
    let badge = '';
    let color = '';

    if (dailySavings >= 150) {
        badge = '💎 Diamond Achievement Unlocked!';
        color = '#6366f1';
    } else if (dailySavings >= 100) {
        badge = '🥇 Gold Achievement Unlocked!';
        color = '#eab308';
    } else if (dailySavings >= 50) {
        badge = '🥈 Silver Achievement Unlocked!';
        color = '#94a3b8';
    } else if (dailySavings >= 20) {
        badge = '🥉 Bronze Achievement Unlocked!';
        color = '#cd7f32';
    } else if (dailySavings > 0) {
        badge = '🌱 Great start! Keep adding more actions!';
        color = '#10b981';
    }

    badgeDiv.textContent = badge;
    badgeDiv.style.color = color;
}

function resetCalculator() {
    // Uncheck all checkboxes
    const checkboxes = document.querySelectorAll('.conservation-action input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);

    // Reset data
    conservationActions = {};
    dailySavings = 0;
    yearlySavings = 0;
    moneySaved = 0;

    // Update UI
    updateCalculations();
}

console.log('🚰 Water Conservation Calculator loaded!');
