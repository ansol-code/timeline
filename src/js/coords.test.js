import { parseUserCoords } from "./coords";

describe("parseUserCoords", () => {
  test("пробел после запятой", () => {
    expect(parseUserCoords("51.50851, -0.12572")).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("без пробела", () => {
    expect(parseUserCoords("51.50851,-0.12572")).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("в квадратных скобках", () => {
    expect(parseUserCoords("[51.50851, -0.12572]")).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("типографский минус", () => {
    expect(parseUserCoords("51.50851, −0.12572")).toEqual({ latitude: 51.50851, longitude: -0.12572 });
  });

  test("неверный формат — исключение", () => {
    expect(() => parseUserCoords("abc")).toThrow();
    expect(() => parseUserCoords("51.50851")).toThrow();
    expect(() => parseUserCoords("")).toThrow();
  });

  test("выход за диапазон — исключение", () => {
    expect(() => parseUserCoords("100, 0")).toThrow();
    expect(() => parseUserCoords("0, 200")).toThrow();
  });
});