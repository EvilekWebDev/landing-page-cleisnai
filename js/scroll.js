/* ==========================================================================
   SCROLL.JS
   - Destaca o item do menu correspondente à seção visível (scroll spy).
   - Adiciona a classe "is-scrolled" ao header quando o usuário rola a página.
   - Anima elementos com [data-animate] ao entrarem no viewport (fade-in).
   - Implementação leve com IntersectionObserver (sem libs externas).
   ========================================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        initHeaderScroll();
        initScrollSpy();
        initAnimateOnScroll();
    });

    /**
     * Adiciona/remove a classe .is-scrolled no header conforme o scroll.
     * Cria uma sombra mais visível quando o usuário rola além do topo.
     */
    function initHeaderScroll() {
        var header = document.getElementById('header');
        if (!header) return;

        var scrollThreshold = 30; // pixels

        function onScroll() {
            if (window.scrollY > scrollThreshold) {
                header.classList.add('is-scrolled');
            } else {
                header.classList.remove('is-scrolled');
            }
        }

        // Estado inicial
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    /**
     * Marca o link do menu correspondente à seção atualmente visível.
     * Usa IntersectionObserver com rootMargin para ajustar o "ponto de
     * disparo" para logo abaixo do header fixo.
     */
    function initScrollSpy() {
        var sections = document.querySelectorAll('main section[id]');
        var navLinks = document.querySelectorAll('.nav__link');

        if (!sections.length || !navLinks.length) return;

        // Cria um mapa { id -> elemento <a> } para consulta rápida
        var linkByHash = {};
        navLinks.forEach(function (link) {
            var hash = link.getAttribute('href');
            if (hash && hash.startsWith('#')) {
                linkByHash[hash.slice(1)] = link;
            }
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var id = entry.target.id;
                    navLinks.forEach(function (l) { l.classList.remove('is-active'); });
                    if (linkByHash[id]) {
                        linkByHash[id].classList.add('is-active');
                    }
                }
            });
        }, {
            // Considera a seção "ativa" quando cruza 30% do topo da tela,
            // descontando a altura do header.
            rootMargin: '-30% 0px -60% 0px',
            threshold: 0
        });

        sections.forEach(function (section) {
            observer.observe(section);
        });
    }

    /**
     * Aplica a classe .is-visible a elementos com [data-animate]
     * assim que eles entram no viewport. Respeita prefers-reduced-motion
     * mostrando-os imediatamente.
     */
    function initAnimateOnScroll() {
        var elements = document.querySelectorAll('[data-animate]');
        if (!elements.length) return;

        // Se o usuário prefere reduzir movimento, mostra tudo imediatamente
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            elements.forEach(function (el) { el.classList.add('is-visible'); });
            return;
        }

        var observer = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target); // anima apenas uma vez
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(function (el) {
            observer.observe(el);
        });
    }
})();
