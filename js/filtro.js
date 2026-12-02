
// Selecionar os elementos da página
const campoBusca = document.querySelector("#busca");
const filmes = document.querySelectorAll(".card-programacao-completo");
const mensagem = document.querySelector("#mensagem-resultados");

// Filtrar filmes
function filtrarFilmes() {

    const termo = campoBusca.value.toLowerCase().trim();

    let quantidadeEncontrada = 0;

    filmes.forEach(function (filme) {

        const textoFilme = filme.textContent.toLowerCase();

        const encontrou = textoFilme.includes(termo);

        filme.hidden = !encontrou;

        if (encontrou) {
            quantidadeEncontrada++;
        }

    });

    // Mostrar resultado da pesquisa
    if (quantidadeEncontrada === 0) {
        mensagem.textContent = "Nenhum filme encontrado.";
    } else {
        mensagem.textContent = quantidadeEncontrada +
            (quantidadeEncontrada === 1
                ? " filme encontrado."
                : " filmes encontrados.");
    }
}

// Executar pesquisa enquanto digita
campoBusca.addEventListener("input", filtrarFilmes);
