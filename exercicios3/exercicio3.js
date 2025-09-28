/* 3 - Crie uma lista de pessoas chamada pessoas que será um array contendo objetos. Cada objeto deve representar uma pessoa e conter as seguintes propriedades:

    nome (string): nome da pessoa.
    idade (number): idade da pessoa.
    cidade (string): cidade de residência da pessoa.

Adicione pelo menos três objetos à lista pessoas com informações fictícias de diferentes pessoas.

a) Crie uma função chamada mostrarListaPessoas que aceita a lista pessoas como parâmetro e imprima no console as informações de cada pessoa na lista.

b) Adicione uma nova pessoa à lista pessoas utilizando o método push. Certifique-se de que a nova pessoa tenha informações distintas das pessoas já existentes na lista.

c) Chame a função mostrarListaPessoas para verificar se as informações, incluindo a nova pessoa, são exibidas corretamente no console.

d) Crie uma função chamada filtrarPorCidade que aceita a lista pessoas e uma string cidade como parâmetros. A função deve retornar uma nova lista contendo apenas as pessoas que residem na cidade fornecida.

Chame a função filtrarPorCidade passando a lista pessoas e uma cidade fictícia como argumentos e imprima no console o resultado obtido. */



const pessoas = [
    {
        nome: "Jeferson",
        idade: 21,
        solteiro: true,
        hobbies: ["Ler", "Praticar Esportes", "Aprender Coisas Novas"],
        endereco: {
            rua: "Av Paulista, 123",
            cidade: "São Paulo",
            estado: "São Paulo",
        },
    },
    {
        nome: "Halyna",
        idade: 19,
        solteiro: true,
        hobbies: ["Ler", "Sair com amigos", "Aprender Coisas Novas"],
        endereco: {
            rua: "Rua Domingos Alves",
            cidade: "São Paulo",
            estado: "São Paulo",
        },
    },
    {
        nome: "Pedro",
        idade: 43,
        solteiro: true,
        hobbies: ["Pescar", "Cozinhar"],
        endereco: {
            rua: "Rua Clara Frei",
            cidade: "Seabra",
            estado: "Bahia",
        },
    }
]



function mostrarInfoPessoa(pessoas) {

    pessoas.forEach((pessoa) => {

        console.log("\nInformações da Pessoa:\n");
        console.log(`Nome: ${pessoa.nome} (Tipo: ${typeof pessoa.nome})`);
        console.log(`Idade: ${pessoa.idade} anos (Tipo: ${typeof pessoa.idade})`);
        console.log(`Solteiro: ${pessoa.solteiro} (Tipo: ${typeof pessoa.solteiro})`);
        console.log(`Hobbies: ${pessoa.hobbies.join(", ")} (Tipo: ${typeof pessoa.hobbies})`);
        console.log(`Endereço: `);
        console.log(`Rua: ${pessoa.endereco.rua}`);
        console.log(`Cidade: ${pessoa.endereco.cidade}`);
        console.log(`Estado: ${pessoa.endereco.estado}\n`);
    });

}
function filtrarPorCidade(cidade) {
const lista = pessoas.filter((pessoa) => {

       return pessoa.endereco.cidade === cidade

    });
    console.log(lista);
    

}


pessoas.push({
    nome: "Maria",
    idade: 56,
    solteiro: false,
    hobbies: ["Passear", "Cozinhar", "Viajar"],
    endereco: {
        rua: "Rua Luiz De Azevedo",
        cidade: "Rio Branco",
        estado: "Acre",
    },
})

// mostrarInfoPessoa(pessoas);
filtrarPorCidade("");



    
    