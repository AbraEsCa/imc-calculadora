const assert = require("assert");
const { validarCampo, calcularIMC, clasificarIMC } = require("./app.js");

// Cálculo
assert.strictEqual(calcularIMC(70, 1.75).toFixed(1), "22.9");

// Clasificación y fronteras
assert.strictEqual(clasificarIMC(18.4).clave, "bajo");
assert.strictEqual(clasificarIMC(18.5).clave, "saludable");
assert.strictEqual(clasificarIMC(24.9).clave, "saludable");
assert.strictEqual(clasificarIMC(25).clave, "sobrepeso");
assert.strictEqual(clasificarIMC(29.9).clave, "sobrepeso");
assert.strictEqual(clasificarIMC(30).clave, "obesidad");

// Validaciones
assert.strictEqual(validarCampo("estatura", "1.75"), "");
assert.strictEqual(validarCampo("estatura", "1,75"), "");
assert.strictEqual(validarCampo("peso", "70.5"), "");
assert.notStrictEqual(validarCampo("estatura", ""), "");
assert.notStrictEqual(validarCampo("peso", "abc"), "");
assert.notStrictEqual(validarCampo("peso", "-5"), "");
assert.notStrictEqual(validarCampo("peso", "1e3"), "");
assert.notStrictEqual(validarCampo("peso", "0"), "");
assert.notStrictEqual(validarCampo("peso", "7.5.2"), "");
assert.ok(validarCampo("estatura", "175").includes("metros"));
assert.notStrictEqual(validarCampo("estatura", "0.2"), "");
assert.notStrictEqual(validarCampo("peso", "900"), "");

console.log("Todas las pruebas pasaron");
