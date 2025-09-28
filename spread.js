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

function exibirTelefones(...telefones) {
    const telefonets = [...telefones];
    console.log(telefonets);

}
exibirTelefones(estudante.telefones);

const dadosEnvio = {

    destinatario: estudante.nome,
    ...estudante.enderecos[0]

};

console.log(dadosEnvio);
