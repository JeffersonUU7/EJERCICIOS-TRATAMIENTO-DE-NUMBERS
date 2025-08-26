const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const precios = [30, 52, 35, 1, 12, -3];

const precioMasBarato = Math.min(...precios);
const precioMasCaro = Math.max(...precios);

console.log('Precio más barato:', precioMasBarato);
console.log('Precio más caro:', precioMasCaro);