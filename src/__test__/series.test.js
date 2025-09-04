const series = require("../../datos/series.json");

const {
  seriesDisponbiles,
  nombreDeLasSeriesDispobibles,
  todasLaSeriesConMasDeTresTemporadas,
} = require("../app");

describe("Probamos las series", () => {
  test("Series Disponbiles", () => {
    expect(seriesDisponbiles(series)).toHaveLength(2);
  });
  test("Nombres Series Disponbiles", () => {
    expect(nombreDeLasSeriesDispobibles(series)).toHaveLength(2);
    expect(nombreDeLasSeriesDispobibles(series)).toEqual([
      "GoT",
      "Peaking Bleanders",
    ]);
  });

  test("Todas las series estan disponibles", () => {
    expect(todasLaSeriesConMasDeTresTemporadas(series)).toBe(true);
  });
});
