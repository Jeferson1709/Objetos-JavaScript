const estudante = {
    nome: "Jeferson",
    idade: 21,
    cpf: "4232423",
    turma: "JavaScript",
    bolsitas: true,
    telefones: ["55119999999", "55112443455"],
    enderecos: [{
        rua: "Rua Paulista Alves",
        numero: 123,
        complemento: "casa 24",
    }, {
        rua: "Rua Pedro Carlos",
        numero: 132,
        complemento: null,
    }
    ]
};

const chavesObjetos = Object.keys(estudante);
console.log(chavesObjetos);

// const teste = Object.values(estudante);

// const teste1 =  Object.entries(estudante);

// console.log(teste);
// console.log(teste1);


if (!chavesObjetos.includes('enderecos')) {
    console.error('É necessário tem um endereço cadastrado. ');
}
