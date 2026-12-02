# CineMundo — Portal de Cinema

## Sobre o projeto

O **CineMundo** é um portal de cinema desenvolvido como projeto individual para a disciplina de Desenvolvimento Web.

A proposta é criar um espaço simples e organizado para reunir informações relacionadas ao cinema, apresentando filmes, notícias e informações sobre o próprio portal.

O projeto utiliza **HTML, CSS e JavaScript**, aplicando conceitos de estrutura semântica, organização de conteúdo, identidade visual, responsividade e interatividade.

---

## Tema e justificativa

O tema escolhido foi **cinema**, por ser um assunto amplo que permite trabalhar diferentes tipos de conteúdo em um mesmo portal, como filmes, notícias e informações relacionadas ao universo cinematográfico.

A escolha também possibilita desenvolver uma interface visual com imagens, cards, destaques e diferentes seções, permitindo aplicar conceitos de HTML semântico, CSS, Flexbox e JavaScript.

---

## Público-alvo

O CineMundo é destinado principalmente a:

- Pessoas interessadas em cinema;
- Estudantes e jovens que gostam de filmes;
- Pessoas que procuram informações sobre filmes;
- Usuários que desejam conhecer diferentes notícias do cinema.

---

## Objetivos do projeto

### Objetivo geral

Desenvolver um portal web sobre cinema utilizando HTML, CSS e JavaScript, aplicando conceitos de estrutura semântica, organização de conteúdo, identidade visual, responsividade e manipulação do DOM.

### Objetivos específicos

- Criar uma estrutura de navegação entre diferentes páginas;
- Apresentar filmes de forma organizada;
- Criar uma seção de notícias sobre cinema;
- Desenvolver uma página de contato;
- Utilizar HTML semântico;
- Aplicar CSS para criar uma identidade visual consistente;
- Utilizar Flexbox na construção dos layouts;
- Adaptar o portal para diferentes tamanhos de tela;
- Implementar funcionalidades interativas com JavaScript.

---

# Mapa de páginas

O portal possui quatro páginas principais:

```text
CineMundo
│
├── Início (index.html)
├── Filmes (filmes.html)
├── Notícias (noticias.html)
└── Contato (contato.html)
```

### Página inicial

**Arquivo:** `index.html`

Apresenta o portal e funciona como ponto de entrada para o usuário.

### Página de filmes

**Arquivo:** `filmes.html`

Apresenta filmes organizados em cards, contendo informações e imagens.

### Página de notícias

**Arquivo:** `noticias.html`

Apresenta notícias relacionadas ao cinema, organizadas em artigos.

### Página de contato

**Arquivo:** `contato.html`

Apresenta informações de contato e um formulário para preenchimento de nome, e-mail, assunto e mensagem.

---

# Tecnologias utilizadas

O projeto utiliza:

- **HTML5:** estruturação e organização do conteúdo;
- **CSS3:** estilização, identidade visual e responsividade;
- **JavaScript:** interatividade, manipulação do DOM, eventos e validação de formulários.

---

# HTML semântico

O projeto utiliza elementos semânticos do HTML5 para organizar o conteúdo e melhorar a estrutura das páginas.

Entre os elementos utilizados estão:

- `<header>`
- `<nav>`
- `<main>`
- `<section>`
- `<article>`
- `<footer>`

---

# Identidade visual

O CineMundo utiliza uma identidade visual baseada em uma temática cinematográfica, com fundo escuro e cores de destaque em tons de amarelo e dourado.

A identidade visual é mantida nas diferentes páginas por meio de:

- Mesma paleta de cores;
- Mesma tipografia;
- Cabeçalho padronizado;
- Menu de navegação consistente;
- Cards com o mesmo estilo;
- Botões padronizados;
- Rodapé compartilhado.

---

# Organização dos arquivos

```text
portal-cinema/
│
├── index.html
├── filmes.html
├── noticias.html
├── contato.html
│
├── css/
│   ├── reset.css
│   ├── global.css
│   ├── home.css
│   ├── filmes.css
│   ├── noticias.css
│   └── contato.css
│
├── js/
│   ├── eventos.js
│   ├── filtro.js
│   └── validacao.js
│
├── img/
│
└── README.md
```

### Organização dos arquivos CSS

- `reset.css` — reseta estilos padrão do navegador.
- `global.css` — contém estilos compartilhados entre as páginas.
- `home.css` — estilos específicos da página inicial.
- `filmes.css` — estilos específicos da página de filmes.
- `noticias.css` — estilos específicos da página de notícias.
- `contato.css` — estilos específicos da página de contato.

### Organização dos arquivos JavaScript

- `eventos.js` — controla a alteração entre os temas claro e escuro.
- `filtro.js` — realiza a pesquisa e filtragem dos filmes.
- `validacao.js` — valida os dados preenchidos no formulário de contato.

Os arquivos JavaScript são externos e vinculados às páginas HTML correspondentes.

---

# Layout e Flexbox

O projeto utiliza **Flexbox** para construir e organizar diferentes partes da interface, como cabeçalho, menu de navegação, cards, notícias, seção de contato e rodapé.

---

# Responsividade

O CineMundo foi desenvolvido pensando em diferentes tamanhos de tela.

Foram utilizadas media queries no CSS para adaptar o layout para computadores, tablets e smartphones.

Entre as adaptações estão:

