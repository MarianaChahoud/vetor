const prompt = require('prompt-sync')();


function inserir(vetor, tamanho, posicao, valor) {
    
    for (let i = tamanho; i > posicao; i--) {
        vetor[i] = vetor[i - 1];
    }
    vetor[posicao] = valor; 
}


function remover(vetor, tamanho, posicao) {
   
    for (let i = posicao; i < tamanho - 1; i++) {
        vetor[i] = vetor[i + 1];
    }
    vetor.length = tamanho - 1; 
}


let meuVetor = [10, 25, 17, 24];
let tamanho = meuVetor.length;

console.log("Vetor inicial:", meuVetor);


inserir(meuVetor, tamanho, 2, 99);
tamanho++;
console.log("Após inserir 99 no índice 2:", meuVetor);

remover(meuVetor, tamanho, 1);
tamanho--; 
console.log("Após remover o índice 1:", meuVetor);

