window.initializeFarmingTimelineDemo = function() {
    const container = document.getElementById('demo-container');

    container.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; margin-top: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
            <h2 style="color: #92400e; text-align: center; margin-bottom: 10px;">⏰ Farming Changes Timeline</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Explore how farming evolved from 1940 to 2020
            </p>

            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600; color: #92400e;">
                    Select Time Period:
                </label>
                <input type="range" id="timeline-slider" min="0" max="3" value="0"
                    style="width: 100%; height: 8px; border-radius: 5px; background: #e5e7eb; outline: none;">
                <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 14px; color: #666;">
                    <span>1940s</span>
                    <span>1960s-70s</span>
                    <span>1990s</span>
                    <span>2020s</span>
                </div>
            </div>

            <canvas id="timeline-canvas" width="800" height="400"
                style="width: 100%; max-width: 800px; height: auto; border: 2px solid #92400e; border-radius: 10px; display: block; margin: 0 auto;">
            </canvas>

            <div id="period-info" style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 25px; border-radius: 12px; margin-top: 25px; border-left: 5px solid #92400e;">
                <h3 id="period-title" style="color: #92400e; margin-top: 0;"></h3>
                <div id="period-details" style="line-height: 1.8;"></div>
            </div>

            <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 20px; border-radius: 12px; margin-top: 20px; border-left: 5px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">📊 Key Changes Over Time</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-top: 15px;">
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e; margin-bottom: 5px;">Crop Diversity</div>
                        <div id="diversity-bar" style="background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div id="diversity-fill" style="background: linear-gradient(90deg, #22c55e, #16a34a); height: 100%; width: 0%; transition: width 0.5s;"></div>
                        </div>
                        <div id="diversity-text" style="font-size: 12px; color: #666; margin-top: 5px;">High</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e; margin-bottom: 5px;">Farming Cost</div>
                        <div id="cost-bar" style="background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div id="cost-fill" style="background: linear-gradient(90deg, #ef4444, #dc2626); height: 100%; width: 0%; transition: width 0.5s;"></div>
                        </div>
                        <div id="cost-text" style="font-size: 12px; color: #666; margin-top: 5px;">Low</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e; margin-bottom: 5px;">Soil Health</div>
                        <div id="soil-bar" style="background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div id="soil-fill" style="background: linear-gradient(90deg, #92400e, #78350f); height: 100%; width: 0%; transition: width 0.5s;"></div>
                        </div>
                        <div id="soil-text" style="font-size: 12px; color: #666; margin-top: 5px;">Healthy</div>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                        <div style="font-weight: 600; color: #92400e; margin-bottom: 5px;">Farmer Debt</div>
                        <div id="debt-bar" style="background: #e5e7eb; height: 20px; border-radius: 10px; overflow: hidden;">
                            <div id="debt-fill" style="background: linear-gradient(90deg, #f59e0b, #d97706); height: 100%; width: 0%; transition: width 0.5s;"></div>
                        </div>
                        <div id="debt-text" style="font-size: 12px; color: #666; margin-top: 5px;">None</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const periods = [
        {
            year: "1940s",
            title: "Traditional Farming Era (Damjibhai's Time)",
            details: `
                <p><strong>Seeds:</strong> Farmers saved their own seeds from good crops. Seeds stored in gourds or wooden boxes with neem leaves.</p>
                <p><strong>Crops:</strong> Many varieties - bajra, jowar, wheat, vegetables, pulses. Different crops in different seasons.</p>
                <p><strong>Irrigation:</strong> Rain-fed farming. Natural water sources like wells.</p>
                <p><strong>Ploughing:</strong> Bullocks used for ploughing. Slow but sustainable.</p>
                <p><strong>Fertilizer:</strong> Cow dung and compost. Natural and free.</p>
                <p><strong>Pest Control:</strong> Neem and other natural methods.</p>
                <p><strong>Community:</strong> Large joint families. Everyone helped each other. Harvest celebrations together.</p>
                <p><strong>Food:</strong> Fresh, diverse, tasty. Undhiya, bajra rotis, home-made butter and curd.</p>
                <p><strong>Economics:</strong> Self-sufficient. Kept enough, sold rest. No loans needed.</p>
            `,
            diversity: 90,
            cost: 20,
            soil: 90,
            debt: 10,
            scene: 'traditional'
        },
        {
            year: "1960s-70s",
            title: "Green Revolution & Early Changes",
            details: `
                <p><strong>Infrastructure:</strong> Canals built bringing water from dams. Electricity arrived in villages.</p>
                <p><strong>Crops:</strong> Started focusing on wheat and cotton as they got better market prices. Traditional crops slowly being forgotten.</p>
                <p><strong>Seeds:</strong> New high-yielding varieties introduced. Farmers started buying seeds from market.</p>
                <p><strong>Mechanization:</strong> Some farmers bought tractors. Faster work but expensive.</p>
                <p><strong>Changes:</strong> Hasmukh rebuilt house, bought motorcycle, electric motor for water pump.</p>
                <p><strong>Community:</strong> Joint families breaking up. Individual farming increasing.</p>
                <p><strong>Food:</strong> Less variety. People remember old tastes.</p>
                <p><strong>Economics:</strong> Money being made but expenses also increasing.</p>
            `,
            diversity: 60,
            cost: 50,
            soil: 70,
            debt: 30,
            scene: 'transition'
        },
        {
            year: "1990s",
            title: "Chemical Farming & Rising Problems",
            details: `
                <p><strong>Seeds:</strong> Only market seeds used. Traditional varieties lost.</p>
                <p><strong>Crops:</strong> Mostly only 1-2 cash crops. No crop diversity.</p>
                <p><strong>Fertilizer:</strong> No cattle, so no cow dung. Expensive chemical fertilizers needed.</p>
                <p><strong>Pesticides:</strong> New seeds weak, attacked by insects. Expensive pesticides sprayed.</p>
                <p><strong>Water:</strong> Canal water not enough. Pumps pulling groundwater from deep underground.</p>
                <p><strong>Costs:</strong> Seeds, fertilizer, pesticides, diesel - all expensive. Bank loans needed.</p>
                <p><strong>Soil:</strong> Growing same crop repeatedly and using chemicals damaged soil. Poor yields.</p>
                <p><strong>Prices:</strong> Everyone growing cotton, so prices fell. Little profit.</p>
                <p><strong>Stress:</strong> Hasmukh tense and angry. Difficult to earn living from farming.</p>
            `,
            diversity: 30,
            cost: 80,
            soil: 40,
            debt: 70,
            scene: 'modern'
        },
        {
            year: "2020s",
            title: "Current Crisis & Alternative Paths",
            details: `
                <p><strong>Crisis:</strong> Many farmers in severe debt. Between 1997-2005, 1,50,000 farmers died by suicide.</p>
                <p><strong>Next Generation:</strong> Educated youth like Paresh leaving farming for other jobs.</p>
                <p><strong>Lost Heritage:</strong> Traditional seeds, crops, and knowledge being lost. Wooden seed box used for truck tools.</p>
                <p><strong>Soil Degradation:</strong> Much agricultural land has poor soil quality from chemical overuse.</p>
                <p><strong>Alternative Movement:</strong> Some farmers like Bhaskarbhai practicing natural/organic farming.</p>
                <p><strong>Earthworm Farming:</strong> Using earthworms and compost instead of chemical fertilizers.</p>
                <p><strong>Sustainable Methods:</strong> Bringing back crop diversity, traditional seeds, natural pest control.</p>
                <p><strong>Hope:</strong> Growing awareness about need for sustainable farming. Farmers markets for organic produce.</p>
                <p><strong>Questions:</strong> What is real progress? How can we help farmers?</p>
            `,
            diversity: 25,
            cost: 90,
            soil: 35,
            debt: 85,
            scene: 'crisis'
        }
    ];

    const canvas = document.getElementById('timeline-canvas');
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('timeline-slider');

    function drawScene(periodIndex) {
        const period = periods[periodIndex];

        // Clear canvas
        ctx.fillStyle = '#f0f9ff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw sky
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height * 0.6);
        gradient.addColorStop(0, '#bfdbfe');
        gradient.addColorStop(1, '#dbeafe');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height * 0.6);

        // Draw ground
        ctx.fillStyle = period.soil > 70 ? '#78350f' : period.soil > 50 ? '#92400e' : '#a16207';
        ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

        if (period.scene === 'traditional') {
            drawTraditionalScene(ctx, canvas);
        } else if (period.scene === 'transition') {
            drawTransitionScene(ctx, canvas);
        } else if (period.scene === 'modern') {
            drawModernScene(ctx, canvas);
        } else {
            drawCrisisScene(ctx, canvas);
        }

        // Update info
        document.getElementById('period-title').textContent = period.title;
        document.getElementById('period-details').innerHTML = period.details;

        // Update metrics
        document.getElementById('diversity-fill').style.width = period.diversity + '%';
        document.getElementById('diversity-text').textContent = period.diversity > 70 ? 'High' : period.diversity > 40 ? 'Medium' : 'Low';

        document.getElementById('cost-fill').style.width = period.cost + '%';
        document.getElementById('cost-text').textContent = period.cost > 70 ? 'Very High' : period.cost > 40 ? 'Medium' : 'Low';

        document.getElementById('soil-fill').style.width = period.soil + '%';
        document.getElementById('soil-text').textContent = period.soil > 70 ? 'Healthy' : period.soil > 40 ? 'Degrading' : 'Poor';

        document.getElementById('debt-fill').style.width = period.debt + '%';
        document.getElementById('debt-text').textContent = period.debt > 70 ? 'High Debt' : period.debt > 40 ? 'Some Debt' : 'None';
    }

    function drawTraditionalScene(ctx, canvas) {
        // Draw fields with multiple crops
        const crops = ['#fde68a', '#bbf7d0', '#fed7aa', '#fca5a5'];
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = crops[i];
            ctx.fillRect(i * 200, canvas.height * 0.6 - 60, 200, 60);

            // Draw crop plants
            for (let j = 0; j < 5; j++) {
                ctx.fillStyle = '#16a34a';
                ctx.fillRect(i * 200 + j * 40 + 10, canvas.height * 0.6 - 40, 8, 30);
                ctx.beginPath();
                ctx.arc(i * 200 + j * 40 + 14, canvas.height * 0.6 - 45, 8, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Draw bullock
        drawBullock(ctx, 250, canvas.height * 0.6 - 10);

        // Draw farmer
        drawFarmer(ctx, 200, canvas.height * 0.6 - 10, '#d97706');

        // Draw wooden box
        ctx.fillStyle = '#78350f';
        ctx.fillRect(600, canvas.height * 0.6 - 50, 60, 40);
        ctx.fillStyle = '#fde68a';
        ctx.fillText('Seed Box', 605, canvas.height * 0.6 - 20);

        // Draw sun
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(700, 80, 40, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawTransitionScene(ctx, canvas) {
        // Draw fields - less variety
        const crops = ['#fde68a', '#fde68a', '#fed7aa'];
        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = crops[i];
            ctx.fillRect(i * 266, canvas.height * 0.6 - 60, 266, 60);
        }

        // Draw tractor
        drawTractor(ctx, 150, canvas.height * 0.6 - 30);

        // Draw electric pole
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(500, canvas.height * 0.6);
        ctx.lineTo(500, canvas.height * 0.6 - 150);
        ctx.stroke();

        // Wires
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(400, canvas.height * 0.6 - 130);
        ctx.lineTo(600, canvas.height * 0.6 - 130);
        ctx.stroke();

        // House
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(600, canvas.height * 0.6 - 100, 120, 80);
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.moveTo(590, canvas.height * 0.6 - 100);
        ctx.lineTo(660, canvas.height * 0.6 - 140);
        ctx.lineTo(730, canvas.height * 0.6 - 100);
        ctx.fill();
    }

    function drawModernScene(ctx, canvas) {
        // Draw monoculture field
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(0, canvas.height * 0.6 - 60, canvas.width, 60);

        // Draw chemical sprayer
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(200, canvas.height * 0.6 - 80, 100, 40);
        ctx.fillRect(240, canvas.height * 0.6 - 100, 20, 20);

        // Spray
        ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.arc(180 + i * 30, canvas.height * 0.6 - 50, 15, 0, Math.PI * 2);
            ctx.fill();
        }

        // Draw sad farmer
        ctx.fillStyle = '#6b7280';
        ctx.fillRect(500, canvas.height * 0.6 - 80, 30, 60);
        ctx.beginPath();
        ctx.arc(515, canvas.height * 0.6 - 85, 20, 0, Math.PI * 2);
        ctx.fill();

        // Money symbol (debt)
        ctx.font = 'bold 40px Arial';
        ctx.fillStyle = '#dc2626';
        ctx.fillText('₹', 600, canvas.height * 0.6 - 40);
        ctx.font = '20px Arial';
        ctx.fillText('LOAN', 620, canvas.height * 0.6 - 35);
    }

    function drawCrisisScene(ctx, canvas) {
        // Degraded soil
        ctx.fillStyle = '#a16207';
        ctx.fillRect(0, canvas.height * 0.6, canvas.width, canvas.height * 0.4);

        // Dead plants
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 4;
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(100 + i * 80, canvas.height * 0.6 - 10);
            ctx.lineTo(110 + i * 80, canvas.height * 0.6 - 40);
            ctx.stroke();
        }

        // Alternative farming section (Bhaskarbhai)
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(500, canvas.height * 0.6 - 100, 250, 80);

        ctx.font = 'bold 16px Arial';
        ctx.fillStyle = 'white';
        ctx.fillText('Natural Farming', 520, canvas.height * 0.6 - 70);
        ctx.font = '12px Arial';
        ctx.fillText('Bhaskarbhai\'s Method', 520, canvas.height * 0.6 - 50);

        // Earthworms
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(550 + i * 50, canvas.height * 0.6 - 30);
            ctx.quadraticCurveTo(560 + i * 50, canvas.height * 0.6 - 35, 570 + i * 50, canvas.height * 0.6 - 30);
            ctx.stroke();
        }
    }

    function drawBullock(ctx, x, y) {
        ctx.fillStyle = '#78350f';
        ctx.fillRect(x, y - 40, 80, 40);
        ctx.beginPath();
        ctx.arc(x + 20, y - 45, 15, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.fillRect(x + 10, y, 8, 20);
        ctx.fillRect(x + 60, y, 8, 20);
    }

    function drawFarmer(ctx, x, y, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y - 50, 25, 40);
        ctx.beginPath();
        ctx.arc(x + 12, y - 55, 12, 0, Math.PI * 2);
        ctx.fill();

        // Arms
        ctx.fillRect(x - 5, y - 45, 15, 5);
        ctx.fillRect(x + 15, y - 45, 15, 5);
    }

    function drawTractor(ctx, x, y) {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(x, y, 100, 40);
        ctx.fillRect(x + 70, y - 30, 30, 30);

        // Wheels
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.arc(x + 20, y + 40, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 80, y + 40, 20, 0, Math.PI * 2);
        ctx.fill();
    }

    slider.addEventListener('input', function() {
        drawScene(parseInt(this.value));
    });

    // Initial draw
    drawScene(0);
};
