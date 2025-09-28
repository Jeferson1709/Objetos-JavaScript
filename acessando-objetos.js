const estudante = {
    nome: "Jeferson",
    idade: 21,
    cpf: "4232423",
    turma: "JavaScript",
};

estudade.nome //Jeferson

function exbiInfoEstudante(objEstudante, infoEstudante) {

    return objEstudante[infoEstudante];
}
console.log(estudante.pet);
console.log(estudante['pet']);

console.log(estudante['nome']);
console.log(estudante['cpf']);


console.log(exbiInfoEstudande(estudade, "nome"));
console.log(exbiInfoEstudande(estudade, "cpf"));
