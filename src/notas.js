function calcularPromedio(notas) {
  var suma = 0;
  for (var i = 0; i < notas.length; i++) {
    suma = suma + notas[i];
  }
  return suma / notas.length;
}

function estado(p) {
  if (p >= 3) {
    return 'Aprobado';
  } else {
    if (p >= 2) {
      return 'Recupera';
    } else {
      return 'Reprobado';
    }
  }
}

module.exports = { calcularPromedio, estado };