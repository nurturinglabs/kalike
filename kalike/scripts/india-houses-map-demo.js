/**
 * India Houses Map Demo
 * Explore different house types across India
 */

(function() {
    const container = document.getElementById('india-houses-map');
    if (!container) return;

    container.innerHTML = `
        <div class="map-interface">
            <h4>🗺️ Houses Across India</h4>
            <p>Click on different regions to see their traditional houses!</p>
            <div class="regions-grid">
                ${regions.map(region => `
                    <div class="region-card" onclick="showRegion('${region.id}')">
                        <div class="region-icon">${region.icon}</div>
                        <h5>${region.name}</h5>
                        <small>${region.state}</small>
                    </div>
                `).join('')}
            </div>
            <div id="region-details" class="region-details"></div>
        </div>

        <style>
            .map-interface { background: white; padding: 1.5rem; border-radius: 12px; }
            .regions-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1.5rem 0; }
            .region-card { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 1.5rem; border-radius: 8px; text-align: center; cursor: pointer; transition: all 0.3s ease; border: 2px solid transparent; }
            .region-card:hover { transform: translateY(-5px); border-color: #7c3aed; }
            .region-icon { font-size: 2.5rem; margin-bottom: 0.5rem; }
            .region-card h5 { color: #7c3aed; margin: 0.5rem 0 0.25rem 0; }
            .region-details { background: linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%); padding: 2rem; border-radius: 12px; margin-top: 1.5rem; min-height: 200px; }
        </style>
    `;
})();

const regions = [
    {
        id: 'ladakh',
        name: 'Ladakh',
        state: 'Jammu & Kashmir',
        icon: '🏔️',
        climate: 'Cold Desert',
        houseType: 'Stone houses with flat roofs',
        features: ['Thick stone walls coated with mud', 'Flat roofs for drying food', 'Ground floor for animals', 'Wooden floors and ceilings', 'Minimal or no windows on ground floor'],
        reason: 'Extreme cold temperatures (-40°C). Houses designed to retain heat and store food for winter.'
    },
    {
        id: 'kashmir',
        name: 'Kashmir Valley',
        state: 'Jammu & Kashmir',
        icon: '🏘️',
        climate: 'Cold with Heavy Snowfall',
        houseType: 'Houses with sloping roofs',
        features: ['Stone and wood construction', 'Sloping roofs (snow slides off)', 'Beautiful Khatamband wood carvings', 'Dab windows', 'Houseboats on Dal Lake'],
        reason: 'Heavy snowfall. Sloping roofs prevent snow accumulation. Wood provides insulation.'
    },
    {
        id: 'rajasthan',
        name: 'Rajasthan',
        state: 'Rajasthan',
        icon: '🏜️',
        climate: 'Hot & Dry',
        houseType: 'Thick-walled houses',
        features: ['Thick mud or stone walls', 'Small windows', 'Flat roofs for sleeping', 'Courtyards for air circulation', 'Bright colors on walls'],
        reason: 'Extreme heat (50°C). Thick walls keep interior cool. Small windows block heat.'
    },
    {
        id: 'kerala',
        name: 'Kerala',
        state: 'Kerala',
        icon: '🌴',
        climate: 'Hot & Humid with Heavy Rain',
        houseType: 'Houses with steep sloping roofs',
        features: ['Tiled sloping roofs', 'Open verandas', 'Large windows for ventilation', 'Houses on pillars (flood areas)', 'Courtyards'],
        reason: 'Heavy monsoon rainfall. Steep roofs drain water quickly. Open design for humid climate.'
    },
    {
        id: 'assam',
        name: 'Assam',
        state: 'Assam',
        icon: '🏡',
        climate: 'Heavy Rainfall & Floods',
        houseType: 'Stilt houses',
        features: ['Houses on bamboo/wooden stilts', 'Elevated 10-12 feet above ground', 'Thatched or tin roofs', 'Bamboo walls', 'Sloping roofs'],
        reason: 'Frequent floods. Stilts protect from flooding. Bamboo is locally available and lightweight.'
    },
    {
        id: 'goa',
        name: 'Goa',
        state: 'Goa',
        icon: '🏖️',
        climate: 'Coastal - Hot & Humid',
        houseType: 'Portuguese-style houses',
        features: ['Sloping tiled roofs', 'Large balconies (balcao)', 'Bright colored walls', 'Large windows', 'Courtyards'],
        reason: 'Coastal humidity and monsoons. Sloping roofs for rain. Open design for ventilation.'
    }
];

window.showRegion = function(regionId) {
    const region = regions.find(r => r.id === regionId);
    const container = document.getElementById('region-details');

    container.innerHTML = `
        <div class="region-detail-card">
            <div style="text-align: center; margin-bottom: 1.5rem;">
                <div style="font-size: 4rem;">${region.icon}</div>
                <h3 style="color: #7c3aed; margin: 0.5rem 0;">${region.name}</h3>
                <p style="color: #6b7280;">${region.state}</p>
            </div>

            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h4 style="color: #7c3aed; margin-bottom: 0.5rem;">🌡️ Climate</h4>
                <p>${region.climate}</p>
            </div>

            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h4 style="color: #7c3aed; margin-bottom: 0.5rem;">🏠 House Type</h4>
                <p>${region.houseType}</p>
            </div>

            <div style="background: white; padding: 1.5rem; border-radius: 8px; margin-bottom: 1rem;">
                <h4 style="color: #7c3aed; margin-bottom: 0.5rem;">🔨 Key Features</h4>
                <ul style="margin-left: 1.5rem;">
                    ${region.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>

            <div style="background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 1.5rem; border-radius: 8px; border-left: 4px solid #f59e0b;">
                <h4 style="color: #d97706; margin-bottom: 0.5rem;">💡 Why This Design?</h4>
                <p>${region.reason}</p>
            </div>
        </div>
    `;
};

// Show first region by default
showRegion('ladakh');
