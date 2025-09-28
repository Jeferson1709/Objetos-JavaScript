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

for (let chave in estudante) {

    const tipo = typeof estudante[chave]; 
    if (tipo !== 'object'  && tipo !== 'function') {
        const texto =`A chave ${chave} tem o valor ${estudante[chave]}`;
        console.log(texto); 
    }
    
}
