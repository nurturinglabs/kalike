/**
 * India Forests Map Demo
 * Interactive map showing forest distribution across India
 */

window.initializeIndiaForestsMapDemo = function() {
    const canvas = document.getElementById('india-forests-map-canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // State
    let selectedRegion = null;
    let hoveredRegion = null;
    let animationFrame = 0;

    // Forest regions data
    const forestRegions = [
        {
            id: 'northeast',
            name: 'North-East (Mizoram, Meghalaya, Assam)',
            x: 650, y: 200,
            coverage: '78%',
            type: 'Tropical Rainforest',
            tribes: 'Mizo, Khasi, Garo, Naga',
            icon: '🌳',
            color: '#059669',
            info: 'Most forested region of India. Home to jhoom farming and diverse tribal communities.'
        },
        {
            id: 'western-ghats',
            name: 'Western Ghats (Kerala, Karnataka, Maharashtra)',
            x: 250, y: 400,
            coverage: '65%',
            type: 'Tropical Wet Evergreen',
            tribes: 'Toda, Kurumba, Paniya',
            icon: '🏔️',
            color: '#047857',
            info: 'UNESCO World Heritage Site. Rich biodiversity with many endemic species.'
        },
        {
            id: 'central-india',
            name: 'Central India (MP, Chhattisgarh, Jharkhand)',
            x: 450, y: 300,
            coverage: '45%',
            type: 'Tropical Deciduous',
            tribes: 'Gond, Baiga, Oraon, Munda',
            icon: '🌲',
            color: '#10b981',
            info: 'Home to many adivasi communities. Rich in sal and teak forests.'
        },
        {
            id: 'himalayas',
            name: 'Himalayan Region (Uttarakhand, HP, J&K)',
            x: 400, y: 120,
            coverage: '55%',
            type: 'Temperate & Alpine',
            tribes: 'Gujjar, Gaddi, Bhutia',
            icon: '⛰️',
            color: '#34d399',
            info: 'Pine, deodar, and oak forests. Important for water conservation.'
        },
        {
            id: 'sundarbans',
            name: 'Sundarbans (West Bengal)',
            x: 600, y: 320,
            coverage: '42%',
            type: 'Mangrove Forest',
            tribes: 'Local fisher communities',
            icon: '🐅',
            color: '#6ee7b7',
            info: 'Largest mangrove forest. Home to the Royal Bengal Tiger.'
        },
        {
            id: 'andaman',
            name: 'Andaman & Nicobar Islands',
            x: 580, y: 500,
            coverage: '85%',
            type: 'Tropical Rainforest',
            tribes: 'Jarawa, Sentinelese, Onge',
            icon: '🏝️',
            color: '#a7f3d0',
            info: 'Most densely forested region. Home to indigenous island tribes.'
        }
    ];

    // Overall India statistics
    const indiaStats = {
        totalForestCover: '21.71%',
        totalArea: '7,12,249 sq km',
        tribalPopulation: '10.4 crore',
        biodiversity: '8% of global species'
    };

    function drawMap() {
        // Simplified India outline
        ctx.save();
        ctx.strokeStyle = '#d1d5db';
        ctx.fillStyle = '#f3f4f6';
        ctx.lineWidth = 2;

        // Very simplified India shape
        ctx.beginPath();
        ctx.moveTo(350, 150);
        ctx.lineTo(420, 140);
        ctx.lineTo(450, 160);
        ctx.lineTo(480, 180);
        ctx.lineTo(520, 200);
        ctx.lineTo(550, 220);
        ctx.lineTo(580, 250);
        ctx.lineTo(600, 300);
        ctx.lineTo(590, 350);
        ctx.lineTo(570, 400);
        ctx.lineTo(540, 420);
        ctx.lineTo(500, 430);
        ctx.lineTo(450, 440);
        ctx.lineTo(400, 450);
        ctx.lineTo(350, 440);
        ctx.lineTo(300, 430);
        ctx.lineTo(270, 410);
        ctx.lineTo(250, 380);
        ctx.lineTo(240, 340);
        ctx.lineTo(250, 300);
        ctx.lineTo(280, 260);
        ctx.lineTo(310, 230);
        ctx.lineTo(340, 200);
        ctx.lineTo(360, 170);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.restore();
    }

    function drawRegionMarker(region, isSelected = false, isHovered = false) {
        const size = isSelected || isHovered ? 45 : 35;

        ctx.save();

        // Shadow
        if (isHovered || isSelected) {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 3;
        }

        // Circle background
        ctx.beginPath();
        ctx.arc(region.x, region.y, size/2, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? '#fbbf24' : region.color;
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();

        // Icon
        ctx.font = `${size - 10}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(region.icon, region.x, region.y);
    }

    function drawRegionInfo(region) {
        const boxWidth = 350;
        const boxHeight = 220;
        let boxX = region.x + 50;
        let boxY = region.y - 110;

        // Keep box within canvas
        if (boxX + boxWidth > canvas.width - 10) boxX = region.x - boxWidth - 50;
        if (boxY + boxHeight > canvas.height - 10) boxY = canvas.height - boxHeight - 10;
        if (boxY < 10) boxY = 10;
        if (boxX < 10) boxX = 10;

        // Draw box
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 15;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 5;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
        ctx.strokeStyle = region.color;
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 12);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        let y = boxY + 25;

        // Title
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillStyle = region.color;
        ctx.textAlign = 'left';
        ctx.fillText(`${region.icon} ${region.name}`, boxX + 15, y);
        y += 35;

        // Forest coverage
        ctx.font = '14px Inter, sans-serif';
        ctx.fillStyle = '#374151';
        ctx.fillText(`🌲 Forest Coverage: ${region.coverage}`, boxX + 15, y);
        y += 25;

        // Forest type
        ctx.fillText(`🌿 Type: ${region.type}`, boxX + 15, y);
        y += 25;

        // Tribes
        ctx.fillText(`👥 Communities: ${region.tribes}`, boxX + 15, y);
        y += 30;

        // Info
        ctx.font = 'italic 13px Inter, sans-serif';
        ctx.fillStyle = '#6b7280';

        const words = region.info.split(' ');
        let line = '';

        for (let word of words) {
            const testLine = line + word + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > boxWidth - 30 && line !== '') {
                ctx.fillText(line, boxX + 15, y);
                line = word + ' ';
                y += 20;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, boxX + 15, y);
    }

    function drawStatsPanel() {
        const boxX = 20;
        const boxY = 20;
        const boxWidth = 200;
        const boxHeight = 160;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        let y = boxY + 25;

        // Title
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'left';
        ctx.fillText('🇮🇳 India\'s Forests', boxX + 15, y);
        y += 30;

        // Stats
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#374151';

        ctx.fillText(`Forest Cover: ${indiaStats.totalForestCover}`, boxX + 15, y);
        y += 22;

        ctx.fillText(`Total Area: ${indiaStats.totalArea}`, boxX + 15, y);
        y += 22;

        ctx.fillText(`Tribal People: ${indiaStats.tribalPopulation}`, boxX + 15, y);
        y += 22;

        ctx.fillText(`Biodiversity: ${indiaStats.biodiversity}`, boxX + 15, y);
    }

    function drawLegend() {
        const boxX = canvas.width - 220;
        const boxY = canvas.height - 120;
        const boxWidth = 200;
        const boxHeight = 100;

        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#059669';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        let y = boxY + 25;

        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'left';
        ctx.fillText('Legend', boxX + 15, y);
        y += 25;

        ctx.font = '12px Inter, sans-serif';
        ctx.fillStyle = '#374151';

        // Draw color samples
        const colors = [
            { color: '#059669', label: 'High (>70%)' },
            { color: '#10b981', label: 'Medium (40-70%)' },
            { color: '#34d399', label: 'Low (<40%)' }
        ];

        for (let item of colors) {
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(boxX + 25, y - 3, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#374151';
            ctx.fillText(item.label, boxX + 40, y);
            y += 20;
        }
    }

    function isPointInRegion(x, y, region) {
        const dx = x - region.x;
        const dy = y - region.y;
        const size = selectedRegion && selectedRegion.id === region.id ? 45 : 35;
        return Math.sqrt(dx * dx + dy * dy) <= size / 2;
    }

    function draw() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw gradient background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#f0fdf4');
        gradient.addColorStop(1, '#dcfce7');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw title
        ctx.font = 'bold 26px Inter, sans-serif';
        ctx.fillStyle = '#047857';
        ctx.textAlign = 'center';
        ctx.fillText('🗺️ India\'s Forest Regions 🗺️', canvas.width / 2, 40);

        // Draw simplified map
        drawMap();

        // Draw all region markers
        for (let region of forestRegions) {
            const isSelected = selectedRegion && selectedRegion.id === region.id;
            const isHovered = hoveredRegion && hoveredRegion.id === region.id;
            drawRegionMarker(region, isSelected, isHovered);
        }

        // Draw info box for selected or hovered region
        const displayRegion = selectedRegion || hoveredRegion;
        if (displayRegion) {
            drawRegionInfo(displayRegion);
        }

        // Draw stats panel
        drawStatsPanel();

        // Draw legend
        drawLegend();

        // Draw instruction
        ctx.font = 'italic 13px Inter, sans-serif';
        ctx.fillStyle = '#059669';
        ctx.textAlign = 'center';
        ctx.fillText('Click on region markers to learn about India\'s diverse forest ecosystems', canvas.width / 2, canvas.height - 15);

        animationFrame++;
        requestAnimationFrame(draw);
    }

    // Mouse move handler
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hoveredRegion = null;
        for (let region of forestRegions) {
            if (isPointInRegion(x, y, region)) {
                hoveredRegion = region;
                canvas.style.cursor = 'pointer';
                break;
            }
        }

        if (!hoveredRegion) {
            canvas.style.cursor = 'default';
        }
    });

    // Click handler
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        for (let region of forestRegions) {
            if (isPointInRegion(x, y, region)) {
                selectedRegion = selectedRegion && selectedRegion.id === region.id ? null : region;
                break;
            }
        }
    });

    // Start animation
    draw();
};
