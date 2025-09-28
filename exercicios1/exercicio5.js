/* 5 - Crie um objeto livro com as seguintes propriedades: título, autor, ano de publicação, gênero, idade de publicação. Depois altere o gênero do livro para "Aventura". */

const livro = {
    titulo: "Memórias de Mar",
    autor: "Julia Lópes de Almeida",
    anoDePublicacao: 1899,
    idadeDePublicacao: anoAtual - 1899,
    genero: "Romance",
    avaliacao: null

}
console.log("Gênero antes da mudança ", livro.genero);

livro.genero = "Aventura";

console.log("Gênero após a mudança ", livro.genero);
