const prompt = require('prompt-sync')();

let notas = [9.8, 7.5, 8.2, 6.9, 10];
let soma = 0;

for (let i = 0; i < notas.length; i ++){
    soma +=notas [i];

}

let media = soma / notas.length;
consle.log('A soma das notas é: ' + soma);
console.log('A média das notas é: ' + media); 
