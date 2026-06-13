/* ==========================================================================
   MENU.JS
   Controla a abertura/fechamento do menu mobile (hambúrguer) e
   fecha o menu automaticamente após o clique em um link (UX mobile).
   ========================================================================== */

(function () {
    'use strict';

    document.addEventListener('DOMContentLoaded', function () {
        var toggle = document.getElementById('menu-toggle');
        var nav = document.getElementById('nav');

        // Se algum dos elementos não existir, aborta silenciosamente.
        if (!toggle || !nav) {
            return;
        }

        // ------------------------- TOGGLE DO MENU ----------------------------
        toggle.addEventListener('click', function () {
            var isOpen = nav.classList.toggle('is-open');
            toggle.classList.toggle('is-active', isOpen);
            toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            toggle.setAttribute('aria-label', isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação');

            // Trava o scroll do body quando o menu mobile está aberto
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        // ------------------------- FECHAR AO CLICAR EM LINK ------------------
        // Em mobile, ao clicar em um link do menu, queremos fechá-lo
        // e também ativar a navegação suave (CSS scroll-behavior já cuida disso).
        var navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (nav.classList.contains('is-open')) {
                    closeMenu();
                }
            });
        });

        // ------------------------- FECHAR AO REDIMENSIONAR --------------------
        // Se o usuário redimensionar para desktop com o menu aberto,
        // garantimos que o estado visual não persista.
        var resizeTimer;
        window.addEventListener('resize', function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                if (window.innerWidth > 768 && nav.classList.contains('is-open')) {
                    closeMenu();
                }
            }, 150);
        });

        // ------------------------- FECHAR COM ESC -----------------------------
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('is-open')) {
                closeMenu();
                toggle.focus();
            }
        });

        /**
         * Fecha o menu mobile e restaura o estado do botão hambúrguer.
         */
        function closeMenu() {
            nav.classList.remove('is-open');
            toggle.classList.remove('is-active');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Abrir menu de navegação');
            document.body.style.overflow = '';
        }
    });
})();
