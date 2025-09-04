const fsuma = (a, b) => a + b;

const elevarAlCuadrado = (arr) => {
  return arr.map((e) => e * e);
};

const seriesDisponbiles = (series) => {
  return series.filter((s) => s.disponible);
};

const nombreDeLasSeriesDispobibles = (series) => {
  return seriesDisponbiles(series).map((s) => s.nombre);
};

const todasLaSeriesConMasDeTresTemporadas = (series) => {
  return series.every((s) => s.temporadas >= 3);
};

module.exports = {
  fsuma,
  cuadrado: elevarAlCuadrado,
  seriesDisponbiles,
  nombreDeLasSeriesDispobibles,
  todasLaSeriesConMasDeTresTemporadas,
};
