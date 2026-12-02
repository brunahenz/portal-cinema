
const formulario = document.querySelector("#form-contato");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const mensagem = document.querySelector("#mensagem").value.trim();

    const erroNome = document.querySelector("#erro-nome");
    const erroEmail = document.querySelector("#erro-email");
    const erroMensagem = document.querySelector("#erro-mensagem");
    const sucesso = document.querySelector("#mensagem-sucesso");

    erroNome.textContent = "";
    erroEmail.textContent = "";
    erroMensagem.textContent = "";
    sucesso.textContent = "";
    sucesso.style.display = "none";

    let valido = true;

    if (nome.length < 3) {
        erroNome.textContent = "Digite pelo menos 3 caracteres.";
        valido = false;
    }

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formatoEmail.test(email)) {
        erroEmail.textContent = "Digite um e-mail válido.";
        valido = false;
    }

    if (mensagem.length === 0) {
        erroMensagem.textContent = "A mensagem é obrigatória.";
        valido = false;
    }

    if (valido) {
        sucesso.textContent = "🎉 Mensagem enviada com sucesso! Obrigado por entrar em contato com o CineMundo.";
        sucesso.style.display = "block";
        formulario.reset();
    }
});
