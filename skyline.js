// The homepage skyline: each building is a button that switches its lights on or off.
(function () {
    const heights = [190, 270, 220, 330, 250, 370, 230, 300, 200];
    const startsDark = [2, 6];
    const skyline = document.getElementById('buildings');
    const status = document.getElementById('skyline-status');

    function updateStatus() {
        const dark = skyline.querySelectorAll('[aria-pressed="false"]').length;
        status.textContent = dark === 0
            ? 'The whole city is lit. Nice work.'
            : `${dark} ${dark === 1 ? 'building is' : 'buildings are'} dark. Tap a building to switch its lights.`;
    }

    heights.forEach((height, i) => {
        const building = document.createElement('button');
        building.type = 'button';
        building.className = 'building';
        building.style.height = `${height}px`;
        building.setAttribute('aria-label', `Lights in building ${i + 1}`);
        building.setAttribute('aria-pressed', String(!startsDark.includes(i)));

        // A window row is 34px tall. A few windows stay dark so the city looks lived in.
        const windows = 3 * Math.floor((height - 4) / 34);
        for (let w = 0; w < windows; w++) {
            const pane = document.createElement('span');
            if ((w * 7 + i * 5) % 11 > 2) pane.className = 'lit';
            building.appendChild(pane);
        }

        building.addEventListener('click', () => {
            const isOn = building.getAttribute('aria-pressed') === 'true';
            building.setAttribute('aria-pressed', String(!isOn));
            updateStatus();
        });
        skyline.appendChild(building);
    });

    updateStatus();
})();
