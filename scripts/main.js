(function () {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.getElementById("site-nav");

    function setNav(open) {
        if (!nav || !toggle) return;
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
    }

    toggle?.addEventListener("click", function () {
        setNav(!nav.classList.contains("is-open"));
    });

    nav?.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            setNav(false);
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") setNav(false);
    });

    const alt = document.querySelector("[data-lang-alt]");
    function syncLangHref() {
        if (!alt) return;
        alt.href = alt.getAttribute("data-lang-alt") + location.hash;
    }
    syncLangHref();
    window.addEventListener("hashchange", syncLangHref);

    document.querySelectorAll("[data-set-lang]").forEach(function (link) {
        link.addEventListener("click", function () {
            try {
                localStorage.setItem("portfolio-lang", link.getAttribute("data-set-lang"));
                localStorage.removeItem("portfolio-lang-dismissed");
            } catch (error) {
                /* almacenamiento no disponible */
            }
        });
    });

    const banner = document.getElementById("lang-banner");
    const pageLang = document.documentElement.lang;
    if (banner) {
        try {
            const dismissed = localStorage.getItem("portfolio-lang-dismissed") === "1";
            const saved = localStorage.getItem("portfolio-lang");
            const browser = (navigator.language || "es").toLowerCase();
            const suggested = browser.startsWith("en") ? "en" : "es";
            const want = saved || suggested;
            if (!dismissed && want !== pageLang) banner.hidden = false;
        } catch (error) {
            /* sin sugerencia si localStorage falla */
        }

        banner.querySelector("[data-dismiss-lang]")?.addEventListener("click", function () {
            banner.hidden = true;
            try {
                localStorage.setItem("portfolio-lang-dismissed", "1");
            } catch (error) {
                /* el aviso se oculta igual */
            }
        });
    }

    const log = document.getElementById("agent-log");
    if (!log) return;
    const full = log.textContent;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cursor = document.createElement("span");
    cursor.className = "session__cursor";
    cursor.setAttribute("aria-hidden", "true");
    log.textContent = "";
    log.appendChild(cursor);

    const step = Math.max(16, Math.round(4000 / full.length));
    let index = 0;
    const timer = window.setInterval(function () {
        index += 1;
        log.textContent = full.slice(0, index);
        log.appendChild(cursor);
        if (index >= full.length) {
            window.clearInterval(timer);
            cursor.remove();
        }
    }, step);
})();
