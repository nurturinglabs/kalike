/**
 * Jhoom Farming Demo
 * Interactive simulator showing shifting cultivation process
 */

window.initializeJhoomFarmingDemo = function() {
    const canvas = document.getElementById('jhoom-farming-canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // State
    let currentYear = 0;
    let currentStage = 0;
    let animationFrame = 0;
    let isPlaying = false;
    let playInterval = null;

    // Jhoom cycle stages
    const stages = [
        {
            name: 'Year 1: Select Forest Patch',
            description: 'Choose a small area of forest. The community decides together which patch to use.',
            color: '#059669',
            icon: '🌳'
        },
        {
            name: 'Year 1: Clear and Burn',
            description: 'Cut down some vegetation and burn it. The ash adds nutrients to the soil.',
            color: '#f59e0b',
            icon: '🔥'
        },
        {
            name: 'Year 1-2: Plant Crops',
            description: 'Plant rice, vegetables, and other crops. Multiple crops grow together.',
            color: '#10b981',
            icon: '🌾'
        },
        {
            name: 'Year 2-3: Harvest',
            description: 'Harvest the crops. The yield is good because the soil has fresh nutrients.',
            color: '#fbbf24',
            icon: '🌽'
        },
        {
            name: 'Year 3-4: Soil Gets Tired',
            description: 'After 2-3 years, the soil nutrients decrease. Time to leave this patch.',
            color: '#92400e',
            icon: '🌱'
        },
        {
            name: 'Year 5-20: Forest Regrows',
            description: 'Leave the land alone. The forest naturally grows back over 15-20 years.',
            color: '#047857',
            icon: '🌲'
        },
        {
            name: 'Year 20+: Ready Again',
            description: 'After 20 years, the forest is restored. The patch can be used again.',
            color: '#059669',
            icon: '✅'
        }
    ];

    // Land patches
    const patches = [
        { x: 100, y: 250, stage: 6, yearInStage: 25, label: 'Patch A' },
        { x: 300, y: 250, stage: 2, yearInStage: 1, label: 'Patch B' },
        { x: 500, y: 250, stage: 5, yearInStage: 10, label: 'Patch C' },
        { x: 700, y: 250, stage: 0, yearInStage: 0, label: 'Patch D' }
    ];

    const patchSize = 120;

    function drawPatch(patch) {
        const stage = stages[patch.stage];
        const x = patch.x;
        const y = patch.y;

        ctx.save();

        // Draw patch background
        ctx.fillStyle = stage.color;
        ctx.fillRect(x - patchSize/2, y - patchSize/2, patchSize, patchSize);

        // Draw border
        ctx.strokeStyle = patch.stage === currentStage ? '#fbbf24' : '#047857';
        ctx.lineWidth = patch.stage === currentStage ? 4 : 2;
        ctx.strokeRect(x - patchSize/2, y - patchSize/2, patchSize, patchSize);

        // Draw stage-specific content
        ctx.font = '40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(stage.icon, x, y - 10);

        // Draw year indicator
        ctx.font = 'bold 12px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(`Year ${patch.yearInStage}`, x, y + 40);

        // Draw label
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.fillText(patch.label, x, y + 85);

        ctx.restore();
    }

    function drawStageInfo() {
        const stage = stages[currentStage];

        // Info box
        const boxX = 50;
        const boxY = 420;
        const boxWidth = 700;
        const boxHeight = 140;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = stage.color;
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Stage icon and title
        ctx.font = '24px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(stage.icon, boxX + 20, boxY + 20);

        ctx.font = 'bold 18px Inter, sans-serif';
        ctx.fillStyle = stage.color;
        ctx.fillText(stage.name, boxX + 70, boxY + 25);

        // Description
        ctx.font = '15px Inter, sans-serif';
        ctx.fillStyle = '#374151';

        const words = stage.description.split(' ');
        let line = '';
        let y = boxY + 60;
        const maxWidth = boxWidth - 40;

        for (let word of words) {
            const testLine = line + word + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > maxWidth && line !== '') {
                ctx.fillText(line, boxX + 20, y);
                line = word + ' ';
                y += 22;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, boxX + 20, y);

        // Progress indicator
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.textAlign = 'right';
        ctx.fillText(`Stage ${currentStage + 1} of ${stages.length}`, boxX + boxWidth - 20, boxY + boxHeight - 20);
    }

    function drawControls() {
        const buttonY = 380;
        const buttonWidth = 100;
        const buttonHeight = 35;
        const spacing = 20;

        // Previous button
        const prevX = 200;
        ctx.fillStyle = currentStage > 0 ? '#059669' : '#d1d5db';
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(prevX, buttonY, buttonWidth, buttonHeight, 5);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('◀ Previous', prevX + buttonWidth/2, buttonY + buttonHeight/2);

        // Play/Pause button
        const playX = prevX + buttonWidth + spacing;
        ctx.fillStyle = '#f59e0b';
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(playX, buttonY, buttonWidth, buttonHeight, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText(isPlaying ? '⏸ Pause' : '▶ Play', playX + buttonWidth/2, buttonY + buttonHeight/2);

        // Next button
        const nextX = playX + buttonWidth + spacing;
        ctx.fillStyle = currentStage < stages.length - 1 ? '#059669' : '#d1d5db';
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(nextX, buttonY, buttonWidth, buttonHeight, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.fillText('Next ▶', nextX + buttonWidth/2, buttonY + buttonHeight/2);

        return { prevX, playX, nextX, buttonY, buttonWidth, buttonHeight };
    }

    function drawCycleVisualization() {
        const centerX = 400;
        const centerY = 120;
        const radius = 70;

        // Draw circle representing the cycle
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw arrows
        ctx.fillStyle = '#059669';
        for (let i = 0; i < 4; i++) {
            const angle = (Math.PI * 2 / 4) * i - Math.PI / 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;

            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle + Math.PI / 2);
            ctx.beginPath();
            ctx.moveTo(0, -5);
            ctx.lineTo(5, 5);
            ctx.lineTo(-5, 5);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        // Draw center text
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('20-Year', centerX, centerY - 10);
        ctx.fillText('Cycle', centerX, centerY + 10);
    }

    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#ecfdf5');
        gradient.addColorStop(1, '#d1fae5');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw title
        ctx.font = 'bold 24px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'center';
        ctx.fillText('🌾 Jhoom Farming in Mizoram 🌾', canvas.width / 2, 30);

        // Draw cycle visualization
        drawCycleVisualization();

        // Draw all patches
        for (let patch of patches) {
            drawPatch(patch);
        }

        // Draw stage info
        drawStageInfo();

        // Draw controls
        drawControls();

        animationFrame++;
        requestAnimationFrame(draw);
    }

    function nextStage() {
        if (currentStage < stages.length - 1) {
            currentStage++;
        }
    }

    function prevStage() {
        if (currentStage > 0) {
            currentStage--;
        }
    }

    function togglePlay() {
        isPlaying = !isPlaying;

        if (isPlaying) {
            playInterval = setInterval(() => {
                nextStage();
                if (currentStage >= stages.length - 1) {
                    isPlaying = false;
                    clearInterval(playInterval);
                }
            }, 2000);
        } else {
            clearInterval(playInterval);
        }
    }

    // Click handler
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const controls = drawControls();

        // Check previous button
        if (x >= controls.prevX && x <= controls.prevX + controls.buttonWidth &&
            y >= controls.buttonY && y <= controls.buttonY + controls.buttonHeight) {
            prevStage();
        }
        // Check play button
        else if (x >= controls.playX && x <= controls.playX + controls.buttonWidth &&
                 y >= controls.buttonY && y <= controls.buttonY + controls.buttonHeight) {
            togglePlay();
        }
        // Check next button
        else if (x >= controls.nextX && x <= controls.nextX + controls.buttonWidth &&
                 y >= controls.buttonY && y <= controls.buttonY + controls.buttonHeight) {
            nextStage();
        }
    });

    // Start animation
    draw();
};
