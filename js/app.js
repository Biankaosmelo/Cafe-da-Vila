//variáveis
const nome = "Bianka";
let idade = 19;
const estudante = false;
const endereco = null;

//definição de variável para mostrar no console (inspecionando)
console.log(nome);
console.log(idade);
console.log(estudante);
console.log(endereco);

//função para definir uma variável
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof estudante);
console.log(typeof endereco);

//operadores matemáticos
const soma = 10 + 5;
const subtracao = 10 - 5;
const multiplicacao = 10 * 5;
const divisao = 10 / 5;

console.log(soma, subtracao, multiplicacao, divisao);

//operadores de comparação
console.log(idade <= 18);
console.log(idade === 18); //Exatamente igual
console.log(idade !== 20); //Diferente


//Condicionais e repetições
const nota1 = 7;

if (nota1 <= 7 && nota1 < 9) {  //&& significa a porta lógica "e" (conjunção) 
    console.log("aluno aprovado");
}  else {
        console.log("Aluno em rcuperação");
}

//&& = e
//|| = ou

const nota = 10;

if (nota <= 5 || nota > 9) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

