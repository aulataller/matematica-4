// Los 12 capítulos: título, bloque y qué capítulos anteriores usa cada uno.
const LIBRO = {
  n: 4, titulo: 'Matemática 4',
  bloques: [['Bloque I', 'Sucesiones y crecimiento', [1, 2, 3]], ['Bloque II', 'Polinomios y cocientes', [4, 5, 6]], ['Bloque III', 'Ángulos y lugares geométricos', [7, 8, 9]], ['Bloque IV', 'Datos y azar', [10, 11, 12]]],
  caps: {
    1: ['Sucesiones', []], 2: ['Función exponencial', [1]], 3: ['Logaritmos', [2]],
    4: ['Funciones polinómicas', []], 5: ['Dividir y factorizar', [4]], 6: ['Funciones racionales', [5]],
    7: ['Seno y coseno', []], 8: ['Resolver triángulos', [7]], 9: ['Lugares geométricos', []],
    10: ['Varianza y desvío', []], 11: ['Contar con repetición', []], 12: ['Probabilidad', [11]]
  }
};
