const estudante = {
    nome: "Jeferson",
    idade: 21,
    cpf: "4232423",
    turma: "JavaScript",
    bolsitas: true,
    telefones: ["55119999999", "55112443455"],
    media: 7.5,
    estaAprovado: function (mediaBase) {
        return this.media >= mediaBase ? true : false
    }
};


console.log(estudante.estaAprovado(6));

