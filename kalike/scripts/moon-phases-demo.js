/**
 * Moon Phases Interactive Demo
 * Watch the moon change shape over 30 days
 */

function initMoonPhases() {
    const container = document.getElementById('moon-phases-container');
    if (!container) return;

    container.innerHTML = `
        <h3>🌙 Moon Phase Tracker</h3>
        <p>Watch how the moon's shape changes over 30 days!</p>

        <div style="text-align: center; margin: 1.5rem 0;">
            <canvas id="moon-canvas" width="600" height="400" style="border: 2px solid #cbd5e1; border-radius: 0.5rem; background: #0f172a;"></canvas>
        </div>

        <div style="text-align: center; margin: 1rem 0;">
            <label style="display: block; margin-bottom: 0.5rem; font-weight: 600; color: #1e3a8a;">Day of Month:</label>
            <input type="range" id="moon-slider" min="0" max="29" value="0" style="width: 80%; max-width: 500px;">
            <div id="moon-day" style="font-size: 1.2rem; font-weight: 700; color: #1e40af; margin-top: 0.5rem;">Day 1</div>
        </div>

        <div style="display: flex; gap: 1rem; justify-content: center; margin: 1rem 0; flex-wrap: wrap;">
            <button id="play-animation" style="padding: 0.75rem 2rem; background: #1e3a8a; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;">▶️ Play Animation</button>
            <button id="stop-animation" style="padding: 0.75rem 2rem; background: #64748b; color: white; border: none; border-radius: 0.5rem; cursor: pointer; font-weight: 600;" disabled>⏸️ Stop</button>
        </div>

        <div id="moon-phase-info" style="padding: 1rem; background: #dbeafe; border-radius: 0.5rem; border-left: 4px solid #1e40af; margin-top: 1rem;">
            <strong id="phase-name">New Moon</strong>
            <p id="phase-desc" style="margin: 0.5rem 0 0 0;">The moon is between Earth and the Sun. We can't see it!</p>
        </div>
    `;

    const canvas = document.getElementById('moon-canvas');
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('moon-slider');

    let animationId = null;
    let isPlaying = false;

    const phases = [
        { day: 0, name: 'New Moon', desc: 'The moon is between Earth and the Sun. We can\'t see it!' },
        { day: 7, name: 'First Quarter', desc: 'We can see half of the moon\'s lit side.' },
        { day: 15, name: 'Full Moon', desc: 'Earth is between the moon and Sun. We see the fully lit side!' },
        { day: 22, name: 'Last Quarter', desc: 'We can see the other half of the moon\'s lit side.' },
        { day: 29, name: 'New Moon (Next Cycle)', desc: 'The cycle completes and starts again!' }
    ];

    function drawMoon(day) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Space background
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Stars
        ctx.fillStyle = 'white';
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * canvas.width;
            const y = Math.random() * canvas.height;
            const size = Math.random() * 2;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
        }

        // Moon position
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const moonRadius = 80;

        // Calculate phase (0 to 1, where 0 and 1 are new moon, 0.5 is full moon)
        const phase = day / 29;

        // Draw moon circle (always shows the "dark" side)
        ctx.fillStyle = '#4b5563';
        ctx.beginPath();
        ctx.arc(centerX, centerY, moonRadius, 0, Math.PI * 2);
        ctx.fill();

        // Draw the lit portion
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();

        if (phase < 0.5) {
            // Waxing (growing) - from new to full
            const waxPhase = phase * 2; // 0 to 1
            const offset = moonRadius * (1 - waxPhase * 2);

            ctx.arc(centerX, centerY, moonRadius, -Math.PI/2, Math.PI/2, false);
            ctx.ellipse(centerX, centerY, Math.abs(offset), moonRadius, 0, Math.PI/2, -Math.PI/2, offset > 0);
        } else {
            // Waning (shrinking) - from full to new
            const wanePhase = (phase - 0.5) * 2; // 0 to 1
            const offset = moonRadius * (wanePhase * 2 - 1);

            ctx.arc(centerX, centerY, moonRadius, Math.PI/2, -Math.PI/2, false);
            ctx.ellipse(centerX, centerY, Math.abs(offset), moonRadius, 0, -Math.PI/2, Math.PI/2, offset < 0);
        }

        ctx.fill();

        // Update phase info
        updatePhaseInfo(day);
    }

    function updatePhaseInfo(day) {
        document.getElementById('moon-day').textContent = `Day ${day + 1}`;

        // Find closest phase
        let closestPhase = phases[0];
        let minDiff = Math.abs(day - phases[0].day);

        phases.forEach(phase => {
            const diff = Math.abs(day - phase.day);
            if (diff < minDiff) {
                minDiff = diff;
                closestPhase = phase;
            }
        });

        document.getElementById('phase-name').textContent = `🌙 ${closestPhase.name}`;
        document.getElementById('phase-desc').textContent = closestPhase.desc;
    }

    function playAnimation() {
        isPlaying = true;
        document.getElementById('play-animation').disabled = true;
        document.getElementById('stop-animation').disabled = false;

        let currentDay = parseInt(slider.value);

        function animate() {
            if (!isPlaying) return;

            currentDay = (currentDay + 1) % 30;
            slider.value = currentDay;
            drawMoon(currentDay);

            animationId = setTimeout(animate, 200); // Change every 200ms
        }

        animate();
    }

    function stopAnimation() {
        isPlaying = false;
        if (animationId) {
            clearTimeout(animationId);
        }
        document.getElementById('play-animation').disabled = false;
        document.getElementById('stop-animation').disabled = true;
    }

    // Event listeners
    slider.addEventListener('input', (e) => {
        drawMoon(parseInt(e.target.value));
    });

    document.getElementById('play-animation').addEventListener('click', playAnimation);
    document.getElementById('stop-animation').addEventListener('click', stopAnimation);

    // Initial draw
    drawMoon(0);

    console.log('🌙 Moon Phases initialized');
}

// Make function globally available
window.initMoonPhases = initMoonPhases;

console.log('📜 Moon Phases demo script loaded');
