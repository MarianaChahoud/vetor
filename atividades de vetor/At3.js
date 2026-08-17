const prompt = require('prompt-sync')();

function buscar(vetor, alvo){
    for( let i = 0; i < vetor.length; i ++) {
        if (vetor === alvo){
            return i;
        }
    }
    return -1;
}
let numeros = [10, 20, 30, 40, 50];
let Valorprocurado = Number(prompt('Digite um número: '));

let posicao = buscar(numeros, valorProcurado);

if (posicao !== -1) {
    console.log(`O valor foi encontrado na posição (índice): ${posicao}`);
} else {
    console.log(`Valor não encontrado no vetor. Resultado: ${posicao}`);
}

