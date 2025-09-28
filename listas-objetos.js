const estudante = {
    nome: "Jeferson",
    idade: 21,
    cpf: "4232423",
    turma: "JavaScript",
    bolsitas: true,
    telefones: ["55119999999", "55112443455"],
    endereco: [{
        rua: "Rua Paulista Alves",
        numero: 123,
        complemento: "casa 24",
    },
    ]
};



estudante.endereco.push({
    rua: "Rua Pedro Carlos",
    numero: 132,
    complemento: null,
})

// console.log(estudante.endereco);
// console.log(estudante.endereco[0]);

const listaDeEnderecosComComplemento = estudante.endereco.filter((endereco)=> endereco.complemento);

console.log(listaDeEnderecosComComplemento);
