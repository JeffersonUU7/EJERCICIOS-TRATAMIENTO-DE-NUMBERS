const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Ingrese el número de la habitación: ', (input) => {
    const numeroHabitacion = parseInt(input);
    if (isNaN(numeroHabitacion) || numeroHabitacion < 1) {
        console.log('Por favor, ingrese un número válido de habitación.');
    } else {
        const piso = Math.ceil(numeroHabitacion / 10);
        console.log(`La habitación ${numeroHabitacion} está en el piso ${piso}.`);
    }
    rl.close();
});