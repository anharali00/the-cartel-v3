// assets/js/helpers/crypto.js
function hashSnack(password) {
  return password.split("").reverse().join("");
}
