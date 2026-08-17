const prompt = require('prompt-sync')();

function bubbleSort(vetor) {
    let n = vetor.length;
    
   
    for (let i = 0; i < n - 1; i++) {
       
        for (let j = 0; j < n - 1 - i; j++) {
            
            if (vetor[j] > vetor[j + 1]) {
                let temp = vetor[j];
                vetor[j] = vetor[j + 1];
                vetor[j + 1] = temp;
            }
        }
    }
    return vetor;
}


let numeros = [42, 10, 25, 3, 17, 8];
console.log("Vetor desordenado:", numeros);

bubbleSort(numeros);
console.log("Vetor ordenado:", numeros);


