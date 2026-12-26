// Page behaviour: seat map, live news counts, project tour, day chart.
// Text shown to visitors lives in the HTML (data attributes), so the Malay page can translate it.
(function () {
    const SVG = 'http://www.w3.org/2000/svg';
    const root = document.currentScript.src.replace(/site\.js.*$/, '');
    const $ = (id) => document.getElementById(id);

    $('copyrightYear').textContent = new Date().getFullYear();

    // Full-time experience only (since May 2025); the internship is mentioned separately
    const exp = $('statExperience');
    const today = new Date();
    const total = (today.getFullYear() - 2025) * 12 + today.getMonth() - 4 + 1;
    const unit = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : '');
    exp.textContent = [
        unit(Math.floor(total / 12), exp.dataset.year, exp.dataset.years),
        unit(total % 12, exp.dataset.month, exp.dataset.months),
    ].filter(Boolean).join(' ');

    // ---------- Seat map ----------
    const map = $('map');
    const readout = $('readout');
    const stateNames = {};
    map.querySelectorAll('.states path').forEach((p) => { stateNames[p.dataset.s] = p.dataset.n; });

    let selected = null;
    let pinned = false;

    function select(path) {
        if (path === selected) return;
        if (selected) selected.classList.remove('is-on');
        selected = path;
        path.classList.add('is-on');
        path.parentNode.appendChild(path); // draw its outline above the neighbours

        const { c, n, s } = path.dataset;
        const code = document.createElement('p');
        code.className = 'readout-code';
        code.textContent = `${c} · ${stateNames[s]}`;
        const name = document.createElement('p');
        name.className = 'readout-name';
        name.textContent = n;
        const link = document.createElement('a');
        link.className = 'text-link';
        link.href = readout.dataset.base + c.replace('.', '');
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = readout.dataset.see + ' ↗';
        readout.replaceChildren(code, name, link);
    }

    fetch(root + 'data/seats.json')
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((seats) => {
            const west = map.querySelector('.map-west .seats');
            const east = map.querySelector('.map-east .seats');
            for (const seat of seats) {
                const p = document.createElementNS(SVG, 'path');
                p.setAttribute('d', seat.d);
                p.dataset.c = seat.c;
                p.dataset.n = seat.n;
                p.dataset.s = seat.s;
                // Sabah, Sarawak and Labuan are on the eastern map
                ([12, 13, 15].includes(seat.s) ? east : west).appendChild(p);
            }
            setUpSearch(seats);
            // Hovering previews a seat; a click keeps it, so the link can be reached
            map.addEventListener('pointerover', (e) => {
                if (e.pointerType === 'mouse' && !pinned && e.target.dataset.c) select(e.target);
            });
            map.addEventListener('click', (e) => {
                if (!e.target.dataset.c) { pinned = false; return; }
                pinned = !(pinned && e.target === selected);
                select(e.target);
            });
        })
        .catch(() => { readout.hidden = true; });

    // Typing a name or code does the same as pointing, for keyboards and for seats too small to tap
    const plain = (t) => t.toLowerCase().replace(/[^a-z0-9]/g, '');
    function setUpSearch(seats) {
        const form = $('seatForm');
        const input = $('seatInput');
        const items = seats.map((s) => ({ c: s.c, label: `${s.c} ${s.n}`, name: plain(s.n), code: plain(s.c) }));
        $('seatList').replaceChildren(...items.map((s) => new Option(s.label, s.label)));
        const pick = (item) => {
            pinned = true;
            select(map.querySelector(`.seats path[data-c="${item.c}"]`));
        };
        input.addEventListener('input', () => {
            const text = plain(input.value);
            const exact = items.find((s) => s.name === text || s.code + s.name === text);
            if (exact) pick(exact);
        });
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = plain(input.value);
            if (!text) return;
            const code = 'p' + text.replace(/^p/, '').padStart(3, '0');
            const item = items.find((s) => s.name === text || s.code + s.name === text || s.code === code)
                || items.find((s) => s.name.startsWith(text))
                || items.find((s) => s.name.includes(text));
            if (item) { pick(item); return; }
            const p = document.createElement('p');
            p.textContent = readout.dataset.none;
            if (selected) selected.classList.remove('is-on');
            selected = null;
            readout.replaceChildren(p);
        });
        form.hidden = false;
        select(map.querySelector('.seats path[data-c="P.107"]')); // the seat shown in the project pictures
    }

    // ---------- Live counts from SekilasJom ----------
    // The page works without them: the map keeps one colour and the line stays hidden.
    const live = $('live');
    function ago(date) {
        const min = Math.max(0, Math.round((Date.now() - date) / 60000));
        if (min < 1) return live.dataset.now;
        if (min < 60) return live.dataset.min.replace('{m}', min);
        return live.dataset.hour.replace('{h}', Math.round(min / 60));
    }
    fetch('https://iesb.com.my/sekilasjom/api/isu', { signal: AbortSignal.timeout ? AbortSignal.timeout(12000) : undefined })
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((data) => {
            const when = new Date(data.dikemas_kini);
            const max = Math.max(...Object.values(data.kiraan));
            if (!data.nasional.length || !(max > 0) || isNaN(when)) return;
            map.querySelectorAll('.states path').forEach((p) => {
                const share = Math.sqrt((data.kiraan[p.dataset.s] || 0) / max);
                p.style.setProperty('--p', Math.round(share * 100) + '%');
            });
            live.textContent = live.dataset.text.replace('{n}', data.nasional.length).replace('{t}', ago(when));
            live.hidden = false;
        })
        .catch(() => {});

    // ---------- Project tour ----------
    const tabs = [...document.querySelectorAll('#tour [role="tab"]')];
    const show = (tab, focus) => {
        tabs.forEach((t) => {
            const on = t === tab;
            t.setAttribute('aria-selected', String(on));
            t.tabIndex = on ? 0 : -1;
            $(t.getAttribute('aria-controls')).hidden = !on;
        });
        if (focus) tab.focus();
    };
    tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => show(tab));
        tab.addEventListener('keydown', (e) => {
            const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
            if (!step) return;
            e.preventDefault();
            show(tabs[(i + step + tabs.length) % tabs.length], true);
        });
    });
    show(tabs[0]);

    // ---------- Technical details ----------
    const openAll = $('openAll');
    const details = [...document.querySelectorAll('.problem details')];
    const label = () => {
        const all = details.every((d) => d.open);
        openAll.setAttribute('aria-pressed', String(all));
        openAll.textContent = all ? openAll.dataset.close : openAll.dataset.open;
    };
    openAll.hidden = false;
    openAll.addEventListener('click', () => {
        const open = !details.every((d) => d.open);
        details.forEach((d) => { d.open = open; });
        label();
    });
    details.forEach((d) => d.addEventListener('toggle', label));

    // ---------- Day chart: phones start with the main jobs ----------
    const chartMore = $('chartMore');
    chartMore.hidden = false;
    $('chart').classList.add('is-short');
    chartMore.addEventListener('click', () => {
        $('chart').classList.remove('is-short');
        chartMore.hidden = true;
    });

    // ---------- Current time on the day chart ----------
    const now = $('now');
    function tick() {
        const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
            .format(new Date()).split(':').map(Number);
        now.style.setProperty('--t', h + m / 60);
        $('chart').style.setProperty('--now', h + m / 60);
        now.firstElementChild.textContent = `${h % 12 || 12}.${String(m).padStart(2, '0')}`;
        now.hidden = false;
    }
    tick();
    setInterval(tick, 30000);

    // ---------- Navigation ----------
    const links = document.querySelectorAll('.nav-link');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            links.forEach((link) => {
                if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));

    // Block the easy ways to save the portrait
    document.querySelectorAll('.about-photo').forEach((el) => {
        el.addEventListener('contextmenu', (e) => e.preventDefault());
        el.addEventListener('dragstart', (e) => e.preventDefault());
    });
})();
