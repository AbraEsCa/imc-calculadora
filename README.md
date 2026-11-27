# Calculadora de IMC

Aplicación web en HTML, CSS y JavaScript puro que calcula el Índice de Masa Corporal.

Fórmula: IMC = peso (kg) / estatura (m)²

| IMC | Interpretación |
|---|---|
| Menos de 18.5 | Bajo peso |
| 18.5 a 24.9 | Peso saludable |
| 25.0 a 29.9 | Sobrepeso |
| 30.0 o más | Obesidad |

## Ejecutar en local

Opción 1: abrir `index.html` en el navegador.

Opción 2: servidor local en http://localhost:8000

```
python3 -m http.server 8000
```

## Pruebas

```
node test.js
```

## Validaciones

Solo números positivos con punto o coma decimal. Estatura entre 0.5 y 2.5 m, peso entre 2 y 500 kg. Si la estatura se ingresa en centímetros, la app avisa.
