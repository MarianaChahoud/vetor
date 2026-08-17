const prompt = require('prompt-sync')();

let vetor = [10, 25, 17, 24, 23, 34];


let inicio = 0;
let fim = vetor.length - 1;


while (inicio < fim) {
    let temp = vetor[inicio];   
    vetor[inicio] = vetor[fim]; 
    vetor[fim] = temp;          

    inicio = inicio + 1;       
    fim = fim - 1;             
}

console.log("Vetor invertido:", vetor);
