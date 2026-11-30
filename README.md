# Aula de Inglés · 1.er año · ESN7

Aula virtual (PWA) de Inglés de 1.er año de la Escuela Secundaria N.º 7 "Carlos Lorenzo Vergara", Diamante.
Basada en el Programa Anual 2026 y en la bibliografía del programa: **Champions Starter** (Bowen y Delaney, Oxford University Press), unidades *Welcome* y *Unit 1*.

Sin base de datos, sin registro, sin build: es un sitio estático. El progreso de cada alumno queda guardado solo en su celular o computadora.

## Qué tiene

| Trimestre | Contenidos |
|---|---|
| 1er Trimestre (Welcome) | Saludos formales e informales, instrucciones, colores, objetos escolares, números 1–100, días y meses |
| 2do Trimestre (Unit 1, parte 1) | Pronombres personales, información personal, to be afirmativo y negativo, países y nacionalidades, there is / there are |
| 3er Trimestre (Unit 1, parte 2) | To be interrogativo y respuestas cortas, a / an, plurales regulares e irregulares |
| Examen Final | Todos los contenidos del año |

Cada trimestre tiene **Teoría** (para copiar en la carpeta), **Práctica** (ejercicios autocorregibles) y **Examen** (recuperatorio, con nota orientativa al entregar).
Tipos de ejercicio: completar (con banco de palabras que se toca para rellenar), elegir la opción correcta, unir con flechas, verdadero/falso con lectura y ordenar palabras.

## Estructura

```
EnglishSchool7/
├── public/                    ← lo único que se publica en Vercel
│   ├── index.html
│   ├── manifest.webmanifest   ← PWA (instalable)
│   ├── sw.js                  ← funciona sin internet (subí VERSION al cambiar algo)
│   ├── css/styles.css
│   ├── js/
│   │   ├── app.js             ← navegación y pantallas
│   │   ├── ejercicios.js      ← motor de ejercicios
│   │   ├── util.js
│   │   └── data/              ← TODO EL CONTENIDO ESTÁ ACÁ
│   │       ├── t1.js  t2.js  t3.js  final.js
│   │       └── index.js       ← datos de la escuela y lista de descargas
│   ├── img/logo.png           ← logo (se usa en la app y en los Word/PDF)
│   ├── icons/                 ← íconos de la app
│   ├── fonts/                 ← tipografía Lexend (licencia OFL)
│   └── descargas/             ← Word y PDF para alumnos (generados)
├── docentes/                  ← claves de corrección (NO se publican)
├── scripts/
│   ├── generar-docs.mjs       ← crea los Word desde los mismos datos de la app
│   ├── convertir-pdf.mjs      ← Word → PDF con LibreOffice
│   └── validar-contenidos.mjs ← revisa que los ejercicios estén bien armados
├── package.json
└── vercel.json
```

## Cómo cambiar contenidos

1. Editá el archivo del trimestre en `public/js/data/` (el formato está explicado al principio de `t1.js`).
2. `npm run check` → revisa que no haya errores.
3. `npm run docs` → regenera los Word (alumnos y claves docentes).
4. `npm run pdf` → regenera los PDF (necesita LibreOffice; si no, exportá desde Word con el mismo nombre).
5. En `public/sw.js` subí `VERSION` (por ejemplo `es7-v2`) para que los celulares tomen los cambios.

La primera vez: `npm install`.

## Cambiar el logo

Reemplazá `public/img/logo.png` (PNG, idealmente con fondo transparente) y corré `npm run docs` y `npm run pdf`.
Para los íconos de la app, reemplazá también `public/icons/icon-192.png`, `icon-512.png` y `apple-touch-icon.png`.

## Probar en la compu

```
npm run dev
```
y abrí http://localhost:3000

## Publicar en Vercel

1. Subí la carpeta a un repositorio de GitHub.
2. En Vercel: *Add New → Project* → elegí el repo → *Deploy*. No hay que tocar nada: `vercel.json` ya indica que se publica `public/`.
3. Cada `git push` actualiza el sitio.

## Cómo lo usan los alumnos

"Los de la lista X entren al **2do Trimestre** y hagan la **Práctica**." Entran a la página, tocan el trimestre y listo.
Para recuperar: Trimestre → **Examen** → completan → **Entregar** → muestran la pantalla de resultado (o mandan captura).
Para instalarla en el celular: Chrome → ⋮ → *Agregar a la pantalla principal*.
# EnglishSchool7
