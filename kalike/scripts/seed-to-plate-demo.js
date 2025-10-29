window.initializeSeedToPlateDemo = function() {
    const container = document.getElementById('demo-container');

    container.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; margin-top: 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);">
            <h2 style="color: #92400e; text-align: center; margin-bottom: 10px;">🍽️ Seed to Plate Journey</h2>
            <p style="text-align: center; color: #666; margin-bottom: 30px;">
                Follow the bajra seed's journey from field to your plate - Each step uses different technology!
            </p>

            <div style="margin-bottom: 25px;">
                <label style="display: block; margin-bottom: 10px; font-weight: 600; color: #92400e;">
                    Journey Step: <span id="step-name" style="color: #16a34a;">Harvesting</span>
                </label>
                <input type="range" id="journey-slider" min="0" max="8" value="0"
                    style="width: 100%; height: 8px; border-radius: 5px; background: #e5e7eb; outline: none;">
                <div style="display: flex; justify-content: space-between; margin-top: 10px; font-size: 11px; color: #666;">
                    <span>Harvest</span>
                    <span>Thresh</span>
                    <span>Winnow</span>
                    <span>Grind</span>
                    <span>Sieve</span>
                    <span>Knead</span>
                    <span>Roll</span>
                    <span>Cook</span>
                    <span>Serve</span>
                </div>
            </div>

            <canvas id="journey-canvas" width="800" height="400"
                style="width: 100%; max-width: 800px; height: auto; border: 2px solid #92400e; border-radius: 10px; display: block; margin: 0 auto;">
            </canvas>

            <div id="step-info" style="background: linear-gradient(135deg, #fef3c7, #fde68a); padding: 25px; border-radius: 12px; margin-top: 25px; border-left: 5px solid #92400e;">
                <h3 id="step-title" style="color: #92400e; margin-top: 0;"></h3>
                <p id="step-description" style="line-height: 1.8; margin-bottom: 15px;"></p>
                <div style="background: white; padding: 15px; border-radius: 8px; margin-top: 15px;">
                    <h4 style="color: #1e40af; margin-top: 0;">🔧 Technology Used:</h4>
                    <div id="traditional-tech" style="margin-bottom: 15px;">
                        <div style="font-weight: 600; color: #16a34a; margin-bottom: 5px;">Traditional Method:</div>
                        <div id="trad-tech-text"></div>
                    </div>
                    <div id="modern-tech">
                        <div style="font-weight: 600; color: #ef4444; margin-bottom: 5px;">Modern Method:</div>
                        <div id="mod-tech-text"></div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #dbeafe, #bfdbfe); padding: 20px; border-radius: 12px; margin-top: 20px; border-left: 5px solid #3b82f6;">
                <h4 style="color: #1e40af; margin-top: 0;">💡 Understanding Technology</h4>
                <p style="line-height: 1.8; color: #333;">
                    <strong>Technology</strong> is not just big machines and computers! Technology means any process, method, or tool used to do work.
                    Making dough from flour is a technology - a special process that requires skill and knowledge:
                </p>
                <ul style="line-height: 1.8; color: #333;">
                    <li>Straining the flour to remove lumps</li>
                    <li>Pouring water slowly while kneading (too much water makes it sticky!)</li>
                    <li>Bringing it to the desired consistency - not too soft, not too hard</li>
                    <li>Collecting the dough into one big lump</li>
                </ul>
                <p style="line-height: 1.8; color: #333;">
                    All these steps might be difficult to describe in words, but they are important processes.
                    Both traditional hand methods and modern machines are technologies - just different types!
                </p>
            </div>

            <div style="background: linear-gradient(135deg, #f3e8ff, #e9d5ff); padding: 20px; border-radius: 12px; margin-top: 20px; border-left: 5px solid #a855f7;">
                <h4 style="color: #7e22ce; margin-top: 0;">🤔 Think About It</h4>
                <ul style="line-height: 1.8; color: #333;">
                    <li>Which method is better - traditional or modern? Or can both be useful?</li>
                    <li>Traditional methods need skill and time but create jobs for people</li>
                    <li>Modern methods are faster but expensive and reduce jobs</li>
                    <li>Can we use the best of both worlds?</li>
                    <li>What happens to traditional skills when machines take over?</li>
                </ul>
            </div>
        </div>
    `;

    const steps = [
        {
            name: "Harvesting",
            description: "The bajra crop is ready! The golden stalks with seed heads need to be cut from the field. This is the first step in the journey from seed to food.",
            traditional: "Hand sickle (hasiya) - A curved blade used to carefully cut each stalk. Farmers cut stalks one by one in bundles. This is slow but provides work for many people.",
            modern: "Harvesting machine (combine harvester) - A large machine that cuts entire fields quickly. Very fast but expensive, and farm workers lose jobs."
        },
        {
            name: "Threshing",
            description: "Now we need to separate the bajra seeds from the cobs and stalks. The seeds are hidden inside the cobs and must be released.",
            traditional: "Mortar and pestle (okhli-moosli) - The cobs are placed in a wooden mortar and crushed with a heavy pestle. The pounding releases the seeds from the cob.",
            modern: "Thresher machine - Electric machine that rapidly beats and separates seeds from cobs. Much faster than hand pounding."
        },
        {
            name: "Winnowing",
            description: "After threshing, the seeds are mixed with chaff (husks and broken pieces). We need to separate the good seeds from the chaff using wind.",
            traditional: "Winnowing basket (soop) - Seeds and chaff are tossed in the air from a basket. Wind blows away the light chaff while heavy seeds fall back into the basket.",
            modern: "Winnowing machine - Mechanical fan creates wind to separate chaff. More consistent than natural wind but needs electricity."
        },
        {
            name: "Grinding",
            description: "The clean bajra seeds must be ground into fine flour (atta) that can be used for making rotis. This is hard work!",
            traditional: "Hand grinder (chakki) - Two round grinding stones. Seeds are poured in the center hole and crushed between rotating stones. Takes muscle power to turn!",
            modern: "Electric flour mill - Motorized grinders that turn automatically. Very fast and requires no physical effort, but needs electricity and is costly."
        },
        {
            name: "Sieving",
            description: "The ground flour contains both fine powder and some coarse particles. We sieve it to get smooth, fine flour for making soft rotis.",
            traditional: "Sieve (chhalni) - A fine mesh strainer. Flour is shaken through it - fine flour passes through, coarse bits stay on top and can be ground again.",
            modern: "Mechanical sifter - Automated sieving machine with different mesh sizes. Used in large mills for mass production."
        },
        {
            name: "Making Dough",
            description: "Mix the bajra flour with water to make dough (aata). This is a special skill - getting the right consistency is important!",
            traditional: "Hand kneading - Add water slowly while mixing and pressing the dough. The right amount of water and kneading makes perfect dough - not too sticky, not too dry.",
            modern: "Dough mixing machine - Mechanical mixer that combines flour and water. Used in large kitchens and restaurants but takes away the personal touch."
        },
        {
            name: "Rolling",
            description: "Take a ball of dough and flatten it into a round, thin disc. This will become the roti. Each roti must be rolled evenly.",
            traditional: "Rolling pin and board (belan and chakla) - Roll the dough ball with a wooden pin on a flat board. Skill needed to make perfectly round rotis!",
            modern: "Roti press machine - Put dough ball in machine, press handle, flat roti comes out. Quick but less control over thickness."
        },
        {
            name: "Cooking",
            description: "Cook the flattened roti on heat until it puffs up and gets golden brown spots. The smell of fresh bajra roti is amazing!",
            traditional: "Clay stove (chulha) and griddle (tawa) - Heat from burning wood or cow dung cakes. The roti gets an earthy, delicious flavor. Free fuel if you have cattle!",
            modern: "Gas stove or electric griddle - Quick heat with temperature control. Convenient but costs money for gas/electricity every time you cook."
        },
        {
            name: "Serving",
            description: "Fresh hot bajra roti is ready to eat! Serve it with butter, vegetables, dal, or undhiya. The complete journey from field to plate is done!",
            traditional: "Served fresh from the chulha with home-made butter, curd, and seasonal vegetables from own farm. Everything made at home with love!",
            modern: "Often served with store-bought accompaniments. Some people buy ready-made rotis from shops - they've never made it themselves!"
        }
    ];

    const canvas = document.getElementById('journey-canvas');
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('journey-slider');

    function drawStep(stepIndex) {
        const step = steps[stepIndex];

        // Clear canvas
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw step visualization
        ctx.font = 'bold 24px Arial';
        ctx.fillStyle = '#92400e';
        ctx.fillText(`Step ${stepIndex + 1}: ${step.name}`, 20, 40);

        switch(stepIndex) {
            case 0: drawHarvesting(ctx); break;
            case 1: drawThreshing(ctx); break;
            case 2: drawWinnowing(ctx); break;
            case 3: drawGrinding(ctx); break;
            case 4: drawSieving(ctx); break;
            case 5: drawKneading(ctx); break;
            case 6: drawRolling(ctx); break;
            case 7: drawCooking(ctx); break;
            case 8: drawServing(ctx); break;
        }

        // Update info
        document.getElementById('step-name').textContent = step.name;
        document.getElementById('step-title').textContent = step.name;
        document.getElementById('step-description').textContent = step.description;
        document.getElementById('trad-tech-text').textContent = step.traditional;
        document.getElementById('mod-tech-text').textContent = step.modern;
    }

    function drawHarvesting(ctx) {
        // Field
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(0, 250, 800, 150);

        // Bajra plants
        for (let i = 0; i < 10; i++) {
            ctx.fillStyle = '#78350f';
            ctx.fillRect(50 + i * 70, 200, 10, 100);

            // Seed head
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath();
            ctx.ellipse(55 + i * 70, 190, 15, 25, 0, 0, Math.PI * 2);
            ctx.fill();
        }

        // Sickle
        ctx.strokeStyle = '#6b7280';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(650, 250, 40, 0, Math.PI);
        ctx.stroke();

        ctx.fillStyle = '#78350f';
        ctx.fillRect(640, 250, 10, 60);

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Traditional: Hand Sickle', 550, 350);
    }

    function drawThreshing(ctx) {
        // Mortar
        ctx.fillStyle = '#78350f';
        ctx.fillRect(250, 250, 150, 80);
        ctx.fillRect(230, 330, 190, 20);

        // Pestle
        ctx.fillRect(320, 120, 30, 150);
        ctx.beginPath();
        ctx.ellipse(335, 110, 20, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Seeds in mortar
        ctx.fillStyle = '#fbbf24';
        for (let i = 0; i < 20; i++) {
            ctx.beginPath();
            ctx.arc(260 + Math.random() * 130, 270 + Math.random() * 50, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Okhli-Moosli (Mortar & Pestle)', 240, 370);
    }

    function drawWinnowing(ctx) {
        // Basket
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(400, 300, 80, 0, Math.PI);
        ctx.stroke();

        // Seeds falling
        ctx.fillStyle = '#fbbf24';
        for (let i = 0; i < 15; i++) {
            ctx.beginPath();
            ctx.arc(350 + i * 10, 200 + Math.sin(i) * 30, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        // Chaff blowing away
        ctx.fillStyle = '#d1d5db';
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.arc(500 + i * 15, 180 + Math.random() * 40, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        // Wind
        ctx.strokeStyle = '#93c5fd';
        ctx.lineWidth = 2;
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(200, 200 + i * 20);
            ctx.lineTo(280, 200 + i * 20);
            ctx.stroke();
        }

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Winnowing Basket', 340, 370);
    }

    function drawGrinding(ctx) {
        // Stone grinder
        ctx.fillStyle = '#9ca3af';
        ctx.beginPath();
        ctx.arc(400, 250, 100, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#6b7280';
        ctx.beginPath();
        ctx.arc(400, 250, 80, 0, Math.PI * 2);
        ctx.fill();

        // Center hole
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.arc(400, 250, 20, 0, Math.PI * 2);
        ctx.fill();

        // Handle
        ctx.fillStyle = '#78350f';
        ctx.fillRect(480, 235, 80, 15);
        ctx.beginPath();
        ctx.arc(560, 242.5, 15, 0, Math.PI * 2);
        ctx.fill();

        // Flour coming out
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(300, 350, 200, 30);

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Hand Chakki (Grinder)', 330, 385);
    }

    function drawSieving(ctx) {
        // Sieve
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(400, 200, 80, 0, Math.PI);
        ctx.stroke();

        // Mesh pattern
        ctx.strokeStyle = '#9ca3af';
        ctx.lineWidth = 1;
        for (let i = -80; i < 80; i += 10) {
            ctx.beginPath();
            ctx.moveTo(400 + i, 200);
            ctx.lineTo(400 + i, 220);
            ctx.stroke();
        }

        // Fine flour falling through
        ctx.fillStyle = '#fef3c7';
        for (let i = 0; i < 30; i++) {
            ctx.fillRect(340 + i * 4, 230 + Math.random() * 50, 2, 8);
        }

        // Coarse bits staying on top
        ctx.fillStyle = '#fde68a';
        for (let i = 0; i < 10; i++) {
            ctx.beginPath();
            ctx.arc(340 + Math.random() * 120, 195, 4, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Chhalni (Sieve)', 360, 370);
    }

    function drawKneading(ctx) {
        // Bowl
        ctx.fillStyle = '#9ca3af';
        ctx.fillRect(250, 250, 300, 100);
        ctx.fillStyle = '#6b7280';
        ctx.fillRect(250, 250, 300, 20);

        // Dough
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.ellipse(400, 300, 100, 40, 0, 0, Math.PI * 2);
        ctx.fill();

        // Hands
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.ellipse(350, 280, 40, 25, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(450, 280, 40, 25, 0.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Hand Kneading', 360, 370);
    }

    function drawRolling(ctx) {
        // Board
        ctx.fillStyle = '#78350f';
        ctx.fillRect(250, 240, 300, 140);

        // Dough disc
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(400, 300, 60, 0, Math.PI * 2);
        ctx.fill();

        // Rolling pin
        ctx.fillStyle = '#92400e';
        ctx.fillRect(300, 200, 200, 20);

        // Circles on roti
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        for (let r = 20; r < 60; r += 15) {
            ctx.beginPath();
            ctx.arc(400, 300, r, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Belan & Chakla (Rolling Pin & Board)', 260, 390);
    }

    function drawCooking(ctx) {
        // Chulha (stove)
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(300, 300, 200, 80);

        // Fire
        ctx.fillStyle = '#fbbf24';
        for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            ctx.moveTo(340 + i * 30, 350);
            ctx.lineTo(350 + i * 30, 320);
            ctx.lineTo(360 + i * 30, 350);
            ctx.fill();
        }

        // Tawa
        ctx.fillStyle = '#1f2937';
        ctx.beginPath();
        ctx.ellipse(400, 280, 80, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        // Roti on tawa
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(400, 270, 50, 0, Math.PI * 2);
        ctx.fill();

        // Brown spots
        ctx.fillStyle = '#78350f';
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(400 + Math.cos(angle) * 25, 270 + Math.sin(angle) * 25, 6, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = '16px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('Chulha (Clay Stove)', 340, 390);
    }

    function drawServing(ctx) {
        // Plate
        ctx.fillStyle = '#d1d5db';
        ctx.beginPath();
        ctx.arc(400, 250, 120, 0, Math.PI * 2);
        ctx.fill();

        // Roti
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(400, 250, 90, 0, Math.PI * 2);
        ctx.fill();

        // Brown spots
        ctx.fillStyle = '#92400e';
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 60;
            ctx.beginPath();
            ctx.arc(400 + Math.cos(angle) * distance, 250 + Math.sin(angle) * distance, 5, 0, Math.PI * 2);
            ctx.fill();
        }

        // Butter dollop
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(400, 250, 20, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'bold 20px Arial';
        ctx.fillStyle = '#16a34a';
        ctx.fillText('🍽️ Ready to Eat! Fresh Bajra Roti!', 260, 370);
    }

    slider.addEventListener('input', function() {
        drawStep(parseInt(this.value));
    });

    // Initial draw
    drawStep(0);
};
