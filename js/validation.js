/* =========================================================
   CINEHUB — VALIDACIÓN DE FORMULARIOS
   ========================================================= */


/* =========================================================
   VALIDAR NOMBRE
   ========================================================= */

export function validateName(name) {

  const cleanName = name.trim();


  if (cleanName === "") {

    return "El nombre es obligatorio.";

  }


  if (cleanName.length < 2) {

    return "El nombre debe tener al menos 2 caracteres.";

  }


  return "";

}


/* =========================================================
   VALIDAR CORREO ELECTRÓNICO
   ========================================================= */

export function validateEmail(email) {

  const cleanEmail = email.trim();


  if (cleanEmail === "") {

    return "El correo electrónico es obligatorio.";

  }


  /*
   * Comprueba una estructura básica:
   * usuario@dominio.extensión
   */

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (!emailPattern.test(cleanEmail)) {

    return "Ingresa un correo electrónico válido.";

  }


  return "";

}


/* =========================================================
   VALIDAR CONTRASEÑA
   ========================================================= */

export function validatePassword(password) {

  if (password === "") {

    return "La contraseña es obligatoria.";

  }


  if (password.length < 8) {

    return "La contraseña debe tener al menos 8 caracteres.";

  }


  return "";

}


/* =========================================================
   VALIDAR FORMULARIO COMPLETO
   ========================================================= */

export function validateForm(
  name,
  email,
  password
) {

  return {

    name: validateName(name),

    email: validateEmail(email),

    password: validatePassword(password)

  };

}