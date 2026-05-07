/**
 * NEXUS GEOMETRY ENGINE - DATA SOURCE
 * PROGRAMADO POR ANGEL RAUL GONZALEZ ARANO
 */

export const geometryData = [
  {
    id: 1,
    title: 'Rectángulo',
    formula: 'A = b \\cdot h',
    perimeter: 'P = 2(b + h)',
    shape: 'rectangle',
    color: 'from-blue-500 to-cyan-500',
    fields: [{ id: 'b', label: 'Base (b)' }, { id: 'h', label: 'Altura (h)' }],
    calculate: (v) => (v.b * v.h).toFixed(2)
  },
  {
    id: 2,
    title: 'Cuadrado',
    formula: 'A = l^2',
    perimeter: 'P = 4l',
    shape: 'square',
    color: 'from-pink-500 to-purple-500',
    fields: [{ id: 'l', label: 'Lado (l)' }],
    calculate: (v) => Math.pow(v.l, 2).toFixed(2)
  },
  {
    id: 3,
    title: 'Triángulo',
    formula: 'A = \\frac{b \\cdot h}{2}',
    perimeter: 'P = a + b + c',
    shape: 'triangle',
    color: 'from-yellow-500 to-orange-500',
    fields: [{ id: 'b', label: 'Base' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => ((v.b * v.h) / 2).toFixed(2)
  },
  {
    id: 4,
    title: 'Trapecio',
    formula: 'A = \\frac{(B + b) \\cdot h}{2}',
    description: 'Cuadrilátero con dos lados paralelos.',
    shape: 'trapezoid',
    color: 'from-red-500 to-pink-500',
    fields: [{ id: 'B', label: 'Base Mayor' }, { id: 'b', label: 'Base Menor' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => (((v.B + v.b) * v.h) / 2).toFixed(2)
  },
 {
  id: 5,
  title: 'Rombo',
  formula: 'A = \\frac{D \\cdot d}{2}',
  shape: 'diamond',
  color: 'from-orange-400 to-red-600',
  fields: [{ id: 'D', label: 'Diagonal Mayor' }, { id: 'd', label: 'Diagonal Menor' }],
  calculate: (v) => ((v.D * v.d) / 2).toFixed(2)
},
  {
    id: 6,
    title: 'Círculo',
    formula: 'A = \\pi r^2',
    perimeter: 'P = 2\\pi r',
    shape: 'circle',
    color: 'from-green-500 to-emerald-500',
    fields: [{ id: 'r', label: 'Radio (r)' }],
    calculate: (v) => (Math.PI * Math.pow(v.r, 2)).toFixed(2)
  },
  {
    id: 7,
    title: 'Cubo',
    formula: 'V = a^3',
    description: 'Volumen de un hexaedro regular.',
    shape: 'cube',
    color: 'from-indigo-500 to-blue-700',
    fields: [{ id: 'a', label: 'Arista' }],
    calculate: (v) => Math.pow(v.a, 3).toFixed(2)
  },
  {
    id: 8,
    title: 'Cilindro',
    formula: 'V = \\pi r^2 h',
    description: 'Volumen con dos bases circulares iguales.',
    shape: 'cylinder',
    color: 'from-teal-400 to-emerald-600',
    fields: [{ id: 'r', label: 'Radio' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => (Math.PI * Math.pow(v.r, 2) * v.h).toFixed(2)
  },
  {
    id: 9,
    title: 'Cono',
    formula: 'V = \\frac{\\pi r^2 h}{3}',
    description: 'Volumen de base circular.',
    shape: 'cone',
    color: 'from-purple-500 to-indigo-600',
    fields: [{ id: 'r', label: 'Radio' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => ((Math.PI * Math.pow(v.r, 2) * v.h) / 3).toFixed(2)
  },
  {
    id: 10,
    title: 'Esfera',
    formula: 'V = \\frac{4}{3}\\pi r^3',
    description: 'Volumen de una superficie curva cerrada.',
    shape: 'sphere',
    color: 'from-rose-500 to-red-700',
    fields: [{ id: 'r', label: 'Radio' }],
    calculate: (v) => ((4 / 3) * Math.PI * Math.pow(v.r, 3)).toFixed(2)
  },
  {
    id: 11,
    title: 'Prisma Rectangular',
    formula: 'V = a \\cdot b \\cdot c',
    description: 'Volumen de poliedro con bases rectangulares.',
    shape: 'prism',
    color: 'from-sky-400 to-blue-600',
    fields: [{ id: 'a', label: 'Ancho' }, { id: 'b', label: 'Largo' }, { id: 'c', label: 'Alto' }],
    calculate: (v) => (v.a * v.b * v.c).toFixed(2)
  },
  {
    id: 12,
    title: 'Pirámide Cuadrangular',
    formula: 'V = \\frac{A_b \\cdot h}{3}',
    description: 'Volumen de pirámide con base cuadrada.',
    shape: 'pyramid',
    color: 'from-amber-400 to-yellow-600',
    fields: [{ id: 'l', label: 'Lado Base' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => ((Math.pow(v.l, 2) * v.h) / 3).toFixed(2)
  },
  {
    id: 13,
    title: 'Paralelogramo',
    formula: 'A = b \\cdot h',
    description: 'Área de cuadrilátero de lados paralelos.',
    shape: 'parallelogram',
    color: 'from-violet-400 to-purple-600',
    fields: [{ id: 'b', label: 'Base' }, { id: 'h', label: 'Altura' }],
    calculate: (v) => (v.b * v.h).toFixed(2)
  },
  {
    id: 14,
    title: 'Polígono Regular',
    formula: 'A = \\frac{P \\cdot ap}{2}',
    description: 'Área basada en el perímetro y la apotema.',
    shape: 'polygon',
    color: 'from-emerald-400 to-cyan-600',
    fields: [{ id: 'p', label: 'Perímetro' }, { id: 'ap', label: 'Apotema' }],
    calculate: (v) => ((v.p * v.ap) / 2).toFixed(2)
  },
 {
  id: 15,
  title: 'Elipse',
  formula: 'A = \\pi \\cdot a \\cdot b',
  shape: 'ellipse',
  color: 'from-fuchsia-400 to-pink-600',
  fields: [{ id: 'a', label: 'Semieje Mayor' }, { id: 'b', label: 'Semieje Menor' }],
  calculate: (v) => (Math.PI * v.a * v.b).toFixed(2)
}
];