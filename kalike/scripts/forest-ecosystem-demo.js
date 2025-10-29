/**
 * Forest Ecosystem Web Demo
 * Interactive visualization showing relationships between forest elements
 */

window.initializeForestEcosystemDemo = function() {
    const canvas = document.getElementById('forest-ecosystem-canvas');
    const ctx = canvas.getContext('2d');

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // State
    let animationFrame = 0;
    let selectedNode = null;
    let hoveredNode = null;

    // Ecosystem nodes
    const nodes = [
        { id: 'trees', x: 400, y: 150, label: 'Trees', icon: '🌳', color: '#059669', connections: ['animals', 'birds', 'soil', 'water', 'air'] },
        { id: 'animals', x: 200, y: 250, label: 'Animals', icon: '🦌', color: '#047857', connections: ['trees', 'plants', 'water', 'soil'] },
        { id: 'birds', x: 600, y: 250, label: 'Birds', icon: '🦜', color: '#10b981', connections: ['trees', 'insects', 'plants', 'air'] },
        { id: 'plants', x: 150, y: 400, label: 'Plants', icon: '🌿', color: '#34d399', connections: ['soil', 'water', 'insects', 'animals'] },
        { id: 'insects', x: 400, y: 450, label: 'Insects', icon: '🦋', color: '#6ee7b7', connections: ['plants', 'birds', 'soil', 'trees'] },
        { id: 'soil', x: 650, y: 400, label: 'Soil', icon: '🌱', color: '#92400e', connections: ['trees', 'plants', 'water', 'animals', 'insects'] },
        { id: 'water', x: 300, y: 500, label: 'Water', icon: '💧', color: '#0ea5e9', connections: ['trees', 'animals', 'plants', 'soil'] },
        { id: 'air', x: 500, y: 80, label: 'Air', icon: '☁️', color: '#7dd3fc', connections: ['trees', 'birds', 'plants'] },
        { id: 'adivasi', x: 400, y: 320, label: 'Adivasi', icon: '👥', color: '#f59e0b', connections: ['trees', 'animals', 'plants', 'water', 'soil'] }
    ];

    const nodeRadius = 45;

    // Information about relationships
    const relationshipInfo = {
        'trees-animals': 'Trees provide shelter and food to animals',
        'trees-birds': 'Birds nest in trees and spread seeds',
        'trees-soil': 'Trees prevent soil erosion and add nutrients',
        'trees-water': 'Tree roots help store water underground',
        'trees-air': 'Trees produce oxygen and clean the air',
        'animals-plants': 'Animals help spread seeds and fertilize soil',
        'animals-water': 'Animals need water to survive',
        'animals-soil': 'Animal waste enriches the soil',
        'birds-insects': 'Birds eat insects for food',
        'birds-plants': 'Birds spread seeds of plants',
        'birds-air': 'Birds fly through the air',
        'plants-soil': 'Plants get nutrients from soil',
        'plants-water': 'Plants need water to grow',
        'plants-insects': 'Insects pollinate flowers',
        'insects-soil': 'Insects help decompose organic matter',
        'soil-water': 'Soil stores and filters water',
        'adivasi-trees': 'Adivasis protect and use forest resources sustainably',
        'adivasi-animals': 'Adivasis live in harmony with forest animals',
        'adivasi-plants': 'Adivasis know medicinal uses of plants',
        'adivasi-water': 'Adivasis protect water sources in forests',
        'adivasi-soil': 'Adivasis practice sustainable farming'
    };

    function drawConnection(from, to, highlight = false) {
        ctx.save();

        if (highlight) {
            ctx.strokeStyle = '#fbbf24';
            ctx.lineWidth = 3;
            ctx.setLineDash([]);
        } else {
            ctx.strokeStyle = 'rgba(5, 150, 105, 0.2)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([5, 5]);
        }

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();

        ctx.restore();
    }

    function drawNode(node, isSelected = false, isHovered = false) {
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
        ctx.arc(node.x, node.y, nodeRadius, 0, Math.PI * 2);

        if (isSelected) {
            ctx.fillStyle = '#fbbf24';
        } else if (isHovered) {
            ctx.fillStyle = '#34d399';
        } else {
            ctx.fillStyle = node.color;
        }

        ctx.fill();

        // Border
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();

        // Draw icon
        ctx.font = '32px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(node.icon, node.x, node.y - 5);

        // Draw label
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(node.label, node.x, node.y + 55);
    }

    function drawInfoBox(node) {
        const boxWidth = 280;
        const boxHeight = 100;
        let boxX = node.x + 60;
        let boxY = node.y - 50;

        // Keep box within canvas
        if (boxX + boxWidth > canvas.width - 10) boxX = node.x - boxWidth - 60;
        if (boxY + boxHeight > canvas.height - 10) boxY = canvas.height - boxHeight - 10;
        if (boxY < 10) boxY = 10;

        // Draw box
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = node.color;
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Draw title
        ctx.font = 'bold 16px Inter, sans-serif';
        ctx.fillStyle = node.color;
        ctx.textAlign = 'left';
        ctx.fillText(`${node.icon} ${node.label}`, boxX + 15, boxY + 25);

        // Draw connection count
        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#666';
        ctx.fillText(`Connected to ${node.connections.length} elements`, boxX + 15, boxY + 50);

        // Draw instruction
        ctx.font = 'italic 12px Inter, sans-serif';
        ctx.fillStyle = '#999';
        ctx.fillText('Click to see connections', boxX + 15, boxY + 75);
    }

    function drawConnectionInfo(connection) {
        const boxWidth = 320;
        const boxHeight = 80;
        const boxX = (canvas.width - boxWidth) / 2;
        const boxY = 20;

        // Draw box
        ctx.save();
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 3;

        ctx.fillStyle = 'rgba(251, 191, 36, 0.95)';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;

        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 10);
        ctx.fill();
        ctx.stroke();

        ctx.restore();

        // Draw text
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = '#78350f';
        ctx.textAlign = 'center';
        ctx.fillText('🔗 Connection:', canvas.width / 2, boxY + 25);

        ctx.font = '13px Inter, sans-serif';
        ctx.fillStyle = '#92400e';

        // Wrap text
        const words = connection.split(' ');
        let line = '';
        let y = boxY + 50;

        for (let word of words) {
            const testLine = line + word + ' ';
            const metrics = ctx.measureText(testLine);
            if (metrics.width > boxWidth - 30 && line !== '') {
                ctx.fillText(line, canvas.width / 2, y);
                line = word + ' ';
                y += 18;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line, canvas.width / 2, y);
    }

    function isPointInNode(x, y, node) {
        const dx = x - node.x;
        const dy = y - node.y;
        return Math.sqrt(dx * dx + dy * dy) <= nodeRadius;
    }

    function getConnectionKey(node1Id, node2Id) {
        return [node1Id, node2Id].sort().join('-');
    }

    function getConnectionInfo(node1Id, node2Id) {
        const key = getConnectionKey(node1Id, node2Id);
        return relationshipInfo[key] || 'These elements interact in the forest ecosystem';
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
        ctx.fillText('🌳 Forest Ecosystem Web 🌳', canvas.width / 2, 30);

        // Draw all connections first
        for (let node of nodes) {
            for (let connId of node.connections) {
                const connNode = nodes.find(n => n.id === connId);
                if (connNode) {
                    const isHighlighted = selectedNode &&
                        (selectedNode.id === node.id || selectedNode.id === connNode.id) &&
                        (selectedNode.connections.includes(connNode.id) || selectedNode.connections.includes(node.id));

                    // Only draw each connection once
                    if (nodes.indexOf(node) < nodes.indexOf(connNode)) {
                        drawConnection(node, connNode, isHighlighted);
                    }
                }
            }
        }

        // Draw all nodes
        for (let node of nodes) {
            const isSelected = selectedNode && selectedNode.id === node.id;
            const isHovered = hoveredNode && hoveredNode.id === node.id;
            drawNode(node, isSelected, isHovered);
        }

        // Draw info box for hovered node
        if (hoveredNode && !selectedNode) {
            drawInfoBox(hoveredNode);
        }

        // Draw connection info if node is selected
        if (selectedNode && hoveredNode && selectedNode.id !== hoveredNode.id) {
            if (selectedNode.connections.includes(hoveredNode.id)) {
                const info = getConnectionInfo(selectedNode.id, hoveredNode.id);
                drawConnectionInfo(info);
            }
        }

        // Draw instruction
        if (!selectedNode) {
            ctx.font = 'italic 14px Inter, sans-serif';
            ctx.fillStyle = '#059669';
            ctx.textAlign = 'center';
            ctx.fillText('Hover over elements to learn more • Click to see connections', canvas.width / 2, canvas.height - 20);
        } else {
            ctx.font = 'italic 14px Inter, sans-serif';
            ctx.fillStyle = '#f59e0b';
            ctx.textAlign = 'center';
            ctx.fillText('Hover over connected elements to see their relationship • Click anywhere to reset', canvas.width / 2, canvas.height - 20);
        }

        animationFrame++;
        requestAnimationFrame(draw);
    }

    // Mouse move handler
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        hoveredNode = null;
        for (let node of nodes) {
            if (isPointInNode(x, y, node)) {
                hoveredNode = node;
                canvas.style.cursor = 'pointer';
                break;
            }
        }

        if (!hoveredNode) {
            canvas.style.cursor = 'default';
        }
    });

    // Click handler
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        let clicked = false;
        for (let node of nodes) {
            if (isPointInNode(x, y, node)) {
                if (selectedNode && selectedNode.id === node.id) {
                    selectedNode = null;
                } else {
                    selectedNode = node;
                }
                clicked = true;
                break;
            }
        }

        if (!clicked) {
            selectedNode = null;
        }
    });

    // Start animation
    draw();
};
