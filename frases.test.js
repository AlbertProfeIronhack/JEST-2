const {pasarAmayusculas, saludar} = require("./frases"); //ojo, es el nombre del documento!

//import { saludar2 } from "./frases";

describe("TEST PASAR A MAYUSCULAS", () => {
  test("texto en minusculas", () => {
    expect(pasarAmayusculas("destornillador")).toBe("DESTORNILLADOR");
  });

  test("texto en mayúsculas y minusculas", () => {
    expect(pasarAmayusculas("CURIOseando")).toBe("CURIOSEANDO");
  });

  test("texto en minusculas con número y signos", () => {
    expect(pasarAmayusculas("sept456tiembre/%&$")).toBe("SEPT456TIEMBRE/%&$");
  });

  test("dos strings diferentes dan error", () => {
    expect(pasarAmayusculas("hola mundo")).toBe("SEPT456TIEMBRE/%&$");
  });

  test("lo dejamos undefined (no le pasamos nada)", () => {
    expect(pasarAmayusculas()).toBeUndefined();
  });

  test("undefined da false?", () => {
    expect(pasarAmayusculas()).toBeFalsy();
  });
  
  // test("debería lanzar un error si no se pasa argumento", () => {
  //   expect(()=>pasarAmayusculas(555)).toThrow('Se esperaba un texto');
  // });
  

  test("pasamos string vacío('')", () => {
    expect(pasarAmayusculas("")).toBe("");
  });

});

describe("PROBAR FUNCIONES SALUDOS", () =>{
  test("hola David con return", () => {
    expect(saludar("hola", "David")).toBe("hola, David");
  })
  
  // test("hola David sin return", () => {
  //   expect(resultado).toBe("hola, David");
  // })
})




