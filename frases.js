// devuelve un texto todo en mayusculas

// function pasarAmayusculas(miTexto){
//     return miTexto.toUpperCase();
// }


// comprobación de tipos
function pasarAmayusculas(miTexto) {
    if (typeof miTexto === 'undefined') {
      return undefined;
    }
    return miTexto.toUpperCase();
  }
  

//con ERROR
  // function pasarAmayusculas(miTexto) {
  //   if (typeof miTexto !== 'string') {
  //     throw new Error('Se esperaba un texto');
  //   }
  //   return miTexto.toUpperCase();
  // }
  
let resultado = "";
function saludar(saludo, nombre){
     resultado = `${saludo}, ${nombre}`
    return resultado;
  }

// export function saludar2(saludo, nombre){
//     resultado = `${saludo}, ${nombre}`
//    console.log(resultado);
//  }

function hola(){
  if(5>3){
    console.log("hola mundo");
  } else if(4=="4"){
    console.log("javascript está loco")
  } else{
    console.log("creo que hemos saltado a la quinta dimensión!")
  }
  
}



module.exports = {pasarAmayusculas, saludar};