window.initializeSoilHealthDemo = function() {
    const container = document.getElementById('demo-container');

    container.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; margin-top: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
            <h2 style="color: #92400e; text-align: center; margin-bottom: 10px;">🌱 Soil Health & Earthworms</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Explore the difference between natural and chemical farming - Learn from Bhaskarbhai!
            </p>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                <div>
                    <h3 style="color: #92400e; text-align: center;">🪱 Bhaskarbhai's Natural Farm</h3>
                    <canvas id="natural-canvas" width="400" height="400"
                        style="width: 100%; border: 3px solid #16a34a; border-radius: 12px; cursor: pointer;"
                        onclick="addEarthworm()">
                    </canvas>
                    <div style="text-align: center; margin-top: 15px;">
                        <button onclick="addEarthworm()" style="padding: 12px 24px; background: linear-gradient(135deg, #16a34a, #15803d); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; margin: 5px;">
                            🪱 Add Earthworm
                        </button>
                        <button onclick="addCompost()" style="padding: 12px 24px; background: linear-gradient(135deg, #78350f, #92400e); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; margin: 5px;">
                            ♻️ Add Compost
                        </button>
                    </div>
                </div>

                <div>
                    <h3 style="color: #92400e; text-align: center;">⚗️ Hasmukh's Chemical Farm</h3>
                    <canvas id="chemical-canvas" width="400" height="400"
                        style="width: 100%; border: 3px solid #ef4444; border-radius: 12px;">
                    </canvas>
                    <div style="text-align: center; margin-top: 15px;">
                        <button onclick="addChemicalFertilizer()" style="padding: 12px 24px; background: linear-gradient(135deg, #ef4444, #dc2626); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; margin: 5px;">
                            ⚗️ Add Chemical Fertilizer
                        </button>
                        <button onclick="addPesticide()" style="padding: 12px 24px; background: linear-gradient(135deg, #f59e0b, #d97706); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; margin: 5px;">
                            💉 Spray Pesticide
                        </button>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #92400e;">
                <h3 style="color: #92400e; margin-top: 0;">📊 Soil Health Comparison</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <div>
                        <h4 style="color: #16a34a; margin-bottom: 10px;">🌱 Natural Farm</h4>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Soil Fertility:</div>
                            <div style="background: #e5e7eb; height: 25px; border-radius: 12px; overflow: hidden;">
                                <div id="natural-fertility" style="background: linear-gradient(90deg, #16a34a, #15803d); height: 100%; width: 50%; transition: width 0.5s;"></div>
                            </div>
                            <div id="natural-fertility-text" style="font-size: 12px; color: #666; margin-top: 3px;">50%</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Earthworm Count:</div>
                            <div id="earthworm-count" style="font-size: 24px; font-weight: bold; color: #16a34a;">0</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Organic Matter:</div>
                            <div id="organic-matter" style="font-size: 20px; font-weight: bold; color: #78350f;">0 kg</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Cost Spent:</div>
                            <div id="natural-cost" style="font-size: 20px; font-weight: bold; color: #16a34a;">₹0</div>
                        </div>
                    </div>
                    <div>
                        <h4 style="color: #ef4444; margin-bottom: 10px;">⚗️ Chemical Farm</h4>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Soil Fertility:</div>
                            <div style="background: #e5e7eb; height: 25px; border-radius: 12px; overflow: hidden;">
                                <div id="chemical-fertility" style="background: linear-gradient(90deg, #ef4444, #dc2626); height: 100%; width: 50%; transition: width 0.5s;"></div>
                            </div>
                            <div id="chemical-fertility-text" style="font-size: 12px; color: #666; margin-top: 3px;">50%</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Chemical Load:</div>
                            <div id="chemical-load" style="font-size: 24px; font-weight: bold; color: #ef4444;">0 kg</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Soil Degradation:</div>
                            <div id="degradation" style="font-size: 20px; font-weight: bold; color: #f59e0b;">0%</div>
                        </div>
                        <div style="margin-bottom: 10px;">
                            <div style="font-weight: 600; margin-bottom: 5px;">Cost Spent:</div>
                            <div id="chemical-cost" style="font-size: 20px; font-weight: bold; color: #ef4444;">₹0</div>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">🪱 How Earthworms Help Soil</h4>
                <ul style="line-height: 1.8; color: #333;">
                    <li><strong>Tunnel Diggers:</strong> Earthworms dig tunnels underground, allowing air and water to reach plant roots easily.</li>
                    <li><strong>Organic Decomposers:</strong> They eat dead leaves and plants, breaking them down into nutrients.</li>
                    <li><strong>Fertilizer Producers:</strong> Earthworm droppings (castings) are rich in nutrients - even better than compost!</li>
                    <li><strong>Soil Mixers:</strong> As they move, they mix different layers of soil, distributing nutrients evenly.</li>
                    <li><strong>Soil Friends:</strong> One earthworm can process about 30 tons of soil in its lifetime!</li>
                    <li><strong>Free Workers:</strong> Unlike chemical fertilizers, earthworms work for free and reproduce naturally!</li>
                </ul>
            </div>

            <div style="background: linear-gradient(135deg, #f3e8ff, #e9d5ff); padding: 20px; border-radius: 12px; margin-bottom: 20px; border-left: 5px solid #a855f7;">
                <h4 style="color: #7e22ce; margin-top: 0;">⚗️ Problems with Chemical Farming</h4>
                <ul style="line-height: 1.8; color: #333;">
                    <li><strong>Soil Dependency:</strong> Chemicals give quick boost but soil becomes dependent, needing more each year.</li>
                    <li><strong>Earthworm Death:</strong> Chemicals and pesticides kill earthworms and other helpful organisms.</li>
                    <li><strong>Nutrient Depletion:</strong> Over time, soil loses its natural fertility and structure.</li>
                    <li><strong>Expensive:</strong> Farmers must buy costly chemicals every season - loans needed!</li>
                    <li><strong>Health Hazards:</strong> Chemical residues can harm farmers' health and consumers.</li>
                    <li><strong>Unsustainable:</strong> This cannot continue for generations - soil becomes dead.</li>
                </ul>
            </div>

            <div style="text-align: center;">
                <button onclick="resetSoilDemo()" style="padding: 12px 24px; background: #6b7280; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    🔄 Reset Demo
                </button>
            </div>
        </div>
    `;

    let naturalFertility = 50;
    let chemicalFertility = 50;
    let earthwormCount = 0;
    let organicMatter = 0;
    let chemicalLoad = 0;
    let degradation = 0;
    let naturalCost = 0;
    let chemicalCost = 0;

    let earthworms = [];
    let compostPiles = [];
    let chemicals = [];
    let animationId = null;

    function drawNaturalFarm() {
        const canvas = document.getElementById('natural-canvas');
        const ctx = canvas.getContext('2d');

        // Soil
        const soilGradient = ctx.createLinearGradient(0, 200, 0, 400);
        const soilColor = Math.floor(50 + (naturalFertility / 100) * 70);
        soilGradient.addColorStop(0, `rgb(${soilColor}, ${soilColor - 20}, 0)`);
        soilGradient.addColorStop(1, `rgb(${soilColor + 20}, ${soilColor}, 0)`);
        ctx.fillStyle = soilGradient;
        ctx.fillRect(0, 200, 400, 200);

        // Surface
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(0, 180, 400, 20);

        // Compost piles
        compostPiles.forEach(pile => {
            ctx.fillStyle = '#78350f';
            ctx.beginPath();
            ctx.arc(pile.x, pile.y, 15, 0, Math.PI * 2);
            ctx.fill();
        });

        // Earthworms
        earthworms.forEach(worm => {
            // Move worm
            worm.x += worm.dx;
            worm.y += worm.dy;

            if (worm.x < 10 || worm.x > 390) worm.dx *= -1;
            if (worm.y < 210 || worm.y > 390) worm.dy *= -1;

            // Draw worm
            ctx.strokeStyle = '#dc2626';
            ctx.lineWidth = 4;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(worm.x, worm.y);
            for (let i = 1; i <= 5; i++) {
                const offsetX = Math.sin(Date.now() * 0.005 + i) * 3;
                const offsetY = Math.cos(Date.now() * 0.005 + i) * 3;
                ctx.lineTo(worm.x + i * 6 + offsetX, worm.y + offsetY);
            }
            ctx.stroke();

            // Draw tunnels (air pockets)
            ctx.fillStyle = 'rgba(200, 200, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(worm.x, worm.y, 8, 0, Math.PI * 2);
            ctx.fill();
        });

        // Plants growing
        const plantCount = Math.floor(naturalFertility / 20);
        for (let i = 0; i < plantCount; i++) {
            const x = 50 + i * 70;
            ctx.fillStyle = '#16a34a';
            ctx.fillRect(x, 150 - (i % 3) * 10, 6, 30 + (i % 3) * 10);

            // Leaves
            ctx.beginPath();
            ctx.arc(x + 3, 145 - (i % 3) * 10, 12, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawChemicalFarm() {
        const canvas = document.getElementById('chemical-canvas');
        const ctx = canvas.getContext('2d');

        // Degraded soil
        const soilGradient = ctx.createLinearGradient(0, 200, 0, 400);
        const degradationFactor = degradation / 100;
        const r = Math.floor(120 + degradationFactor * 80);
        const g = Math.floor(90 - degradationFactor * 30);
        soilGradient.addColorStop(0, `rgb(${r}, ${g}, 0)`);
        soilGradient.addColorStop(1, `rgb(${r - 20}, ${g - 10}, 0)`);
        ctx.fillStyle = soilGradient;
        ctx.fillRect(0, 200, 400, 200);

        // Surface
        ctx.fillStyle = chemicalFertility > 30 ? '#d97706' : '#a16207';
        ctx.fillRect(0, 180, 400, 20);

        // Chemical residue
        chemicals.forEach(chem => {
            chem.y += 0.5;
            chem.alpha -= 0.01;

            if (chem.alpha > 0) {
                ctx.fillStyle = `rgba(${chem.color}, ${chem.alpha})`;
                ctx.beginPath();
                ctx.arc(chem.x, chem.y, 8, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        chemicals = chemicals.filter(c => c.alpha > 0 && c.y < 400);

        // Dead zones
        if (degradation > 30) {
            ctx.fillStyle = 'rgba(100, 100, 100, 0.3)';
            for (let i = 0; i < Math.floor(degradation / 10); i++) {
                const x = Math.random() * 400;
                const y = 200 + Math.random() * 200;
                ctx.fillRect(x, y, 40, 40);
            }
        }

        // Weak plants
        const plantCount = Math.floor(chemicalFertility / 25);
        for (let i = 0; i < plantCount; i++) {
            const x = 50 + i * 80;
            const health = chemicalFertility / 100;
            ctx.fillStyle = `rgba(22, 163, 74, ${health})`;
            ctx.fillRect(x, 160, 5, 20);

            ctx.beginPath();
            ctx.arc(x + 2.5, 155, 8, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function animate() {
        drawNaturalFarm();
        drawChemicalFarm();
        animationId = requestAnimationFrame(animate);
    }

    window.addEarthworm = function() {
        earthwormCount++;
        earthworms.push({
            x: Math.random() * 360 + 20,
            y: Math.random() * 150 + 220,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5
        });

        naturalFertility = Math.min(100, naturalFertility + 3);
        updateStats();
    };

    window.addCompost = function() {
        compostPiles.push({
            x: Math.random() * 360 + 20,
            y: 190
        });

        organicMatter += 10;
        naturalFertility = Math.min(100, naturalFertility + 5);
        naturalCost += 50; // Minimal cost
        updateStats();

        setTimeout(() => {
            compostPiles.shift();
        }, 3000);
    };

    window.addChemicalFertilizer = function() {
        for (let i = 0; i < 20; i++) {
            chemicals.push({
                x: Math.random() * 400,
                y: 180,
                color: '239, 68, 68',
                alpha: 1
            });
        }

        chemicalLoad += 5;
        chemicalFertility = Math.min(100, chemicalFertility + 15); // Quick boost
        chemicalCost += 500; // Expensive
        degradation = Math.min(100, degradation + 3);

        // Reduce fertility over time
        setTimeout(() => {
            chemicalFertility = Math.max(0, chemicalFertility - 8);
            updateStats();
        }, 2000);

        updateStats();
    };

    window.addPesticide = function() {
        for (let i = 0; i < 30; i++) {
            chemicals.push({
                x: Math.random() * 400,
                y: 180,
                color: '245, 158, 11',
                alpha: 1
            });
        }

        chemicalLoad += 3;
        chemicalCost += 800; // Very expensive
        degradation = Math.min(100, degradation + 5);
        chemicalFertility = Math.max(0, chemicalFertility - 5); // Harms soil

        updateStats();
    };

    function updateStats() {
        document.getElementById('natural-fertility').style.width = naturalFertility + '%';
        document.getElementById('natural-fertility-text').textContent = naturalFertility + '%';

        document.getElementById('chemical-fertility').style.width = chemicalFertility + '%';
        document.getElementById('chemical-fertility-text').textContent = chemicalFertility + '%';

        document.getElementById('earthworm-count').textContent = earthwormCount;
        document.getElementById('organic-matter').textContent = organicMatter + ' kg';
        document.getElementById('chemical-load').textContent = chemicalLoad + ' kg';
        document.getElementById('degradation').textContent = degradation + '%';
        document.getElementById('natural-cost').textContent = '₹' + naturalCost;
        document.getElementById('chemical-cost').textContent = '₹' + chemicalCost;
    }

    window.resetSoilDemo = function() {
        naturalFertility = 50;
        chemicalFertility = 50;
        earthwormCount = 0;
        organicMatter = 0;
        chemicalLoad = 0;
        degradation = 0;
        naturalCost = 0;
        chemicalCost = 0;
        earthworms = [];
        compostPiles = [];
        chemicals = [];
        updateStats();
    };

    updateStats();
    animate();
};