- Reorganização do cabeçalho;
- Ajustes no menu de navegação;
- Alteração da disposição dos cards;
- Reorganização das notícias;
- Ajuste dos tamanhos das imagens;
- Adaptação do formulário de contato.

---

# Navegação

As páginas possuem um menu de navegação que permite acessar as diferentes áreas do portal.

- Início → `index.html`
- Filmes → `filmes.html`
- Notícias → `noticias.html`
- Contato → `contato.html`

---

# Funcionalidades com JavaScript

Nesta etapa, foram implementadas três funcionalidades utilizando JavaScript, com manipulação do DOM e tratamento de eventos.

## 1. Alteração de tema

**Arquivo JavaScript:** `js/eventos.js`

**Páginas:** Todas as páginas do portal.

Foi desenvolvido um botão que permite alternar entre o tema claro e o tema escuro.

O JavaScript utiliza:

- `document.createElement()` para criar o botão;
- `appendChild()` para adicionar o botão à página;
- `addEventListener()` para detectar o clique;
- `classList.toggle()` para alternar a classe do tema;
- `localStorage` para salvar a preferência do usuário.

Dessa forma, a escolha do tema permanece salva mesmo quando a página é atualizada.

**Como testar:** clicar no botão de tema localizado no canto inferior da página e verificar a alteração visual.

## 2. Pesquisa de filmes

**Arquivo JavaScript:** `js/filtro.js`

**Página:** `filmes.html`.

Foi implementado um campo de pesquisa que permite procurar filmes pelo nome ou por informações presentes nos cards.

O filtro funciona enquanto o usuário digita, sem precisar atualizar a página.

O JavaScript utiliza:

- `querySelector()` e `querySelectorAll()` para selecionar os elementos;
- `addEventListener("input")` para detectar a digitação;
- `toLowerCase()` para ignorar diferenças entre letras maiúsculas e minúsculas;
- `includes()` para verificar se o conteúdo corresponde à pesquisa;
- A propriedade `hidden` para ocultar os filmes que não correspondem ao termo pesquisado.

Também foi adicionada uma mensagem para informar quando nenhum filme é encontrado.

**Como testar:** acessar a página de filmes, digitar parte do nome de um filme e verificar os resultados. Também é possível pesquisar um termo que não existe para testar a mensagem de nenhum resultado.

## 3. Validação do formulário de contato

**Arquivo JavaScript:** `js/validacao.js`

**Página:** `contato.html`.

Foi implementada uma validação para verificar os dados preenchidos pelo usuário antes de apresentar a confirmação.

O JavaScript verifica:

- Se o nome possui pelo menos três caracteres;
- Se o e-mail possui um formato válido;
- Se a mensagem foi preenchida.

Quando algum campo está incorreto, uma mensagem de erro aparece próximo ao respectivo campo.

Quando todos os dados estão corretos, o formulário apresenta uma mensagem de sucesso e limpa os campos preenchidos.

O JavaScript utiliza:

- `addEventListener("submit")` para detectar o envio;
- `preventDefault()` para impedir o envio padrão do formulário;
- `trim()` para remover espaços desnecessários;
- Expressão regular para verificar o formato do e-mail;
- `textContent` para apresentar mensagens;
- `reset()` para limpar o formulário após a validação.

**Como testar:** acessar a página de contato, tentar enviar os campos vazios ou com informações inválidas e verificar os avisos. Depois, preencher os dados corretamente e verificar a mensagem de confirmação.

---

# Dificuldades e soluções

Durante a implementação das funcionalidades JavaScript, algumas dificuldades foram encontradas:

- **Integração dos arquivos JavaScript:** foi necessário organizar os arquivos em uma pasta própria e vinculá-los às páginas HTML.
- **Alteração de tema:** foi utilizada a manipulação de classes CSS e o `localStorage` para manter a preferência do usuário.
- **Pesquisa de filmes:** foi necessário selecionar os cards e comparar seus conteúdos com o texto digitado.
- **Validação do formulário:** foi necessário identificar os campos, tratar o evento de envio e apresentar mensagens de erro e confirmação.
- **Integração com CSS:** foram realizados ajustes nos estilos para garantir que as mensagens e os elementos interativos fossem exibidos corretamente.

---

# Conteúdo do portal

### Filmes

A página de filmes apresenta:

- Uma Grande Jornada;
- Além do Universo;
- Novos Caminhos;
- Um Dia Inesperado.

Cada filme possui informações e apresentação visual em cards.

### Notícias

A página de notícias apresenta conteúdos relacionados ao universo do cinema, organizados em artigos individuais.

### Contato

A página de contato possui um formulário com campos para:

- Nome;
- E-mail;
- Assunto;
- Mensagem.

---

# Publicação

O projeto será disponibilizado pelo **GitHub Pages**, permitindo acessar o CineMundo diretamente pelo navegador.

Link do projeto:

https://brunahenz.github.io/portal-cinema/

---

# Conclusão

O CineMundo foi desenvolvido como um portal de cinema utilizando HTML, CSS e JavaScript.

Além da estrutura semântica, navegação entre páginas, identidade visual consistente e responsividade, o projeto passou a contar com funcionalidades interativas.

A implementação do JavaScript permitiu adicionar alteração de tema, pesquisa de filmes e validação do formulário de contato, tornando o portal mais dinâmico e melhorando a experiência do usuário.