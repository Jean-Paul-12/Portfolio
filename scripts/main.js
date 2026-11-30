(function () {
    'use strict';

    /* -------------------------------------------------------
       NAV TOGGLE (mobile)
    ------------------------------------------------------- */
    var toggle = document.querySelector('.nav-toggle');
    var nav    = document.getElementById('site-nav');

    function setNav(open) {
        if (!nav || !toggle) return;
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    if (toggle) {
        toggle.addEventListener('click', function () {
            setNav(!nav.classList.contains('is-open'));
        });
    }
    if (nav) {
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setNav(false); });
        });
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setNav(false);
    });

    /* -------------------------------------------------------
       LANG SWITCHER — keep hash
    ------------------------------------------------------- */
    var alt = document.querySelector('[data-lang-alt]');
    function syncLangHref() {
        if (!alt) return;
        alt.href = alt.getAttribute('data-lang-alt') + location.hash;
    }
    syncLangHref();
    window.addEventListener('hashchange', syncLangHref);

    document.querySelectorAll('[data-set-lang]').forEach(function (link) {
        link.addEventListener('click', function () {
            try { localStorage.setItem('portfolio-lang', link.getAttribute('data-set-lang')); } catch (e) {}
        });
    });

    /* -------------------------------------------------------
       LANG BANNER
    ------------------------------------------------------- */
    var banner   = document.getElementById('lang-banner');
    var pageLang = document.documentElement.lang;
    if (banner) {
        try {
            var saved    = localStorage.getItem('portfolio-lang');
            var browser  = (navigator.language || 'es').toLowerCase();
            var suggested = browser.startsWith('en') ? 'en' : 'es';
            var want = saved || suggested;
            if (want !== pageLang && !localStorage.getItem('portfolio-lang-dismissed')) {
                banner.hidden = false;
            }
        } catch (e) {}

        var dismissBtn = banner.querySelector('[data-dismiss-lang]');
        if (dismissBtn) {
            dismissBtn.addEventListener('click', function () {
                banner.hidden = true;
                try { localStorage.setItem('portfolio-lang-dismissed', '1'); } catch (e) {}
            });
        }
    }

    /* -------------------------------------------------------
       SCROLLSPY — highlight active nav link
    ------------------------------------------------------- */
    var navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));

    if (navLinks.length && 'IntersectionObserver' in window) {
        var sectionIds = navLinks.map(function (a) { return a.getAttribute('href').slice(1); });
        var sections   = sectionIds.map(function (id) { return document.getElementById(id); }).filter(Boolean);

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    navLinks.forEach(function (a) {
                        a.classList.toggle('is-active', a.getAttribute('href') === '#' + id);
                    });
                }
            });
        }, { rootMargin: '-20% 0px -70% 0px' });

        sections.forEach(function (s) { observer.observe(s); });
    }

    /* -------------------------------------------------------
       TERMINAL agent.session — progressive type, once
    ------------------------------------------------------- */
    var log = document.getElementById('agent-log');
    if (!log) return;

    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Lines to type: array of {tokens}
    // Each token: { cls, text }
    var lines = [
        [{ cls: 'tok-ln', text: ' 1  ' }, { cls: 'tok-key', text: 'task' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'receive' }, { cls: '', text: '  ' }, { cls: 'tok-str', text: '"triage_inbound_request"' }],
        [{ cls: 'tok-ln', text: ' 2  ' }, { cls: 'tok-key', text: 'agent' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'reason' }, { cls: '', text: '   ' }, { cls: 'tok-val', text: 'context' }, { cls: '', text: '=' }, { cls: 'tok-str', text: '"classify"' }],
        [{ cls: 'tok-ln', text: ' 3  ' }, { cls: 'tok-key', text: 'tool' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'call' }, { cls: '', text: '     ' }, { cls: 'tok-val', text: 'search.docs' }, { cls: '', text: '  ' }, { cls: 'tok-muted', text: 'k=5' }],
        [{ cls: 'tok-ln', text: ' 4  ' }, { cls: 'tok-key', text: 'rag' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'query' }, { cls: '', text: '    ' }, { cls: 'tok-val', text: 'index' }, { cls: '', text: '=' }, { cls: 'tok-str', text: '"knowledge_base"' }],
        [{ cls: 'tok-ln', text: ' 5  ' }, { cls: 'tok-key', text: 'rag' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'result' }, { cls: '', text: '   ' }, { cls: 'tok-val', text: 'chunks' }, { cls: '', text: '=' }, { cls: 'tok-ok', text: '3' }, { cls: 'tok-muted', text: '  score>0.78' }],
        [{ cls: 'tok-ln', text: ' 6  ' }, { cls: 'tok-key', text: 'tool' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'call' }, { cls: '', text: '     ' }, { cls: 'tok-val', text: 'validate.schema' }],
        [{ cls: 'tok-ln', text: ' 7  ' }, { cls: 'tok-key', text: 'validate' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'ok' }, { cls: '', text: '   ' }, { cls: 'tok-ok', text: 'true' }, { cls: 'tok-muted', text: '  fields=ok' }],
        [{ cls: 'tok-ln', text: ' 8  ' }, { cls: 'tok-key', text: 'memory' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'write' }, { cls: '', text: '  ' }, { cls: 'tok-val', text: 'session' }, { cls: '', text: '=' }, { cls: 'tok-str', text: '"ctx_7f3a"' }],
        [{ cls: 'tok-ln', text: ' 9  ' }, { cls: 'tok-key', text: 'llm' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'generate' }, { cls: '', text: '  ' }, { cls: 'tok-val', text: 'model' }, { cls: '', text: '=' }, { cls: 'tok-str', text: '"gpt-4o"' }, { cls: 'tok-muted', text: '  t=0.3' }],
        [{ cls: 'tok-ln', text: '10  ' }, { cls: 'tok-key', text: 'agent' }, { cls: 'tok-muted', text: '.' }, { cls: 'tok-key', text: 'reply' }, { cls: '', text: '   ' }, { cls: 'tok-val', text: 'status' }, { cls: '', text: '=' }, { cls: 'tok-ok', text: 'ready' }, { cls: 'tok-muted', text: '  tokens=312' }],
    ];

    // Build all spans up front
    function buildLine(tokens) {
        var frag = document.createDocumentFragment();
        tokens.forEach(function (tok) {
            var span = document.createElement('span');
            if (tok.cls) span.className = tok.cls;
            span.textContent = tok.text;
            frag.appendChild(span);
        });
        var br = document.createElement('br');
        frag.appendChild(br);
        return frag;
    }

    if (reducedMotion) {
        // Show all at once
        log.textContent = '';
        lines.forEach(function (tokens) { log.appendChild(buildLine(tokens)); });
        return;
    }

    // Progressive: type full text of each line char by char
    // Build plain text per line, then render tokens on completion
    var plainLines = lines.map(function (tokens) {
        return tokens.map(function (t) { return t.text; }).join('');
    });

    log.textContent = '';

    // cursor element
    var cursorEl = document.createElement('span');
    cursorEl.className = 'session__cursor';
    cursorEl.setAttribute('aria-hidden', 'true');

    var cursorLine = document.getElementById('agent-cursor-line');
    if (cursorLine) cursorLine.appendChild(cursorEl);

    var lineIdx = 0;
    var charIdx = 0;
    var CHAR_DELAY = 28;
    var LINE_PAUSE = 180;

    function typeChar() {
        if (lineIdx >= lines.length) {
            // Done — remove cursor
            if (cursorEl.parentNode) cursorEl.parentNode.removeChild(cursorEl);
            return;
        }
        var plain = plainLines[lineIdx];
        if (charIdx < plain.length) {
            charIdx++;
            // Show partial text with correct tokens
            showPartialLine(lineIdx, charIdx);
            setTimeout(typeChar, CHAR_DELAY + Math.random() * 20);
        } else {
            // Commit full line with coloured tokens
            removePartialLine(lineIdx);
            log.appendChild(buildLine(lines[lineIdx]));
            lineIdx++;
            charIdx = 0;
            setTimeout(typeChar, LINE_PAUSE);
        }
    }

    // Keep track of the partial-text span per line
    var partialSpan = null;
    function showPartialLine(idx, len) {
        if (!partialSpan) {
            partialSpan = document.createElement('span');
            partialSpan.className = 'tok-key';
            log.appendChild(partialSpan);
        }
        partialSpan.textContent = plainLines[idx].slice(0, len);
    }
    function removePartialLine() {
        if (partialSpan && partialSpan.parentNode) {
            partialSpan.parentNode.removeChild(partialSpan);
        }
        partialSpan = null;
    }

    typeChar();

})();
