const { fsuma, cuadrado } = require("../app");

describe("Testeo de funciones", () => {
  test("Pruebo la funcion de suma con dos numeros positivos", () => {
    expect(fsuma(2, 3)).toBe(5);
  });
  test("Pruebo la funcion de suma con dos numeros negativos", () => {
    expect(fsuma(-5, -3)).toBe(-8);
  });
  test("Pruebo la funcion de suma con un mumero positivo y otro negativo", () => {
    expect(fsuma(-5, 10)).toBe(5);
  });

  test("Testeo la funcion cuadrado con un solo elemento", () => {
    const valores = [2];
    expect(cuadrado(valores)).toEqual([4]);
  });

  test("Testeo la funcion cuadrado varios elementos", () => {
    const valores = [2, 3, 4];
    expect(cuadrado(valores)).toEqual([4, 9, 16]);
    expect(cuadrado(valores)).toHaveLength(3);
  });

  test("Testeo la funcion sin elementos", () => {
    const valores = [];
    expect(cuadrado(valores)).toHaveLength(0);
  });
});
