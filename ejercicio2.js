const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const numeroAleatorio = Math.floor(Math.random() * 30);
console.log(`El número sorteado es: ${numeroAleatorio}`);


