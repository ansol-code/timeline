export function parseUserCoords(input) {
  if (typeof input !== "string") {
    throw new Error("Координаты должны быть строкой");
  }

  let str = input.trim();

  if (str.startsWith("[") && str.endsWith("]")) {
    str = str.slice(1, -1).trim();
  }

  str = str.replace(/−/g, "-");

  const regex = /^\s*([+-]?\d+(?:\.\d+)?)\s*,\s*([+-]?\d+(?:\.\d+)?)\s*$/;
  const match = str.match(regex);

  if (!match) {
    throw new Error("Неверный формат координат. Ожидается: широта, долгота");
  }

  const latitude = Number(match[1]);
  const longitude = Number(match[2]);

  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    throw new Error("Координаты должны быть числами");
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    throw new Error("Координаты вне допустимого диапазона");
  }

  return { latitude, longitude };
}