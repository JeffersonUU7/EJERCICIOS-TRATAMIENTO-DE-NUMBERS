const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Introduce un número: ', (input) => {
    const numero = parseFloat(input);
    if (isNaN(numero)) {
        console.log('Por favor, introduce un número válido.');
    } else {
        console.log(`El cuadrado de ${numero} es ${numero ** 2}`);
        console.log(`La raíz cuadrada de ${numero} es ${Math.sqrt(numero)}`);
    }
    rl.close();
}); 