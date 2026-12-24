// Los 12 capítulos: nombre, qué capítulos anteriores usa cada uno y subtítulo.
const LIBRO = {
  n: 4, titulo: 'Matemática 4',
  bloques: [['Bloque I', 'Sucesiones y crecimiento', [1, 2, 3]], ['Bloque II', 'Polinomios y cocientes', [4, 5, 6]], ['Bloque III', 'Ángulos y lugares geométricos', [7, 8, 9]], ['Bloque IV', 'Datos y azar', [10, 11, 12]]],
  caps: {
    1: ['Sucesiones', [], 'Aritméticas y geométricas'], 2: ['Función exponencial', [1], 'Crecimiento y decrecimiento'], 3: ['Logaritmos', [2], 'Propiedades y ecuaciones'],
    4: ['Funciones polinómicas', [], 'Gráfico, raíces y signo'], 5: ['Polinomios', [4], 'División, raíces y factorización'], 6: ['Funciones racionales', [5], 'Asíntotas y ecuaciones'],
    7: ['Seno y coseno de cualquier ángulo', []], 8: ['Teoremas del seno y del coseno', [7], 'Resolución de triángulos'], 9: ['Lugares geométricos', [], 'Circunferencia y parábola'],
    10: ['Varianza y desvío estándar', [], 'Medidas de dispersión'], 11: ['Combinatoria', [], 'Conteo con repetición'], 12: ['Probabilidad total y pruebas repetidas', [11]]
  }
};
