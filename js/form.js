/* ==========================================================================
   FORM.JS
   Validação e envio do formulário de contato via EmailJS.
   ========================================================================== */

(function () {
  "use strict";

  // ⚠️ Substitua pelas suas chaves do EmailJS (Account > API Keys)
  var EMAILJS_PUBLIC_KEY = "qLpPoKjJYBVACw3Eo";
  var EMAILJS_SERVICE_ID = "service_zp0vimo";
  var EMAILJS_TEMPLATE_ID = "template_2zok7pd";

  document.addEventListener("DOMContentLoaded", function () {
    // Inicializa o EmailJS
    if (window.emailjs) {
      emailjs.init(EMAILJS_PUBLIC_KEY);
    }

    var form = document.getElementById("form-contato");
    var successMsg = document.getElementById("form-success");

    if (!form) return;

    var validators = {
      nome: {
        required: true,
        minLength: 3,
        message: "Informe seu nome completo.",
      },
      email: {
        required: true,
        type: "email",
        message: "Informe um e-mail válido.",
      },
      telefone: {
        required: true,
        minLength: 8,
        message: "Informe um telefone válido.",
      },
      assunto: { required: true, message: "Selecione um assunto." },
      mensagem: {
        required: true,
        minLength: 10,
        message: "A mensagem deve ter ao menos 10 caracteres.",
      },
    };

    // ----------------------- VALIDAÇÃO INDIVIDUAL -------------------------
    Object.keys(validators).forEach(function (fieldName) {
      var input = form.elements[fieldName];
      if (!input) return;

      input.addEventListener("blur", function () {
        validateField(form, input, validators[fieldName]);
      });

      input.addEventListener("input", function () {
        if (input.closest(".form__group").classList.contains("has-error")) {
          validateField(form, input, validators[fieldName]);
        }
      });
    });

    // ----------------------- SUBMIT DO FORMULÁRIO ------------------------
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var isFormValid = true;
      var firstInvalid = null;

      Object.keys(validators).forEach(function (fieldName) {
        var input = form.elements[fieldName];
        if (!input) return;

        var valid = validateField(form, input, validators[fieldName]);
        if (!valid && isFormValid) {
          isFormValid = false;
          firstInvalid = input;
        }
      });

      if (!isFormValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var submitBtn = form.querySelector('button[type="submit"]');
      var originalBtnText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando...";

      submitForm(form)
        .then(function () {
          form.reset();
          if (successMsg) {
            successMsg.hidden = false;
            successMsg.classList.remove("form__error-msg");
            setTimeout(function () {
              successMsg.hidden = true;
            }, 6000);
          }
        })
        .catch(function (err) {
          console.error("Erro ao enviar formulário:", err);
          if (successMsg) {
            successMsg.hidden = false;
            successMsg.textContent =
              "Erro ao enviar. Tente novamente ou fale pelo WhatsApp.";
            successMsg.classList.add("form__error-msg");
            setTimeout(function () {
              successMsg.hidden = true;
              successMsg.textContent =
                "Mensagem enviada com sucesso! Em breve entraremos em contato.";
              successMsg.classList.remove("form__error-msg");
            }, 6000);
          }
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        });
    });

    // ----------------------- MÁSCARA DE TELEFONE -------------------------
    var phoneInput = form.elements["telefone"];
    if (phoneInput) {
      phoneInput.addEventListener("input", function (e) {
        var value = e.target.value.replace(/\D/g, "");
        if (value.length > 11) value = value.slice(0, 11);

        if (value.length > 6) {
          e.target.value =
            "(" +
            value.slice(0, 2) +
            ") " +
            value.slice(2, 7) +
            "-" +
            value.slice(7);
        } else if (value.length > 2) {
          e.target.value = "(" + value.slice(0, 2) + ") " + value.slice(2);
        } else if (value.length > 0) {
          e.target.value = "(" + value;
        }
      });
    }
  });

  function validateField(form, input, rules) {
    var value = (input.value || "").trim();
    var group = input.closest(".form__group");
    var errorEl = group ? group.querySelector(".form__error") : null;
    var errorMessage = "";

    if (rules.required && !value) {
      errorMessage = "Este campo é obrigatório.";
    } else if (rules.type === "email" && value && !isValidEmail(value)) {
      errorMessage = rules.message;
    } else if (rules.minLength && value && value.length < rules.minLength) {
      errorMessage = rules.message;
    }

    if (errorMessage) {
      if (group) group.classList.add("has-error");
      if (errorEl) errorEl.textContent = errorMessage;
      input.setAttribute("aria-invalid", "true");
      return false;
    }

    if (group) group.classList.remove("has-error");
    if (errorEl) errorEl.textContent = "";
    input.setAttribute("aria-invalid", "false");
    return true;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /**
   * Envia os dados via EmailJS.
   * @param {HTMLFormElement} form
   * @returns {Promise}
   */
  function submitForm(form) {
    if (!window.emailjs) {
      return Promise.reject(new Error("EmailJS não carregado."));
    }

    return emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form);
  }
})();
