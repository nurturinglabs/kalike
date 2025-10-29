/**
 * Float or Sink Tester Demo
 * Interactive simulation to test what floats and what sinks
 */

let floatCanvas = null;
let floatCtx = null;
let floatAnimationFrame = null;
let selectedObject = null;
let waterLevel = 400;
let objects = [];
let testResults = {};

const testObjects = [
    { id: 'nail', name: 'Iron Nail', emoji: '📌', floats: false, size: 30 },
    { id: 'wood', name: 'Wooden Block', emoji: '🪵', floats: true, size: 40 },
    { id: 'bowl', name: 'Empty Bowl', emoji: '🥣', floats: true, size: 50 },
    { id: 'stone', name: 'Stone', emoji: '🪨', floats: false, size: 35 },
    { id: 'leaf', name: 'Leaf', emoji: '🍃', floats: true, size: 30 },
    { id: 'bottle', name: 'Plastic Bottle (empty)', emoji: '🍾', floats: true, size: 45 },
    { id: 'key', name: 'Metal Key', emoji: '🔑', floats: false, size: 30 },
    { id: 'ice', name: 'Ice Cube', emoji: '🧊', floats: true, size: 35 }
];

function initFloatSinkDemo() {
    const container = document.getElementById('floatsink-demo-container');

    if (container.innerHTML.trim() !== '') {
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    container.innerHTML = `
        <div class="demo-container" style="margin-top: 2rem;">
            <div style="text-align: center; margin-bottom: 2rem;">
                <h2 style="color: #667eea;">⚖️ Float or Sink Tester</h2>
                <p>Test different objects to discover what floats and what sinks!</p>
            </div>

            <div style="background: linear-gradient(135deg, #e0f7fa 0%, #b2ebf2 100%); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                <h3 style="color: #00695c; margin-top: 0;">How to Use This Demo</h3>
                <ol style="line-height: 1.8;">
                    <li>Select an object from the choices below</li>
                    <li>Click "Drop in Water" to test it</li>
                    <li>Watch what happens - does it float or sink?</li>
                    <li>Try all objects and see if you can predict what will happen!</li>
                </ol>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 350px; gap: 2rem; margin-bottom: 2rem;">
                <div>
                    <canvas id="float-canvas" width="600" height="500" style="border: 4px solid #667eea; border-radius: 12px; background: linear-gradient(180deg, #87ceeb 0%, #4fc3f7 100%); display: block; width: 100%; max-width: 600px;"></canvas>
                </div>

                <div>
                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); margin-bottom: 1rem;">
                        <h3 style="color: #667eea; margin-top: 0;">Select Object</h3>

                        <div id="object-selector" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; margin-bottom: 1rem;">
                            ${testObjects.map(obj => `
                                <button onclick="selectObject('${obj.id}')" id="btn-${obj.id}" style="background: #f0f4f8; border: 2px solid #e0e7ff; padding: 1rem; border-radius: 8px; cursor: pointer; font-size: 1.2rem; transition: all 0.3s ease;">
                                    <div>${obj.emoji}</div>
                                    <div style="font-size: 0.8rem; margin-top: 0.3rem;">${obj.name}</div>
                                </button>
                            `).join('')}
                        </div>

                        <button onclick="dropObject()" id="drop-btn" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; margin-bottom: 0.5rem;" disabled>
                            💧 Drop in Water
                        </button>

                        <button onclick="resetFloatDemo()" style="background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%); color: white; border: none; padding: 1rem; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%;">
                            🔄 Clear Water
                        </button>
                    </div>

                    <div style="background: white; padding: 1.5rem; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
                        <h3 style="color: #667eea; margin-top: 0;">Test Results</h3>
                        <div id="results-display" style="font-size: 0.9rem;">
                            <p style="color: #64748b; margin: 0;">Test objects to see results here!</p>
                        </div>
                    </div>
                </div>
            </div>

            <div style="background: linear-gradient(135deg, #fff9c4 0%, #fff59d 100%); padding: 1.5rem; border-radius: 12px; border-left: 4px solid #f9a825;">
                <h3 style="color: #f57f17; margin-top: 0;">💡 Why Things Float or Sink</h3>
                <p style="margin: 0;"><strong>Objects float when:</strong> They are less dense than water, have air trapped inside, or spread their weight over a large area.</p>
                <p style="margin: 0.5rem 0 0 0;"><strong>Objects sink when:</strong> They are denser than water and have no air to help them float.</p>
            </div>
        </div>
    `;

    floatCanvas = document.getElementById('float-canvas');
    floatCtx = floatCanvas.getContext('2d');

    animateFloatDemo();
    container.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function animateFloatDemo() {
    if (!floatCtx) return;

    const ctx = floatCtx;

    // Sky
    const skyGradient = ctx.createLinearGradient(0, 0, 0, waterLevel);
    skyGradient.addColorStop(0, '#87ceeb');
    skyGradient.addColorStop(1, '#b3e5fc');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, 600, waterLevel);

    // Water
    const waterGradient = ctx.createLinearGradient(0, waterLevel, 0, 500);
    waterGradient.addColorStop(0, 'rgba(30, 144, 255, 0.7)');
    waterGradient.addColorStop(1, 'rgba(0, 119, 182, 0.8)');
    ctx.fillStyle = waterGradient;
    ctx.fillRect(0, waterLevel, 600, 500 - waterLevel);

    // Water surface line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, waterLevel);
    ctx.lineTo(600, waterLevel);
    ctx.stroke();

    // Water label
    ctx.fillStyle = '#1e40af';
    ctx.font = 'bold 16px Inter';
    ctx.fillText('Water Surface', 20, waterLevel - 10);

    // Update and draw objects
    objects.forEach((obj, index) => {
        if (obj.dropping) {
            obj.y += obj.speed;

            // Check if reached water or final position
            if (obj.floats) {
                if (obj.y >= waterLevel - obj.size / 2) {
                    obj.y = waterLevel - obj.size / 2;
                    obj.dropping = false;
                    obj.floating = true;
                }
            } else {
                if (obj.y >= 480 - obj.size / 2) {
                    obj.y = 480 - obj.size / 2;
                    obj.dropping = false;
                    obj.sunk = true;
                }
            }
        }

        // Bob floating objects
        if (obj.floating) {
            obj.bobOffset = Math.sin(Date.now() / 500 + index) * 3;
        }

        // Draw object
        ctx.font = `${obj.size}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(obj.emoji, obj.x, obj.y + (obj.bobOffset || 0));

        // Draw label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 12px Inter';
        ctx.fillText(obj.name, obj.x, obj.y - obj.size);
    });

    floatAnimationFrame = requestAnimationFrame(animateFloatDemo);
}

function selectObject(objId) {
    selectedObject = testObjects.find(o => o.id === objId);

    // Update button styles
    testObjects.forEach(obj => {
        const btn = document.getElementById(`btn-${obj.id}`);
        if (obj.id === objId) {
            btn.style.background = '#667eea';
            btn.style.color = 'white';
            btn.style.borderColor = '#667eea';
        } else {
            btn.style.background = '#f0f4f8';
            btn.style.color = 'inherit';
            btn.style.borderColor = '#e0e7ff';
        }
    });

    document.getElementById('drop-btn').disabled = false;
}

function dropObject() {
    if (!selectedObject) return;

    const newObj = {
        ...selectedObject,
        x: 100 + objects.length * 80,
        y: 50,
        speed: 3,
        dropping: true,
        floating: false,
        sunk: false,
        bobOffset: 0
    };

    objects.push(newObj);

    // Record result
    testResults[selectedObject.id] = selectedObject.floats;

    // Update results display
    updateResultsDisplay();

    // Deselect
    selectedObject = null;
    testObjects.forEach(obj => {
        const btn = document.getElementById(`btn-${obj.id}`);
        btn.style.background = '#f0f4f8';
        btn.style.color = 'inherit';
        btn.style.borderColor = '#e0e7ff';
    });
    document.getElementById('drop-btn').disabled = true;
}

function resetFloatDemo() {
    objects = [];
    testResults = {};
    selectedObject = null;

    testObjects.forEach(obj => {
        const btn = document.getElementById(`btn-${obj.id}`);
        btn.style.background = '#f0f4f8';
        btn.style.color = 'inherit';
        btn.style.borderColor = '#e0e7ff';
    });

    document.getElementById('drop-btn').disabled = true;
    updateResultsDisplay();
}

function updateResultsDisplay() {
    const display = document.getElementById('results-display');

    if (Object.keys(testResults).length === 0) {
        display.innerHTML = '<p style="color: #64748b; margin: 0;">Test objects to see results here!</p>';
        return;
    }

    let html = '';
    for (const [id, floats] of Object.entries(testResults)) {
        const obj = testObjects.find(o => o.id === id);
        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem; background: ${floats ? '#f0fdf4' : '#fef2f2'}; border-radius: 6px; margin-bottom: 0.5rem;">
                <span>${obj.emoji} ${obj.name}</span>
                <span style="font-weight: 600; color: ${floats ? '#059669' : '#dc2626'};">
                    ${floats ? '⬆️ Floats' : '⬇️ Sinks'}
                </span>
            </div>
        `;
    }

    display.innerHTML = html;
}

// Cleanup
window.addEventListener('beforeunload', function() {
    if (floatAnimationFrame) {
        cancelAnimationFrame(floatAnimationFrame);
    }
});

console.log('⚖️ Float or Sink Tester loaded!');
