/**
 * Bamboo Crafts Demo
 * Interactive explorer showing various bamboo products and uses
 */

window.initializeBambooCraftsDemo = function() {
    const canvas = document.getElementById('bamboo-crafts-canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // State
    let selectedCraft = null;
    let hoveredCraft = null;
    let animationFrame = 0;

    // Bamboo crafts and uses
    const crafts = [
        {
            id: 'basket',
            name: 'Bamboo Basket',
            x: 150, y: 150,
            icon: '🧺',
            color: '#92400e',
            uses: 'Used for storing grains, vegetables, and carrying items',
            making: 'Woven from thin bamboo strips. Takes 2-3 days to make.',
            communities: 'Made by adivasi communities across India'
        },
        {
            id: 'house',
            name: 'Bamboo House',
            x: 400, y: 120,
            icon: '🏠',
            color: '#78350f',
            uses: 'Traditional homes in Mizoram and Northeast India',
            making: 'Built using bamboo poles, walls, and roof. Can last 10-15 years.',
            communities: 'Common in Mizo, Naga, and Khasi villages'
        },
        {
            id: 'flute',
            name: 'Bamboo Flute',
            x: 650, y: 150,
            icon: '🎵',
            color: '#a16207',
            uses: 'Musical instrument played in festivals and celebrations',
            making: 'Crafted from hollow bamboo with finger holes. Ancient tradition.',
            communities: 'Part of cultural heritage across rural India'
        },
        {
            id: 'mat',
            name: 'Bamboo Mat',
            x: 200, y: 350,
            icon: '📋',
            color: '#b45309',
            uses: 'Used for sleeping, sitting, and drying grains',
            making: 'Woven from flattened bamboo strips. Very durable.',
            communities: 'Essential household item in forest communities'
        },
        {
            id: 'bridge',
            name: 'Bamboo Bridge',
            x: 450, y: 380,
            icon: '🌉',
            color: '#92400e',
            uses: 'Connects villages across streams and rivers',
            making: 'Built using strong bamboo poles. Community effort.',
            communities: 'Found in hilly regions of Northeast India'
        },
        {
            id: 'furniture',
            name: 'Bamboo Furniture',
            x: 650, y: 350,
            icon: '🪑',
            color: '#78350f',
            uses: 'Chairs, tables, shelves - strong and eco-friendly',
            making: 'Modern and traditional designs. Sustainable alternative.',
            communities: 'Growing industry supporting forest communities'
        }
    ];

    const craftRadius = 55;

    // Bamboo facts
    const bambooFacts = [
        '🌱 Bamboo grows very fast - up to 1 meter per day!',
        '💪 Bamboo is stronger than steel by weight',
        '🌍 Bamboo absorbs more CO2 than trees',
        '♻️ Bamboo is 100% biodegradable and sustainable',
        '🇮🇳 India has 136 species of bamboo'
    ];

    let currentFactIndex = 0;

    function drawBambooStalk(x, y, height) {
        const segments = 5;
        const segmentHeight = height / segments;

        ctx.save();

        // Draw stalk
        const gradient = ctx.createLinearGradient(x - 15, y, x + 15, y);
        gradient.addColorStop(0, '#4d7c0f');
        gradient.addColorStop(0.5, '#65a30d');
        gradient.addColorStop(1, '#4d7c0f');

        for (let i = 0; i < segments; i++) {
            const segY = y + i * segmentHeight;

            // Segment
            ctx.fillStyle = gradient;
            ctx.fillRect(x - 15, segY, 30, segmentHeight - 5);

            // Joint
            ctx.fillStyle = '#365314';
            ctx.fillRect(x - 18, segY + segmentHeight - 8, 36, 8);
        }

        ctx.restore();
    }

    function drawCraft(craft, isSelected = false, isHovered = false) {
        ctx.save();

        // Shadow for depth
        if (isHovered || isSelected) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 15;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 5;
        }

        // Draw circle
        ctx.beginPath();
        ctx.arc(craft.x, craft.y, craftRadius, 0, Math.PI * 2);

        if (isSelected) {
            ctx.fillStyle = '#fbbf24';
        } else if (isHovered) {
            ctx.fillStyle = '#a16207';
        } else {
            ctx.fillStyle = craft.color;
        }

        ctx.fill();

        // Border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.restore();

        // Draw icon
        ctx.font = '36px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(craft.icon, craft.x, craft.y - 5);

        // Draw label
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.fillText(craft.name, craft.x, craft.y + 70);
    }

    function drawCraftInfo(craft) {
        const boxWidth = 320;
        const boxHeight = 200;
        const boxX = (canvas.width - boxWidth) / 2;
        const boxY = canvas.height - boxHeight - 20;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 5;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
        ctx.strokeStyle = craft.color;
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 12);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        let y = boxY + 25;

        // Title
        ctx.font = 'bold 18px Inter, sans-serif';
        ctx.fillStyle = craft.color;
        ctx.textAlign = 'center';
        ctx.fillText(`${craft.icon} ${craft.name}`, canvas.width / 2, y);
        y += 35;

        // Uses
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.textAlign = 'left';
        ctx.fillText('Uses:', boxX + 15, y);
        y += 20;

        ctx.font = 'italic 12px Inter, sans-serif';
        ctx.fillStyle = '#6b7280';
        const useWords = craft.uses.split(' ');
        let line = '';
        for (let word of useWords) {
            const testLine = line + word + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > boxWidth - 30 && line !== '') {
                ctx.fillText(line, boxX + 15, y);
                line = word + ' ';
                y += 18;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, boxX + 15, y);
        y += 25;

        // Making
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.fillText('How it\'s made:', boxX + 15, y);
        y += 20;

        ctx.font = 'italic 12px Inter, sans-serif';
        ctx.fillStyle = '#6b7280';
        const makeWords = craft.making.split(' ');
        line = '';
        for (let word of makeWords) {
            const testLine = line + word + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > boxWidth - 30 && line !== '') {
                ctx.fillText(line, boxX + 15, y);
                line = word + ' ';
                y += 18;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, boxX + 15, y);
    }

    function drawFactBox() {
        const boxWidth = 500;
        const boxHeight = 60;
        const boxX = (canvas.width - boxWidth) / 2;
        const boxY = 50;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(101, 163, 13, 0.95)';
        ctx.strokeStyle = '#4d7c0f';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Fact text
        ctx.font = '14px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(bambooFacts[currentFactIndex], canvas.width / 2, boxY + boxHeight / 2);

        // Change fact every 3 seconds
        if (animationFrame % 180 === 0) {
            currentFactIndex = (currentFactIndex + 1) % bambooFacts.length;
        }
    }

    function isPointInCraft(x, y, craft) {
        const dx = x - craft.x;
        const dy = y - craft.y;
        return Math.sqrt(dx * dx + dy * dy) <= craftRadius;
    }

    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#fefce8');
        gradient.addColorStop(1, '#fef3c7');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw decorative bamboo stalks
        drawBambooStalk(50, 150, 400);
        drawBambooStalk(750, 100, 450);

        // Draw title
        ctx.font = 'bold 28px Inter, sans-serif';
        ctx.fillStyle = '#365314';
        ctx.textAlign = 'center';
        ctx.fillText('🎋 Bamboo Crafts & Uses 🎋', canvas.width / 2, 25);

        // Draw fact box
        drawFactBox();

        // Draw all crafts
        for (let craft of crafts) {
            const isSelected = selectedCraft && selectedCraft.id === craft.id;
            const isHovered = hoveredCraft && hoveredCraft.id === craft.id;
            drawCraft(craft, isSelected, isHovered);
        }

        // Draw info box for selected craft
        if (selectedCraft) {
            drawCraftInfo(selectedCraft);
        }

        // Draw instruction
        if (!selectedCraft) {
            ctx.font = 'italic 14px Inter, sans-serif';
            ctx.fillStyle = '#65a30d';
            ctx.textAlign = 'center';
            ctx.fillText('Click on any craft to learn more about it', canvas.width / 2, canvas.height - 20);
        } else {
            ctx.font = 'italic 14px Inter, sans-serif';
            ctx.fillStyle = '#92400e';
            ctx.textAlign = 'center';
            ctx.fillText('Click anywhere to explore other crafts', canvas.width / 2, canvas.height - 20);
        }

        animationFrame++;
        requestAnimationFrame(draw);
    }

    // Mouse move handler
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hoveredCraft = null;
        for (let craft of crafts) {
            if (isPointInCraft(x, y, craft)) {
                hoveredCraft = craft;
                canvas.style.cursor = 'pointer';
                break;
            }
        }

        if (!hoveredCraft) {
            canvas.style.cursor = 'default';
        }
    });

    // Click handler
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        let clicked = false;
        for (let craft of crafts) {
            if (isPointInCraft(x, y, craft)) {
                selectedCraft = selectedCraft && selectedCraft.id === craft.id ? null : craft;
                clicked = true;
                break;
            }
        }

        if (!clicked) {
            selectedCraft = null;
        }
    });

    // Start animation
    draw();
};
