/* ==========================================================================
   MAIN.JS
   Arquivo de inicialização principal. Importa os módulos e
   dispara funcionalidades comuns a toda a página.
   ========================================================================== */

(function () {
    'use strict';

    /**
     * Inicializa todos os módulos do site assim que o DOM estiver pronto.
     * Estratégia: pequeno dispatcher central. Cada módulo continua
     * autossuficiente, mas aqui garantimos uma ordem clara de inicialização.
     */
    document.addEventListener('DOMContentLoaded', function () {
        // 1) Ano automático no rodapé
        setCurrentYear();

        // 2) Log de inicialização (útil em desenvolvimento)
        console.info('[Cleisnai] Landing page inicializada com sucesso.');
    });

    /**
     * Define o ano corrente no elemento #year do footer.
     * Caso o elemento não exista, a função é silenciosamente ignorada.
     */
    function setCurrentYear() {
        var el = document.getElementById('year');
        if (el) {
            el.textContent = new Date().getFullYear();
        }
    }
})();
