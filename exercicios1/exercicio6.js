/* 6 - Crie um objeto livro com as seguintes propriedades: título, autor, ano de publicação, gênero, idade de publicação. Em seguida, exclua a propriedade avaliacao do objeto livro. Depois, exiba os detalhes do livro no console, verificando se as informações atualizadas, sem a avaliação, são exibidas corretamente. */

const livro = {
    titulo: "Memórias de Mar",
    autor: "Julia Lópes de Almeida",
    anoDePublicacao: 1899,
    idadeDePublicacao : 128,
    genero: "Romance",
    avaliacao: 8.7,
}


delete   livro.avaliacao

console.log(livro);
