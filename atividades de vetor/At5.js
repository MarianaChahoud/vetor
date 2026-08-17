const prompt = require('prompt-sync')();

let vetor = [7, 8, 10, 65, 4];
let valorProcurado = Number(prompt('digite um valor: '));

let contador = 0; 

for(let i = 0 ; i < vetor.length; i++){


if(vetor[i] === vetorProcurado){
    contador = contador +1
}
    }
    console.log('O valor procurado é: ' )
