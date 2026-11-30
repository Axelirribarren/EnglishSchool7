// 1er TRIMESTRE — Unidad "Welcome" (Champions Starter)
// Contenidos del programa: Saludos formales e informales. Instrucciones. Colores.
// Objetos escolares. Números del 1 al 100. Días y meses.
//
// FORMATO DE LOS DATOS (vale para todos los archivos de /data):
//  - Teoría: temas[] -> bloques[] con tipo: "p" | "tabla" | "ejemplos" | "nota" | "lista"
//    Se puede usar **negrita** dentro de los textos.
//  - Ejercicios: tipo "completar" | "elegir" | "unir" | "vf" | "ordenar"
//    completar: cada "___" es un espacio. resp = una respuesta por espacio
//               (texto o lista de respuestas válidas). libre:true = acepta cualquier texto.
//    elegir:    opciones[] y resp = índice de la opción correcta (empieza en 0).
//    unir:      pares[] = [izquierda, derecha]. La columna derecha se mezcla sola.
//    vf:        resp = true (verdadero) / false (falso). Puede tener "texto" de lectura.
//    ordenar:   palabras separadas por " / " y resp = oración correcta.

export default {
  id: "t1",
  numero: 1,
  titulo: "1er Trimestre",
  unidad: "Welcome",
  resumen: "Saludos, instrucciones de clase, colores, objetos escolares, números del 1 al 100, días y meses.",
  contenidos: [
    "Saludos formales e informales",
    "Instrucciones de clase",
    "Colores",
    "Objetos escolares",
    "Números del 1 al 100",
    "Días y meses",
  ],

  temas: [
    {
      id: "saludos",
      titulo: "Greetings — Saludos formales e informales",
      bloques: [
        { tipo: "p", texto: "Usamos los saludos para empezar y terminar una conversación. Hay saludos **informales** (con amigos, familia y compañeros) y saludos **formales** (con profesores, directivos o personas que no conocemos)." },
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español", "¿Cuándo lo uso?"],
          filas: [
            ["Hello", "Hola", "Siempre (formal e informal)"],
            ["Hi", "Hola", "Informal"],
            ["Good morning", "Buen día", "A la mañana (formal)"],
            ["Good afternoon", "Buenas tardes", "A la tarde (formal)"],
            ["Good evening", "Buenas noches", "A la noche, al llegar (formal)"],
            ["Good night", "Buenas noches", "Para despedirse o ir a dormir"],
            ["Goodbye", "Adiós", "Para despedirse (formal)"],
            ["Bye / Bye-bye", "Chau", "Para despedirse (informal)"],
            ["See you later / See you tomorrow", "Nos vemos más tarde / mañana", "Informal"],
          ],
        },
        { tipo: "p", texto: "**Preguntas y respuestas para presentarse:**" },
        {
          tipo: "tabla",
          cabecera: ["Pregunta", "Respuesta"],
          filas: [
            ["How are you? (¿Cómo estás?)", "I'm fine, thank you. / I'm OK. / Not bad."],
            ["What's your name? (¿Cómo te llamás?)", "My name is Lucas. / I'm Lucas."],
            ["Nice to meet you. (Encantado/a)", "Nice to meet you, too."],
          ],
        },
        { tipo: "p", texto: "Para hablar con un adulto de forma formal usamos: **Mr** (señor), **Mrs** (señora), **Miss** (señorita) + el apellido." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "Informal — A: Hi, Tom! How are you?  B: I'm fine, thanks. And you?",
            "Formal — A: Good morning, Mrs Gómez.  B: Good morning, Ana. How are you?",
            "A: What's your name?  B: My name is Sofía.  A: Nice to meet you, Sofía.",
          ],
        },
        { tipo: "nota", texto: "**Good night** NO se usa para saludar al llegar. Se usa para despedirse a la noche o antes de ir a dormir." },
      ],
    },
    {
      id: "instrucciones",
      titulo: "Classroom instructions — Instrucciones de clase",
      bloques: [
        { tipo: "p", texto: "Las instrucciones son órdenes cortas. En inglés empiezan con el **verbo**. Para decir que NO se haga algo, agregamos **Don't** adelante." },
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español"],
          filas: [
            ["Open your book.", "Abrí tu libro."],
            ["Close your book.", "Cerrá tu libro."],
            ["Listen.", "Escuchá."],
            ["Look.", "Mirá."],
            ["Read.", "Leé."],
            ["Write.", "Escribí."],
            ["Repeat.", "Repetí."],
            ["Stand up.", "Parate."],
            ["Sit down.", "Sentate."],
            ["Be quiet.", "Hacé silencio."],
            ["Raise your hand.", "Levantá la mano."],
            ["Work in pairs.", "Trabajá en parejas."],
          ],
        },
        { tipo: "p", texto: "**Palabras que aparecen en las consignas:**" },
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español"],
          filas: [
            ["Complete", "Completá"],
            ["Match", "Uní"],
            ["Circle", "Rodeá / Encerrá en un círculo"],
            ["Choose", "Elegí"],
            ["Underline", "Subrayá"],
            ["Tick", "Marcá con una tilde"],
          ],
        },
        {
          tipo: "ejemplos",
          titulo: "Frases útiles para el alumno",
          items: [
            "Can you repeat, please? — ¿Puede repetir, por favor?",
            "How do you say \"lápiz\" in English? — ¿Cómo se dice \"lápiz\" en inglés?",
            "Sorry, I don't understand. — Perdón, no entiendo.",
            "Can I go to the toilet, please? — ¿Puedo ir al baño, por favor?",
          ],
        },
        { tipo: "nota", texto: "Negativo: **Don't** + verbo. Ejemplos: Don't talk. (No hables.) Don't run. (No corras.)" },
      ],
    },
    {
      id: "colores",
      titulo: "Colours — Colores",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español", "Inglés", "Español"],
          filas: [
            ["red", "rojo", "pink", "rosa"],
            ["blue", "azul", "brown", "marrón"],
            ["light blue", "celeste", "black", "negro"],
            ["yellow", "amarillo", "white", "blanco"],
            ["green", "verde", "grey", "gris"],
            ["orange", "naranja", "purple", "violeta"],
          ],
        },
        { tipo: "p", texto: "En inglés el color va **antes** de la cosa: a **red** pen (una lapicera roja). Nunca decimos \"a pen red\"." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "What colour is it? — It's green. (¿De qué color es? — Es verde.)",
            "The flag of Argentina is light blue and white.",
            "I have a blue pencil case.",
          ],
        },
        { tipo: "nota", texto: "**colour** (inglés británico) y **color** (inglés americano) significan lo mismo." },
      ],
    },
    {
      id: "objetos",
      titulo: "School objects — Objetos escolares",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español", "Inglés", "Español"],
          filas: [
            ["pen", "lapicera / birome", "notebook", "cuaderno"],
            ["pencil", "lápiz", "folder", "carpeta"],
            ["rubber / eraser", "goma de borrar", "glue", "plasticola / pegamento"],
            ["ruler", "regla", "scissors", "tijera"],
            ["sharpener", "sacapuntas", "desk", "banco / escritorio"],
            ["pencil case", "cartuchera", "chair", "silla"],
            ["schoolbag", "mochila", "board", "pizarrón"],
            ["book", "libro", "calculator", "calculadora"],
          ],
        },
        { tipo: "p", texto: "Para preguntar qué es algo: **What's this?** (¿Qué es esto?) — Respondemos: **It's a** + objeto." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "What's this? — It's a ruler. (Es una regla.)",
            "What's this? — It's a pencil case.",
            "What colour is it? — It's black. → It's a black pencil case.",
          ],
        },
      ],
    },
    {
      id: "numeros",
      titulo: "Numbers 1–100 — Números del 1 al 100",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["N.º", "Inglés", "N.º", "Inglés"],
          filas: [
            ["1", "one", "11", "eleven"],
            ["2", "two", "12", "twelve"],
            ["3", "three", "13", "thirteen"],
            ["4", "four", "14", "fourteen"],
            ["5", "five", "15", "fifteen"],
            ["6", "six", "16", "sixteen"],
            ["7", "seven", "17", "seventeen"],
            ["8", "eight", "18", "eighteen"],
            ["9", "nine", "19", "nineteen"],
            ["10", "ten", "20", "twenty"],
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["N.º", "Inglés", "N.º", "Inglés"],
          filas: [
            ["30", "thirty", "70", "seventy"],
            ["40", "forty", "80", "eighty"],
            ["50", "fifty", "90", "ninety"],
            ["60", "sixty", "100", "one hundred"],
          ],
        },
        { tipo: "p", texto: "Del 21 al 99 juntamos la decena y la unidad con un **guion (-)**: 21 = twenty-one, 35 = thirty-five, 48 = forty-eight, 99 = ninety-nine." },
        { tipo: "p", texto: "Para decir la edad usamos el verbo **to be**: How old are you? — **I'm** twelve. (Tengo doce años.)" },
        { tipo: "nota", texto: "¡Cuidado con los parecidos! **thirteen** (13) y **thirty** (30) — **fourteen** (14) y **forty** (40). Y **forty** se escribe sin \"u\"." },
      ],
    },
    {
      id: "dias-meses",
      titulo: "Days and months — Días y meses",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["Days (días)", "Español"],
          filas: [
            ["Monday", "lunes"],
            ["Tuesday", "martes"],
            ["Wednesday", "miércoles"],
            ["Thursday", "jueves"],
            ["Friday", "viernes"],
            ["Saturday", "sábado"],
            ["Sunday", "domingo"],
          ],
        },
        {
          tipo: "tabla",
          cabecera: ["Months (meses)", "Español", "Months (meses)", "Español"],
          filas: [
            ["January", "enero", "July", "julio"],
            ["February", "febrero", "August", "agosto"],
            ["March", "marzo", "September", "septiembre"],
            ["April", "abril", "October", "octubre"],
            ["May", "mayo", "November", "noviembre"],
            ["June", "junio", "December", "diciembre"],
          ],
        },
        { tipo: "p", texto: "En inglés los días y los meses se escriben **siempre con mayúscula**." },
        { tipo: "p", texto: "Usamos **on** con los días y **in** con los meses: **on** Monday (el lunes), **in** July (en julio)." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "What day is it today? — It's Tuesday.",
            "When is your birthday? — It's in May.",
            "We have English on Monday and Thursday.",
          ],
        },
      ],
    },
  ],

  practica: [
    {
      id: "t1-p1", tipo: "completar", tema: "saludos",
      consigna: "Completá los saludos con las palabras del recuadro.",
      banco: ["morning", "afternoon", "night", "name", "fine", "meet", "Bye"],
      items: [
        { texto: "Good ___, Mrs Díaz. (a las 8 de la mañana)", resp: ["morning"] },
        { texto: "Good ___, Mr Pérez. (a las 3 de la tarde)", resp: ["afternoon"] },
        { texto: "Good ___, Mum. I'm going to bed.", resp: ["night"] },
        { texto: "A: What's your ___?  B: My name is Sofía.", resp: ["name"] },
        { texto: "A: How are you?  B: I'm ___, thank you.", resp: ["fine"] },
        { texto: "Nice to ___ you.", resp: ["meet"] },
        { texto: "___! See you tomorrow.", resp: [["bye", "goodbye", "bye-bye"]] },
      ],
    },
    {
      id: "t1-p2", tipo: "elegir", tema: "saludos",
      consigna: "¿Es formal o informal? Elegí la opción correcta.",
      items: [
        { texto: "Hi, Juan!", opciones: ["Formal", "Informal"], resp: 1 },
        { texto: "Good morning, Mr López.", opciones: ["Formal", "Informal"], resp: 0 },
        { texto: "Bye-bye!", opciones: ["Formal", "Informal"], resp: 1 },
        { texto: "Goodbye, Mrs Pérez.", opciones: ["Formal", "Informal"], resp: 0 },
        { texto: "See you later!", opciones: ["Formal", "Informal"], resp: 1 },
        { texto: "Good afternoon, Miss Ruiz.", opciones: ["Formal", "Informal"], resp: 0 },
      ],
    },
    {
      id: "t1-p3", tipo: "completar", tema: "saludos",
      consigna: "Completá el diálogo con las palabras del recuadro.",
      banco: ["name", "How", "thank", "meet", "too"],
      items: [
        { texto: "Ana: Hello! My ___ is Ana. What's your name?", resp: ["name"] },
        { texto: "Tom: Hi, Ana. I'm Tom. ___ are you?", resp: ["how"] },
        { texto: "Ana: I'm fine, ___ you.", resp: ["thank"] },
        { texto: "Tom: Nice to ___ you.", resp: ["meet"] },
        { texto: "Ana: Nice to meet you, ___.", resp: ["too"] },
      ],
    },
    {
      id: "t1-p4", tipo: "unir", tema: "instrucciones",
      consigna: "Uní con flechas cada instrucción con su significado.",
      pares: [
        ["Open your book.", "Abrí tu libro."],
        ["Sit down.", "Sentate."],
        ["Stand up.", "Parate."],
        ["Listen.", "Escuchá."],
        ["Be quiet.", "Hacé silencio."],
        ["Raise your hand.", "Levantá la mano."],
        ["Write.", "Escribí."],
      ],
    },
    {
      id: "t1-p5", tipo: "completar", tema: "instrucciones",
      consigna: "Completá las instrucciones con las palabras del recuadro.",
      banco: ["Open", "Close", "Listen", "Sit", "Stand", "Raise", "quiet", "Write"],
      items: [
        { texto: "___ your book on page 10.", resp: ["open"] },
        { texto: "___ down, please.", resp: ["sit"] },
        { texto: "___ up, please.", resp: ["stand"] },
        { texto: "___ to the teacher.", resp: ["listen"] },
        { texto: "___ your name on the paper.", resp: ["write"] },
        { texto: "Be ___, please!", resp: ["quiet"] },
        { texto: "___ your hand.", resp: ["raise"] },
        { texto: "___ the door, please.", resp: ["close"] },
      ],
    },
    {
      id: "t1-p6", tipo: "completar", tema: "colores",
      consigna: "Completá con el color correcto. Usá las palabras del recuadro.",
      banco: ["red", "blue", "yellow", "green", "black", "white", "brown", "light blue"],
      items: [
        { texto: "The sun is ___.", resp: ["yellow"] },
        { texto: "The grass is ___.", resp: ["green"] },
        { texto: "The flag of Argentina is ___ and white.", resp: ["light blue"] },
        { texto: "Milk is ___.", resp: ["white"] },
        { texto: "Chocolate is ___.", resp: ["brown"] },
        { texto: "The night is ___.", resp: ["black"] },
        { texto: "A tomato is ___.", resp: ["red"] },
        { texto: "The sea is ___.", resp: ["blue"] },
      ],
    },
    {
      id: "t1-p7", tipo: "unir", tema: "colores",
      consigna: "Uní cada color con su significado.",
      pares: [
        ["orange", "naranja"],
        ["purple", "violeta"],
        ["pink", "rosa"],
        ["grey", "gris"],
        ["brown", "marrón"],
        ["light blue", "celeste"],
      ],
    },
    {
      id: "t1-p8", tipo: "elegir", tema: "objetos",
      consigna: "What's this? Elegí el objeto correcto.",
      items: [
        { texto: "(una regla) It's a ___.", opciones: ["ruler", "rubber", "pen"], resp: 0 },
        { texto: "(una mochila) It's a ___.", opciones: ["pencil case", "schoolbag", "book"], resp: 1 },
        { texto: "(un lápiz) It's a ___.", opciones: ["pen", "pencil", "chair"], resp: 1 },
        { texto: "(una goma) It's a ___.", opciones: ["rubber", "ruler", "glue"], resp: 0 },
        { texto: "(un cuaderno) It's a ___.", opciones: ["folder", "desk", "notebook"], resp: 2 },
        { texto: "(un sacapuntas) It's a ___.", opciones: ["scissors", "sharpener", "board"], resp: 1 },
        { texto: "(una silla) It's a ___.", opciones: ["chair", "desk", "calculator"], resp: 0 },
      ],
    },
    {
      id: "t1-p9", tipo: "completar", tema: "objetos",
      consigna: "Escribí el nombre del objeto en inglés.",
      banco: ["pencil case", "board", "book", "scissors", "desk", "glue"],
      items: [
        { texto: "pizarrón → ___", resp: ["board"] },
        { texto: "libro → ___", resp: ["book"] },
        { texto: "cartuchera → ___", resp: ["pencil case"] },
        { texto: "tijera → ___", resp: ["scissors"] },
        { texto: "banco / escritorio → ___", resp: ["desk"] },
        { texto: "plasticola → ___", resp: ["glue"] },
      ],
    },
    {
      id: "t1-p10", tipo: "completar", tema: "numeros",
      consigna: "Escribí los números en letras (en inglés).",
      items: [
        { texto: "12 → ___", resp: ["twelve"] },
        { texto: "15 → ___", resp: ["fifteen"] },
        { texto: "20 → ___", resp: ["twenty"] },
        { texto: "34 → ___", resp: [["thirty-four", "thirty four"]] },
        { texto: "40 → ___", resp: ["forty"] },
        { texto: "58 → ___", resp: [["fifty-eight", "fifty eight"]] },
        { texto: "71 → ___", resp: [["seventy-one", "seventy one"]] },
        { texto: "99 → ___", resp: [["ninety-nine", "ninety nine"]] },
        { texto: "100 → ___", resp: [["one hundred", "a hundred"]] },
      ],
    },
    {
      id: "t1-p11", tipo: "unir", tema: "numeros",
      consigna: "Uní cada número con su nombre. ¡Cuidado, se parecen!",
      pares: [
        ["13", "thirteen"],
        ["30", "thirty"],
        ["14", "fourteen"],
        ["40", "forty"],
        ["15", "fifteen"],
        ["50", "fifty"],
      ],
    },
    {
      id: "t1-p12", tipo: "completar", tema: "dias-meses",
      consigna: "Completá con el día o el mes que falta.",
      items: [
        { texto: "Monday, ___, Wednesday", resp: ["Tuesday"] },
        { texto: "Thursday, ___, Saturday", resp: ["Friday"] },
        { texto: "Saturday, ___, Monday", resp: ["Sunday"] },
        { texto: "January, ___, March", resp: ["February"] },
        { texto: "April, ___, June", resp: ["May"] },
        { texto: "July, ___, September", resp: ["August"] },
        { texto: "October, ___, December", resp: ["November"] },
      ],
    },
    {
      id: "t1-p13", tipo: "elegir", tema: "dias-meses",
      consigna: "Elegí on o in.",
      items: [
        { texto: "My birthday is ___ June.", opciones: ["on", "in"], resp: 1 },
        { texto: "We have English ___ Monday.", opciones: ["on", "in"], resp: 0 },
        { texto: "There is no school ___ Sunday.", opciones: ["on", "in"], resp: 0 },
        { texto: "Christmas is ___ December.", opciones: ["on", "in"], resp: 1 },
        { texto: "The party is ___ Friday.", opciones: ["on", "in"], resp: 0 },
        { texto: "School starts ___ March.", opciones: ["on", "in"], resp: 1 },
      ],
    },
  ],

  examen: {
    titulo: "Examen 1er Trimestre",
    ejercicios: [
      {
        id: "t1-e1", tipo: "completar",
        consigna: "Completá con las palabras del recuadro.",
        banco: ["Good", "afternoon", "name", "fine", "Goodbye"],
        items: [
          { texto: "___ morning, Mr Torres.", resp: ["good"] },
          { texto: "Good ___, Miss Silva. (a las 4 de la tarde)", resp: ["afternoon"] },
          { texto: "A: What's your ___?  B: I'm Martín.", resp: ["name"] },
          { texto: "A: How are you?  B: I'm ___, thanks.", resp: ["fine"] },
          { texto: "___, Mrs Rossi. See you tomorrow.", resp: ["goodbye"] },
        ],
      },
      {
        id: "t1-e2", tipo: "unir",
        consigna: "Uní cada instrucción con su significado.",
        pares: [
          ["Close your book.", "Cerrá tu libro."],
          ["Listen.", "Escuchá."],
          ["Sit down.", "Sentate."],
          ["Read.", "Leé."],
          ["Raise your hand.", "Levantá la mano."],
          ["Be quiet.", "Hacé silencio."],
        ],
      },
      {
        id: "t1-e3", tipo: "completar",
        consigna: "Escribí el color en inglés.",
        banco: ["green", "white", "red", "yellow", "black", "light blue"],
        items: [
          { texto: "rojo → ___", resp: ["red"] },
          { texto: "amarillo → ___", resp: ["yellow"] },
          { texto: "verde → ___", resp: ["green"] },
          { texto: "negro → ___", resp: ["black"] },
          { texto: "blanco → ___", resp: ["white"] },
          { texto: "celeste → ___", resp: ["light blue"] },
        ],
      },
      {
        id: "t1-e4", tipo: "elegir",
        consigna: "What's this? Elegí la opción correcta.",
        items: [
          { texto: "(un lápiz) It's a ___.", opciones: ["pencil", "pen", "ruler"], resp: 0 },
          { texto: "(una cartuchera) It's a ___.", opciones: ["schoolbag", "pencil case", "folder"], resp: 1 },
          { texto: "(un libro) It's a ___.", opciones: ["board", "desk", "book"], resp: 2 },
          { texto: "(una regla) It's a ___.", opciones: ["rubber", "ruler", "glue"], resp: 1 },
          { texto: "(un pizarrón) It's a ___.", opciones: ["board", "book", "chair"], resp: 0 },
        ],
      },
      {
        id: "t1-e5", tipo: "completar",
        consigna: "Escribí los números en letras.",
        items: [
          { texto: "11 → ___", resp: ["eleven"] },
          { texto: "16 → ___", resp: ["sixteen"] },
          { texto: "30 → ___", resp: ["thirty"] },
          { texto: "45 → ___", resp: [["forty-five", "forty five"]] },
          { texto: "62 → ___", resp: [["sixty-two", "sixty two"]] },
          { texto: "100 → ___", resp: [["one hundred", "a hundred"]] },
        ],
      },
      {
        id: "t1-e6", tipo: "completar",
        consigna: "Completá con el día o el mes que falta.",
        items: [
          { texto: "Sunday, ___, Tuesday", resp: ["Monday"] },
          { texto: "Wednesday, ___, Friday", resp: ["Thursday"] },
          { texto: "February, ___, April", resp: ["March"] },
          { texto: "June, ___, August", resp: ["July"] },
          { texto: "November, ___, January", resp: ["December"] },
        ],
      },
      {
        id: "t1-e7", tipo: "elegir",
        consigna: "Elegí on o in.",
        items: [
          { texto: "My birthday is ___ April.", opciones: ["on", "in"], resp: 1 },
          { texto: "We have Maths ___ Tuesday.", opciones: ["on", "in"], resp: 0 },
          { texto: "Winter holidays are ___ July.", opciones: ["on", "in"], resp: 1 },
          { texto: "The test is ___ Wednesday.", opciones: ["on", "in"], resp: 0 },
        ],
      },
    ],
  },
};
