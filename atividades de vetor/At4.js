const prompt = require('prompt-sync')();
 let temperatura = [22, 18, 31, 15, 27, 24, 29];

 let maior = temperatura [0];
 let menor = temperatura [0];

 for( let i =1; i< temperatura.length ; i ++){
    if(temperatura[i] > maior){
        maior = temperatura[i]
    }
    if(temperatura[i] > menor){
        menor = temperatura[i]
    }
 }
 console.log('A menor temperatura é: ' + menor)
 console.log('A maior temperatura é: '+ maior)
