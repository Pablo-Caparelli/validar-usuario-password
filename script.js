//expresiones regulares

function validarUsuario(usuario) {
  const longitudMinima = /^.{8,}$/;
  const tieneMayuscula = /[A-Z]/;
  const tieneMinuscula = /[a-z]/;
  const tieneNumero = /\d/;
  const tieneEspecial = /[!@#$%^&*(),.?":{}|<>^]/;

  if (!longitudMinima.test(usuario)) {
    return "El usuario debe contener 8 carácteres como mínimo";
  }

  if (!tieneMayuscula.test(usuario)) {
    return "El usuario debe contener 1 mayúscula como mínimo";
  }

  if (!tieneMinuscula.test(usuario)) {
    return "El usuario debe contener 1 minúscula como mínimo";
  }

  if (!tieneNumero.test(usuario)) {
    return "El usuario debe contener 1 número como mínimo";
  }

  if (!tieneEspecial.test(usuario)) {
    return "El usuario debe contener 1 carácter especial como mínimo";
  }

  return "El usuario es válido";
}

function validarContraseña(contraseña) {
  const longitudMinima = /^.{8,}$/;
  const tieneMayuscula = /[A-Z]/;
  const tieneMinuscula = /[a-z]/;
  const tieneNumero = /\d/;
  const tieneEspecial = /[!@#$%^&*(),.?":{}|<>^]/;

  if (!longitudMinima.test(contraseña)) {
    return "La contraseña debe contener 8 carácteres como mínimo";
  }

  if (!tieneMayuscula.test(contraseña)) {
    return "La contraseña debe contener 1 mayúscula como mínimo";
  }

  if (!tieneMinuscula.test(contraseña)) {
    return "La contraseña debe contener 1 minúscula como mínimo";
  }

  if (!tieneNumero.test(contraseña)) {
    return "La contraseña debe contener 1 número como mínimo";
  }

  if (!tieneEspecial.test(contraseña)) {
    return "La contraseña debe contener 1 carácter especial como mínimo";
  }

  return "La contraseña es válida";
}

const formulario = document.querySelector("#formularioUsuarioContraseña");
const mensaje1 = document.querySelector("#mensaje1");
const mensaje2 = document.querySelector("#mensaje2");

formulario.addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = document.querySelector("#usuario").value;
  const resultado1 = validarUsuario(usuario);

  const contraseña = document.querySelector("#password").value;
  const resultado2 = validarContraseña(contraseña);

  if (resultado1 === "El usuario es válido") {
    mensaje1.textContent === resultado1;
    mensaje1.className = "mensaje-valido1";
  } else {
    mensaje1.textContent = resultado1;
    mensaje1.className = "mensaje-error1";
  }

  if (resultado2 === "La contraseña es válida") {
    mensaje2.textContent = resultado2;
    mensaje2.className = "mensaje-valido2";
  } else {
    mensaje2.textContent = resultado2;
    mensaje2.className = "mensaje-error2";
  }
});
