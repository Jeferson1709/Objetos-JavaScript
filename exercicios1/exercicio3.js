/* 3 - Crie um objeto livro com as seguintes propriedades: título, autor, ano de publicação, gênero, idade de publicação. Depois, utilize colchetes para acessar diretamente as propriedades do objeto livro e imprimir no console os detalhes do livro. */


const anoAtual = new Date().getFullYear();
const livro = {
    titulo: "Memórias de Mar",
    autor: "Julia Lópes de Almeida",
    anoDePublicacao: 1899,
    genero: "Romance",
    idadeDePublicacao: anoAtual - 1899

}

const chaves = ["titulo", "autor", 'anoDePublicacao', "genero", "idadeDePublicacao"];

const detalhes = chaves.forEach((chaves) => { console.log(chaves, ": ", livro[chaves])})

