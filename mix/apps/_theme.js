(function () {
    'use strict';
    var P = {
        midnight: ['#0b1020', '#151d36', '#5b8cff', '#8b5cf6', '#e8edff', '#8f9cc4', '#2a3760', '#ffffff'],
        graphite: ['#121214', '#1f1f24', '#9a9aad', '#6f6f80', '#f1f1f3', '#a0a0ab', '#3a3a42', '#0e0e12'],
        ocean: ['#041c2c', '#0a2c42', '#22b8ff', '#0ea5e9', '#e6f7ff', '#86b6cc', '#14496b', '#03151f'],
        emerald: ['#06170f', '#0c281b', '#34d399', '#10b981', '#e7fbef', '#8bb8a0', '#1d4a34', '#04180f'],
        sunset: ['#1b0f1e', '#301624', '#fb923c', '#f43f5e', '#ffeede', '#c9a0a8', '#5a2a3c', '#2a1206'],
        violet: ['#140b2e', '#221453', '#a78bfa', '#c084fc', '#f0e9ff', '#a292cf', '#412b84', '#150929'],
        crimson: ['#17070a', '#2c0d14', '#ef4444', '#f97316', '#fdeaea', '#c49197', '#5c1a24', '#ffffff'],
        aurora: ['#04141a', '#0a2630', '#2dd4bf', '#818cf8', '#e6fbfa', '#86b5b8', '#14525e', '#04191c'],
        nord: ['#1e2430', '#2a3344', '#88c0d0', '#81a1c1', '#e5ecf4', '#94a3b8', '#3f4c66', '#101821'],
        cyber: ['#050508', '#0d1020', '#00f0ff', '#ff2bd6', '#dffcff', '#6fb3bd', '#113b46', '#03161a'],
        matrix: ['#020603', '#06160c', '#22c55e', '#84cc16', '#d7ffe3', '#6fb88a', '#0f4a22', '#04140a'],
        amethyst: ['#160a24', '#2a1a45', '#d946ef', '#a855f7', '#f3e8ff', '#b39ad6', '#4d3277', '#1c0826'],
        forest: ['#07130b', '#102a18', '#6abf4b', '#b08968', '#e9f7e6', '#93b89a', '#234a30', '#07130b'],
        volcano: ['#150707', '#2a100c', '#ff6b35', '#ffd166', '#ffece4', '#c69584', '#5c2116', '#1c0703'],
        neon: ['#06060f', '#101024', '#39ff14', '#ff00aa', '#eefcff', '#8a9bd6', '#27306e', '#04140a'],
        coffee: ['#14100c', '#241c14', '#c89b6a', '#8b5e3c', '#f3e9dc', '#b39d86', '#4a3a2a', '#17100a'],
        twilight: ['#0e0b24', '#1c1640', '#f472b6', '#818cf8', '#f1e9ff', '#a294cf', '#3b2f74', '#1a0b1f'],
        gold: ['#12100a', '#221c12', '#f5c542', '#d4a017', '#fff6dd', '#c2b089', '#4d3f22', '#1a1405'],
        mono: ['#0a0a0a', '#1a1a1a', '#fafafa', '#a3a3a3', '#fafafa', '#a3a3a3', '#3a3a3a', '#0a0a0a'],
        light: ['#eef3fb', '#ffffff', '#2563eb', '#7c3aed', '#10182b', '#5b6884', '#cbd5ea', '#ffffff'],
        paper: ['#f3ecdd', '#fffaf0', '#b45309', '#92400e', '#2a2218', '#7d6f5c', '#d6c7ab', '#ffffff'],
        mint: ['#eaf8f1', '#ffffff', '#10b981', '#059669', '#0f2a1d', '#55786a', '#b9e0cb', '#ffffff'],
        rose: ['#fbeef4', '#ffffff', '#e11d74', '#be185d', '#3a1526', '#8a5c70', '#e9c1d4', '#ffffff'],
        ice: ['#e8f4fd', '#ffffff', '#0ea5e9', '#6366f1', '#0d2238', '#5a7d99', '#b7d7ef', '#ffffff'],
        desert: ['#f4ead8', '#fffaf0', '#c2410c', '#ca8a04', '#2f2415', '#83705a', '#dcc9a8', '#ffffff'],
        sky: ['#e9f5ff', '#ffffff', '#2563eb', '#06b6d4', '#0c2238', '#5c7f9d', '#bfdcf5', '#ffffff'],
        sakura: ['#1a0f16', '#2e1a26', '#ff7eb6', '#f472b6', '#ffe9f2', '#c79aae', '#5a3346', '#2a0b18'],
        cosmos: ['#070716', '#131436', '#7c6cff', '#a78bfa', '#ebeaff', '#9a9ac9', '#2c2d6b', '#ffffff'],
        terminal: ['#000a03', '#04160a', '#33ff66', '#84cc16', '#d8ffe2', '#6fbf85', '#124622', '#02120a'],
        steel: ['#10141a', '#1e2630', '#6ea8fe', '#8b9cff', '#eef4fb', '#93a4b8', '#2f3b4c', '#0a1220'],
        rust: ['#160d08', '#2a1a10', '#e8743b', '#f59e0b', '#fff0e6', '#c29a82', '#57301c', '#1e0d05'],
        lagoon: ['#04161a', '#0c2a30', '#14e0c8', '#22d3ee', '#e2fffb', '#7fbdb8', '#155159', '#03211e'],
        peach: ['#fff1e8', '#ffffff', '#f97316', '#fb923c', '#3a1d0c', '#8a6a58', '#f2d3bf', '#ffffff'],
        lavender: ['#f1eeff', '#ffffff', '#7c5cff', '#a78bfa', '#1e1738', '#6b6494', '#d3c9f5', '#ffffff'],
        lime: ['#0d1206', '#1a2410', '#a3e635', '#84cc16', '#f2ffe0', '#a7bd7f', '#36491f', '#16200a'],
        wine: ['#170b12', '#2c1420', '#d9466f', '#e11d74', '#ffe8ef', '#c19aab', '#57283a', '#ffffff']
    };

    function rgb(hex) {
        var h = String(hex).replace('#', '');
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)];
    }

    function apply() {
        var id = 'midnight';
        try { id = new URLSearchParams(location.search).get('theme') || 'midnight'; } catch (e) { /* игнорируем */ }
        var p = P[id] || P.midnight;
        var c = rgb(p[0]);
        var light = (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) > 140;
        var root = document.documentElement.style;
        root.setProperty('--bg', p[0]);
        root.setProperty('--panel', p[1]);
        root.setProperty('--panel2', p[1]);
        root.setProperty('--border', p[6]);
        root.setProperty('--text', p[4]);
        root.setProperty('--muted', p[5]);
        root.setProperty('--accent', p[2]);
        root.setProperty('--accent2', p[3]);
        root.setProperty('--on-accent', p[7]);
        root.setProperty('--field', light ? 'rgba(0,0,0,.05)' : 'rgba(0,0,0,.28)');
        root.setProperty('--field-border', p[6]);
        root.setProperty('--shadow', 'rgba(0,0,0,.5)');
    }

    apply();
})();
