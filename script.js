
        // --- Navigation Logic ---
        function transitionTo(pageId) {
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const target = document.getElementById(pageId);
            target.classList.add('active');

            if (pageId === 'curtain-page') {
                setTimeout(() => {
                    
                    document.getElementById('stage').classList.add('open');
                    startSparkles('message-card');
                }, 1000);
            }
            if (pageId === 'gallery-page') {
                startGalleryEffects();
            }
        }

        // --- Heart Particles (Shared) ---
        function createHeart(containerId) {
            const container = document.getElementById(containerId);
            if (!container) return;
            const heart = document.createElement('div');
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.bottom = '-10vh';
            heart.style.color = 'var(--accent)';
            heart.innerHTML = '❤️';
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.style.animation = `floatHeart ${Math.random() * 3 + 3}s linear forwards`;
            container.appendChild(heart);
            setTimeout(() => heart.remove(), 6000);
        }

        setInterval(() => createHeart('particle-container'), 300);
        setInterval(() => createHeart('slider-particles'), 400);

        // --- Slider Logic ---
        function nextStep(step) {
            document.querySelectorAll('.step-content').forEach(s => s.classList.remove('active'));
            document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
            document.getElementById(`step-${step}`).classList.add('active');
            document.getElementById(`dot-${step}`).classList.add('active');
        }

        function finishSlider() {
            transitionTo('celebration-page');
        }

        // --- Celebration Flow ---
        let celebStep = 1;
        function celebFlow() {
            const btn = document.getElementById('celeb-master-btn');
            const hint = document.getElementById('celeb-hint');
            const page = document.getElementById('celebration-page');
            const lights = document.getElementById('fairy-lights-container');

            if (celebStep === 1) {
                page.classList.add('bright');
                lights.style.opacity = '1';
                hint.innerText = "Music makes it better...";
                btn.innerText = "🎵 Play Music";
                celebStep = 2;
            } else if (celebStep === 2) {
                const audio = document.getElementById('birthday-audio');
                audio.play().catch(() => { });
                hint.innerText = "Let the colors fly!";
                btn.innerText = "🎈 Fly Balloons";
                celebStep = 3;
            } else if (celebStep === 3) {
                spawnBalloons(document.body);
                hint.innerText = "Almost there...";
                btn.innerText = "✨ Show The Message";
                celebStep = 4;
            } else {
                transitionTo('curtain-page');
            }
        }

        // --- Realistic Balloons Logic ---
        function spawnBalloons(targetContainer) {
            const colorGradients = [
                ['#ff2d55', '#800020'], ['#74b9ff', '#0984e3'],
                ['#55efc4', '#00b894'], ['#ffeaa7', '#fdcb6e'],
                ['#a29bfe', '#6c5ce7'], ['#ff9ff3', '#f368e0']
            ];

            const interval = setInterval(() => {
                const b = document.createElement('div');
                const shine = document.createElement('div');
                b.classList.add('balloon');
                shine.classList.add('balloon-shine');
                const gradient = colorGradients[Math.floor(Math.random() * colorGradients.length)];
                b.style.left = Math.random() * 95 + 'vw';
                b.style.background = `radial-gradient(circle at 70% 30%, ${gradient[0]}, ${gradient[1]})`;
                b.style.boxShadow = `inset -10px -10px 20px rgba(0,0,0,0.3), 0 10px 30px rgba(0,0,0,0.2)`;
                b.appendChild(shine);
                targetContainer.appendChild(b);
                setTimeout(() => b.remove(), 8000);
            }, 400);
            setTimeout(() => clearInterval(interval), 6000);
        }

        // --- Gallery Special Effects ---
        function startGalleryEffects() {
            const container = document.getElementById('gallery-bg-elements');
            // Spawn continuous balloons in background of gallery
            setInterval(() => {
                if (document.getElementById('gallery-page').classList.contains('active')) {
                    spawnBalloons(container);
                }
            }, 8000);

            // Random sparkles in gallery
            setInterval(() => {
                if (document.getElementById('gallery-page').classList.contains('active')) {
                    const s = document.createElement('div');
                    s.classList.add('gallery-sparkle');
                    s.style.width = s.style.height = (Math.random() * 6 + 2) + 'px';
                    s.style.top = Math.random() * 100 + '%';
                    s.style.left = Math.random() * 100 + '%';
                    container.appendChild(s);
                    setTimeout(() => s.remove(), 2000);
                }
            }, 200);
        }

        function startSparkles(targetId) {
            const card = document.getElementById(targetId);
            setInterval(() => {
                const s = document.createElement('div');
                s.classList.add('sparkle-particle');
                s.style.width = s.style.height = (Math.random() * 4 + 2) + 'px';
                s.style.top = Math.random() * 100 + '%';
                s.style.left = Math.random() * 100 + '%';
                card.appendChild(s);
                setTimeout(() => s.remove(), 1000);
            }, 50);
        }

        function initFairyLights() {
            const container = document.getElementById('fairy-lights-container');
            const path = document.getElementById('wire-path');
            const pathLength = path.getTotalLength();
            const bulbCount = 25;
            for (let i = 0; i <= bulbCount; i++) {
                const distance = (i / bulbCount) * pathLength;
                const point = path.getPointAtLength(distance);
                const bulb = document.createElement('div');
                bulb.classList.add('bulb-teardrop');
                bulb.style.left = `${(point.x / 1000) * 100}%`;
                bulb.style.top = `${point.y}px`;
                bulb.style.setProperty('--d', `${0.5 + Math.random() * 2}s`);
                container.appendChild(bulb);
            }
        }

        window.onload = () => {
            initFairyLights();
        };

        // =====================================================================
        // BIRTHDAY CAKE CELEBRATION (added) — all names start with "vc" / "VC"
        // =====================================================================
        const VC = {
            started: false, domBuilt: false, ready: false, blown: false, leaving: false,
            timers: [], heartTimer: null, showerTimer: null
        };
        // cake geometry (px, inside the 360 x 330 cake canvas)
        const VC_CX = 180, VC_YT = 88, VC_RX = 120, VC_RY = 24;

        const VC_STRAW =
            '<svg viewBox="0 0 32 36" aria-hidden="true">' +
            '<path d="M16 35C7 30 1 20 3 12C4.6 6.6 11 5.5 16 8.5C21 5.5 27.4 6.6 29 12C31 20 25 30 16 35Z" fill="url(#vcStraw)"/>' +
            '<g fill="#ffe9a8" opacity=".9"><ellipse cx="11" cy="15" rx="1" ry="1.5"/><ellipse cx="19" cy="14" rx="1" ry="1.5"/>' +
            '<ellipse cx="15" cy="20" rx="1" ry="1.5"/><ellipse cx="9" cy="22" rx="1" ry="1.5"/><ellipse cx="22" cy="22" rx="1" ry="1.5"/>' +
            '<ellipse cx="16" cy="28" rx="1" ry="1.4"/></g>' +
            '<path d="M16 10L9.5 4.5L14.4 6.4L16 1.5L17.6 6.4L22.5 4.5Z" fill="#2f9e4f"/>' +
            '<ellipse cx="10.5" cy="14" rx="2.6" ry="5" fill="#fff" opacity=".28" transform="rotate(20 10.5 14)"/></svg>';

        const VC_SWIRL =
            '<svg viewBox="0 0 32 30" aria-hidden="true">' +
            '<path d="M3 27C3 21 8 19 16 19S29 21 29 27Z" fill="url(#vcCream)"/>' +
            '<path d="M6 20C6 15 10 13.5 16 13.5S26 15 26 20C22 18.6 10 18.6 6 20Z" fill="url(#vcCream)"/>' +
            '<path d="M10 14C10 10 13 8.5 16 8.5S22 10 22 14C19 12.8 13 12.8 10 14Z" fill="url(#vcCream)"/>' +
            '<path d="M13 9C13 6 15 4.5 16.5 1C17.5 4 19 6 19 9Z" fill="url(#vcCream)"/>' +
            '<g fill="none" stroke="#e3a9b9" stroke-width=".8" stroke-linecap="round"><path d="M6 24C12 22 20 22 26 24"/>' +
            '<path d="M9 17C13 15.8 19 15.8 23 17"/><path d="M12 11.5C14.5 10.8 17.5 10.8 20 11.5"/></g></svg>';

        function vcLater(fn, ms) {
            const t = setTimeout(fn, ms);
            VC.timers.push(t);
            return t;
        }

        function vcMake(cls, css, html) {
            const e = document.createElement('div');
            e.className = cls;
            if (css) e.style.cssText = css;
            if (html) e.innerHTML = html;
            return e;
        }

        // Scale the whole cake so it never overflows the screen
        function vcFit() {
            const box = document.getElementById('vc-cake-box');
            if (!box) return;
            const s = Math.max(0.45, Math.min(1.35, (window.innerWidth - 28) / 360, (window.innerHeight * 0.58) / 370));
            box.style.setProperty('--vc-s', s);
            box.style.width = (360 * s) + 'px';
            box.style.height = (370 * s) + 'px';
        }

        // Generate drips, decorations, candles and sparkles once
        function vcBuildCake() {
            if (VC.domBuilt) return;
            VC.domBuilt = true;
            const cake = document.getElementById('vc-cake');
            const add = (el) => cake.appendChild(el);

            // gold pearls along the bottom edge
            for (let i = 0, x = -112; x <= 112; x += 14, i++) {
                const u = x / VC_RX;
                const y = 268 + VC_RY * Math.sqrt(1 - u * u) - 6;
                add(vcMake('vc-deco vc-pearl', `left:${VC_CX + x - 3.5}px;top:${y - 3.5}px;--i:${i};`));
            }

            // chocolate drips hanging from the icing cap
            const dripX = [-108, -90, -72, -54, -36, -18, 0, 18, 36, 54, 72, 90, 108];
            const dripLen = [20, 44, 26, 58, 22, 40, 30, 52, 24, 46, 28, 38, 18];
            dripX.forEach((x, i) => {
                const u = x / VC_RX;
                const edge = (VC_YT + 16) + VC_RY * Math.sqrt(1 - u * u);
                const w = 11 + (i % 3) * 3;
                add(vcMake('vc-drip', `left:${VC_CX + x - w / 2}px;top:${edge - 6}px;width:${w}px;height:${dripLen[i] + 6}px;--i:${i};`));
            });

            // curls, strawberries and cream swirls around the rim (back row first, front row last)
            const back = [[200, 'curl'], [232, 'curl'], [270, 'swirl'], [308, 'curl'], [340, 'curl']];
            const front = [[22, 'straw'], [61, 'swirl'], [90, 'straw'], [119, 'swirl'], [158, 'straw']];
            let di = 0;
            const place = (deg, type, isFront) => {
                const t = deg * Math.PI / 180, rf = isFront ? 0.9 : 0.8;
                const x = VC_CX + VC_RX * rf * Math.cos(t);
                const y = VC_YT + VC_RY * rf * Math.sin(t);
                let w, h, html, top;
                if (type === 'straw') { w = 26; h = 29; html = VC_STRAW; top = y - h; }
                else if (type === 'swirl') { w = 30; h = 28; html = VC_SWIRL; top = y - h; }
                else {
                    w = 40; h = 13; top = y - h / 2;
                    html = `<i class="vc-curl" style="--vc-rot:${Math.round(Math.random() * 50 - 25)}deg"></i>`;
                }
                add(vcMake('vc-deco ' + (isFront ? 'vc-deco-f' : 'vc-deco-b'),
                    `left:${x - w / 2}px;top:${top}px;width:${w}px;height:${h}px;--i:${di++};`, html));
            };
            back.forEach(([d, t]) => place(d, t, false));
            front.forEach(([d, t]) => place(d, t, true));

            // tiny sprinkles on the top face
            const sprinkleColors = ['#f6d77a', '#ff8fb1', '#ffffff'];
            for (let i = 0; i < 18; i++) {
                const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.62;
                const x = VC_CX + VC_RX * r * Math.cos(a), y = VC_YT + VC_RY * r * Math.sin(a) + 2;
                const s = 3 + Math.random() * 2;
                add(vcMake('vc-deco vc-pearl vc-sprinkle',
                    `left:${x}px;top:${y}px;width:${s}px;height:${s}px;--i:${i};background:${sprinkleColors[i % 3]};`));
            }

            // seven candles: pink, red and gold
            const colors = ['#ff7aa8', '#e0203f', '#f0c75e', '#ff7aa8', '#f0c75e', '#e0203f', '#ff7aa8'];
            const heights = [52, 60, 68, 74, 68, 60, 52];
            colors.forEach((c, i) => {
                const dx = (i - 3) * 28, u = dx / 84;
                const baseY = VC_YT - 6 + 5 * u * u;
                add(vcMake('vc-candle',
                    `left:${VC_CX + dx - 4.5}px;top:${baseY - heights[i]}px;height:${heights[i]}px;--vc-cc:${c};--i:${i};--vc-fd:${(0.15 + Math.random() * 0.12).toFixed(2)}s;`,
                    '<i class="vc-wick"></i><i class="vc-flame"></i>'));
            });

            // golden twinkles around the finished cake
            for (let i = 0; i < 12; i++) {
                add(vcMake('vc-twinkle',
                    `left:${Math.random() * 380 - 10}px;top:${Math.random() * 300 - 30}px;--vc-w:${6 + Math.random() * 6}px;--vc-t:${(2 + Math.random() * 2).toFixed(1)}s;--vc-d:${(Math.random() * 3).toFixed(1)}s;`));
            }

            // click / keyboard on the cake (added once)
            const box = document.getElementById('vc-cake-box');
            box.addEventListener('click', vcBlow);
            box.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); vcBlow(); }
            });
        }

        // Entry point: called by the "Let's Celebrate Your Special Day" button
        function startCakeCelebration() {
            if (VC.started) return;
            VC.started = true;
            vcBuildCake();
            vcFit();
            transitionTo('cake-page');
            VC.heartTimer = setInterval(() => createHeart('vc-heart-layer'), 650);
            vcLater(vcRunBuild, 1300);
        }

        // The step-by-step cake construction
        function vcRunBuild() {
            const cake = document.getElementById('vc-cake');
            const steps = [
                [0, 'vc-s-plate'],                  // plate + shadow
                [700, 'vc-s-s1'],                   // sponge layer 1
                [1450, 'vc-s-s2'],                  // sponge layer 2
                [2200, 'vc-s-s3'],                  // sponge layer 3 + top
                [3000, 'vc-s-c1'],                  // cream between layers
                [3500, 'vc-s-c2'],
                [4300, 'vc-iced'],                  // glossy chocolate icing
                [5700, 'vc-s-cap vc-s-drips'],      // ganache + drips
                [7200, 'vc-s-decor'],               // curls, strawberries, swirls, pearls
                [9200, 'vc-s-candles'],             // candles descend
                [10600, 'vc-lit']                   // flames ignite
            ];
            steps.forEach(([t, cls]) => vcLater(() => cls.split(' ').forEach(c => cake.classList.add(c)), t));
            vcLater(() => document.getElementById('vc-ambient').classList.add('vc-on'), 10600);
            vcLater(vcBuildDone, 11800);
        }

        function vcBuildDone() {
            VC.ready = true;
            document.getElementById('vc-cake-box').classList.add('vc-ready');
            document.getElementById('vc-msg-wrap').classList.add('vc-show');
            vcLater(() => {
                if (!VC.blown) document.getElementById('vc-hint').classList.add('vc-show');
            }, 4600);
        }

        // Blow out the candles (only ever once)
        function vcBlow() {
            if (!VC.ready || VC.blown) return;
            VC.blown = true;
            const cake = document.getElementById('vc-cake');
            cake.classList.add('vc-out');
            document.getElementById('vc-cake-box').classList.remove('vc-ready');
            document.getElementById('vc-hint').classList.remove('vc-show');
            document.getElementById('vc-ambient').classList.remove('vc-on');
            vcSmoke();
            vcLater(vcShower, 900);
            vcLater(() => {
                const w = document.getElementById('vc-wish-wrap');
                w.classList.add('vc-show');
                // wait for the box to finish expanding, then bring the wish into view
                vcLater(() => w.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 1500);
            }, 1800);
            vcLater(() => {
                const n = document.getElementById('vc-next-wrap');
                n.classList.add('vc-show');
                n.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 8200);
        }

        function vcSmoke() {
            document.querySelectorAll('#vc-cake .vc-candle').forEach((c, i) => {
                for (let k = 0; k < 3; k++) {
                    const s = document.createElement('span');
                    s.className = 'vc-smoke';
                    s.style.setProperty('--vc-dx', (Math.random() * 34 - 17) + 'px');
                    s.style.animationDelay = (0.3 + i * 0.08 + k * 0.32) + 's';
                    s.addEventListener('animationend', () => s.remove());
                    c.appendChild(s);
                }
            });
        }

        // Romantic flower shower
        function vcShower() {
            const layer = document.getElementById('vc-flower-layer');
            for (let i = 0; i < 18; i++) vcDrop(layer);
            let ticks = 0;
            VC.showerTimer = setInterval(() => {
                vcDrop(layer); vcDrop(layer);
                if (++ticks >= 60) { clearInterval(VC.showerTimer); VC.showerTimer = null; }
            }, 110);
        }

        function vcDrop(layer) {
            const petalColors = [['#ff2d55', '#b0102f'], ['#ff8fb1', '#ff5d8f'], ['#ffc2d4', '#ff9bb8'], ['#c9184a', '#800f2f']];
            const r = Math.random();
            const outer = document.createElement('span');
            const inner = document.createElement('span');
            outer.className = 'vc-fall';
            inner.className = 'vc-fall-in';
            let size;
            if (r < 0.5) {
                size = 10 + Math.random() * 14;
                const c = petalColors[Math.floor(Math.random() * petalColors.length)];
                inner.classList.add('vc-petal');
                inner.style.setProperty('--vc-c1', c[0]);
                inner.style.setProperty('--vc-c2', c[1]);
            } else if (r < 0.93) {
                size = 18 + Math.random() * 16;
                inner.classList.add('vc-bloom');
                inner.textContent = r < 0.72 ? '🌹' : (r < 0.85 ? '🌸' : '🌺');
            } else {
                size = 10 + Math.random() * 10;
                inner.classList.add('vc-gold');
                inner.textContent = '✦';
            }
            inner.style.setProperty('--vc-sz', size + 'px');
            inner.style.setProperty('--vc-sw', (1.6 + Math.random() * 2.4) + 's');
            inner.style.setProperty('--vc-r0', (Math.random() * 120 - 60) + 'deg');
            inner.style.setProperty('--vc-r1', (Math.random() * 240 - 60) + 'deg');
            inner.style.animationDelay = (-Math.random() * 3) + 's';
            outer.style.left = (Math.random() * 104 - 2) + 'vw';
            outer.style.animationDuration = (5.5 + Math.random() * 4.5) + 's';
            outer.style.animationDelay = (Math.random() * 0.5) + 's';
            outer.style.setProperty('--vc-drift', (Math.random() * 160 - 80) + 'px');
            outer.addEventListener('animationend', (e) => { if (e.target === outer) outer.remove(); });
            outer.appendChild(inner);
            layer.appendChild(outer);
        }

        // "YOUR SPECIAL MEMORIES" -> existing gallery
        function vcGoGallery() {
            if (VC.leaving) return;
            VC.leaving = true;
            clearInterval(VC.heartTimer);
            clearInterval(VC.showerTimer);
            VC.timers.forEach(clearTimeout);
            transitionTo('gallery-page');
            setTimeout(() => {
                document.getElementById('vc-flower-layer').innerHTML = '';
                document.getElementById('cake-page').classList.add('vc-paused');
            }, 1400);
        }

        window.addEventListener('resize', vcFit);
        window.addEventListener('orientationchange', vcFit);
    