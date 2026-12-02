
// Criar botão de alteração de tema
const botaoTema = document.createElement("button");

botaoTema.id = "alternar-tema";
botaoTema.className = "botao-tema";
document.body.appendChild(botaoTema);

// Recuperar tema salvo
const temaSalvo = localStorage.getItem("tema");

if (temaSalvo === "claro") {
    document.body.classList.add("tema-claro");
}

// Atualizar texto do botão
function atualizarBotao() {
    if (document.body.classList.contains("tema-claro")) {
        botaoTema.textContent = "Tema escuro";
    } else {
        botaoTema.textContent = "Tema claro";
    }
}

atualizarBotao();

// Evento de clique
botaoTema.addEventListener("click", function () {

    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        localStorage.setItem("tema", "claro");
    } else {
        localStorage.setItem("tema", "escuro");
    }

    atualizarBotao();
});
