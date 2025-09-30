// console.assert nos permite hacer test primitivos desde JS nativo

// let x = 5;
// let y = 5;
// console.assert(x + y == 11, x);

// if(x+y == 11){
//     console.log("la suma coincide");
// }else{
//     console.error("la suma NO coincide");
// }

function suma(a, b){
    return a+b;
}

function division(a, b){
    if(b===0){
        throw new Error("error, división entre cero")
    }
    return a/b;
}

module.exports = {suma, division};

// para ver la siguiente linea, descomentar y escribir en la terminal: node suma.js 
// (donde suma.js es el nombre de este documento JS)
// console.log(" hola mundo desde NODE! ");

