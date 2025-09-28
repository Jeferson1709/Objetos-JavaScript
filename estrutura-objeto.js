const estudante = {
    nome: "Jeferson",
    idade: 21,
    cpf: "4232423",
    turma: "JavaScript",
};

//Acessando uma propriedade de objeto. 
console.log(estudante.nome);
//Acessando uma propriedade de objeto com templeate. 
console.log(`O nome do estudante é: ${estudante.nome}`);

console.log(`Os três primeiros números do CPF são ${estudante.cpf.substring(0, 3)}`);
