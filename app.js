/* Lógica pura, sin dependencias del DOM, para poder probarla con Node. */

const LIMITES = {
  estatura: { min: 0.5, max: 2.5 },
  peso: { min: 2, max: 500 },
};

const PATRON_NUMERO = /^\d+([.,]\d+)?$/;

function parsearNumero(texto) {
  return Number(String(texto).trim().replace(",", "."));
}

function validarCampo(nombre, texto) {
  const valor = String(texto).trim();
  const etiqueta = nombre === "estatura" ? "La estatura" : "El peso";
  const unidad = nombre === "estatura" ? "metros" : "kilogramos";

  if (valor === "") {
    return `${etiqueta} es obligatoria. Ingresa un valor en ${unidad}.`.replace("es obligatoria", nombre === "estatura" ? "es obligatoria" : "es obligatorio");
  }
  if (!PATRON_NUMERO.test(valor)) {
    return `${etiqueta} solo admite números positivos, con punto o coma decimal. No uses letras, símbolos ni signos negativos.`;
  }
  const numero = parsearNumero(valor);
  const { min, max } = LIMITES[nombre];
  if (numero <= 0) {
    return `${etiqueta} debe ser mayor que cero.`;
  }
  if (nombre === "estatura" && numero > max && numero <= 300) {
    return "La estatura debe ir en metros, no en centímetros. Ejemplo: 1.75.";
  }
  if (numero < min || numero > max) {
    return `${etiqueta} debe estar entre ${min} y ${max} ${unidad}.`;
  }
  return "";
}

function calcularIMC(pesoKg, estaturaM) {
  return pesoKg / (estaturaM * estaturaM);
}

function clasificarIMC(imc) {
  if (imc < 18.5) return { clave: "bajo", texto: "Bajo peso" };
  if (imc < 25) return { clave: "saludable", texto: "Peso saludable" };
  if (imc < 30) return { clave: "sobrepeso", texto: "Sobrepeso" };
  return { clave: "obesidad", texto: "Obesidad" };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { validarCampo, calcularIMC, clasificarIMC, parsearNumero };
}

/* Interfaz */
if (typeof document !== "undefined") {
  const form = document.getElementById("form-imc");
  const campos = {
    estatura: document.getElementById("estatura"),
    peso: document.getElementById("peso"),
  };
  const errores = {
    estatura: document.getElementById("error-estatura"),
    peso: document.getElementById("error-peso"),
  };
  const panel = document.getElementById("resultado");
  const valorImc = document.getElementById("valor-imc");
  const categoriaImc = document.getElementById("categoria-imc");

  function mostrarError(nombre, mensaje) {
    errores[nombre].textContent = mensaje;
    campos[nombre].classList.toggle("invalido", mensaje !== "");
    campos[nombre].setAttribute("aria-invalid", mensaje !== "");
  }

  function ocultarResultado() {
    panel.className = "resultado oculto";
  }

  function actualizar(mostrarVacios) {
    const mensajes = {};
    for (const nombre of Object.keys(campos)) {
      const texto = campos[nombre].value;
      // Mientras el usuario escribe, no marcamos error en campos aún vacíos.
      mensajes[nombre] = !mostrarVacios && texto.trim() === "" ? "" : validarCampo(nombre, texto);
      mostrarError(nombre, mensajes[nombre]);
    }

    const completos = Object.keys(campos).every(
      (n) => campos[n].value.trim() !== "" && validarCampo(n, campos[n].value) === ""
    );
    if (!completos) {
      ocultarResultado();
      return;
    }

    const imc = calcularIMC(parsearNumero(campos.peso.value), parsearNumero(campos.estatura.value));
    const { clave, texto } = clasificarIMC(imc);
    valorImc.textContent = imc.toFixed(1);
    categoriaImc.textContent = texto;
    panel.className = `resultado ${clave}`;
  }

  // Restringe la escritura a dígitos y un separador decimal.
  for (const nombre of Object.keys(campos)) {
    campos[nombre].addEventListener("beforeinput", (e) => {
      if (e.data && /[^0-9.,]/.test(e.data)) {
        e.preventDefault();
        mostrarError(nombre, "Solo se permiten números y un punto o coma decimal.");
      }
    });
    campos[nombre].addEventListener("input", () => actualizar(false));
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    actualizar(true);
  });

  document.getElementById("limpiar").addEventListener("click", () => {
    form.reset();
    for (const nombre of Object.keys(campos)) mostrarError(nombre, "");
    ocultarResultado();
    campos.estatura.focus();
  });
}
