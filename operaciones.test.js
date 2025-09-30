const {suma, division} = require("./operaciones");

describe("PROBANDO DISTINTOS VALORES DE SUMA:", () => {
  test("2+2 igual a 4", () => {
    expect(suma(2, 2)).toBe(4);
  });

  test("2+20 igual a 22", () => {
    expect(suma(2, 20)).toBe(22);
  });

  test("15+100 igual a 115", () => {
    expect(suma(15, 100)).toBe(115);
  });

  test("0+0 igual a 0", () => {
    expect(suma(0, 0)).toBe(0);
  });

  test("-2+20 igual a 18", () => {
    expect(suma(-2, 20)).toBe(18);
  });

  test("100+100 igual a 200", () => {
    expect(suma(100, 100)).toBe(200);
  });

  test("probando con caracteres", () => {
    expect(suma("hola ", "mundo")).toBe("hola mundo");
  });
 
  test("texto y número", () => {
    expect(suma("hola ", 500)).toBe("hola 500");
  });

  test("número y texto", () => {
    expect(suma(500, " hola")).toBe("500 hola");
  });

  test("tiene que dar error", () => {
    expect(suma(500, 1000)).not.toBe(1501);
  });
});


describe("DIVISION", () => {
  test("division el mismo numero", () => {
    expect(division(2, 2)).toBe(1);
  });
  
  test("division 10/3 da decimal", () => {
    expect(division(10, 3)).toBeCloseTo(3.33);
  });
  
  test("division 10/3 da mayor que 3", () => {
    expect(division(10, 3)).toBeGreaterThan(3);
  });

  test("division 21/3 da 7", () => {
    expect(division(21, 3)).toBe(7);
  });

  test("division 0/0 da NaN", () => {
    expect(division(0, 0)).toBeNaN();
  });

  // Da FALSE: NaN, "", undefined, null, false, 0
  // undefined es que no tiene valor y además no se sabe ni el tipo
  test("division 0/0 da falsy", () => {
    expect(division(0, 0)).toBeFalsy();
  });

  test("division 0/0 no es true", () => {
    expect(division(0, 0)).not.toBeTruthy();
  });

  test("division entre cero", () =>{
    expect(()=>division(10,0)).toThrow("error, división entre cero");
  })

}
)
