// 3er TRIMESTRE — Unidad 1 (Champions Starter), segunda parte
// Contenidos del programa: Verbo TO BE: forma interrogativa (respuestas cortas Yes/No).
// El singular: uso de los artículos "a / an". Los plurales (regulares e irregulares).
// (El formato de los datos está explicado en t1.js)

export default {
  id: "t3",
  numero: 3,
  titulo: "3er Trimestre",
  unidad: "Unit 1 (parte 2)",
  resumen: "Verbo to be en preguntas y respuestas cortas, artículos a / an, plurales regulares e irregulares.",
  contenidos: [
    "Verbo to be: forma interrogativa",
    "Respuestas cortas (Yes / No)",
    "El singular: a / an",
    "Plurales regulares",
    "Plurales irregulares",
  ],

  temas: [
    {
      id: "tobe-pregunta",
      titulo: "Verb to be — Forma interrogativa (preguntas)",
      bloques: [
        { tipo: "p", texto: "Para hacer una pregunta con **to be**, cambiamos el orden: el verbo (**am / is / are**) va **antes** de la persona." },
        {
          tipo: "tabla",
          cabecera: ["Afirmativa", "Pregunta"],
          filas: [
            ["I am late.", "Am I late?"],
            ["You are twelve.", "Are you twelve?"],
            ["He is from Chile.", "Is he from Chile?"],
            ["She is your friend.", "Is she your friend?"],
            ["It is a pen.", "Is it a pen?"],
            ["We are in 1st year.", "Are we in 1st year?"],
            ["They are English.", "Are they English?"],
          ],
        },
        { tipo: "nota", texto: "Las preguntas en inglés llevan signo de pregunta **solo al final** (?). No se usa el signo de apertura (¿)." },
      ],
    },
    {
      id: "respuestas-cortas",
      titulo: "Short answers — Respuestas cortas",
      bloques: [
        { tipo: "p", texto: "A las preguntas con to be respondemos con **Yes** o **No** + pronombre + **am / is / are** (y **not** si es negativa)." },
        {
          tipo: "tabla",
          cabecera: ["Pregunta", "Sí (Yes)", "No (No)"],
          filas: [
            ["Am I…?", "Yes, you are.", "No, you aren't."],
            ["Are you…?", "Yes, I am.", "No, I'm not."],
            ["Is he…?", "Yes, he is.", "No, he isn't."],
            ["Is she…?", "Yes, she is.", "No, she isn't."],
            ["Is it…?", "Yes, it is.", "No, it isn't."],
            ["Are we…?", "Yes, we are.", "No, we aren't."],
            ["Are they…?", "Yes, they are.", "No, they aren't."],
          ],
        },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "Are you from Argentina? — Yes, I am.",
            "Is Ana your friend? — Yes, she is.",
            "Is it a ruler? — No, it isn't. It's a pencil.",
            "Are Tom and Ben in your class? — No, they aren't.",
          ],
        },
        { tipo: "nota", texto: "En la respuesta corta **afirmativa** NO usamos la forma corta: decimos **Yes, I am.** (nunca \"Yes, I'm.\") y **Yes, she is.** (nunca \"Yes, she's.\")." },
      ],
    },
    {
      id: "a-an",
      titulo: "The singular: a / an — Artículos",
      bloques: [
        { tipo: "p", texto: "**a** y **an** significan **un / una**. Se usan con **una sola cosa** (singular)." },
        {
          tipo: "tabla",
          cabecera: ["a", "an"],
          filas: [
            ["Antes de palabras que empiezan con **consonante**", "Antes de palabras que empiezan con **vocal** (a, e, i, o, u)"],
            ["a pen", "an apple"],
            ["a book", "an egg"],
            ["a ruler", "an eraser"],
            ["a schoolbag", "an orange"],
            ["a desk", "an umbrella"],
          ],
        },
        { tipo: "p", texto: "Si hay un color u otra palabra antes de la cosa, miramos **la palabra que sigue** a a / an: **a** red apple / **an** orange pen." },
        { tipo: "nota", texto: "No usamos a / an con plurales: decimos **a book** pero **books** (nunca \"a books\")." },
      ],
    },
    {
      id: "plurales-regulares",
      titulo: "Regular plurals — Plurales regulares",
      bloques: [
        { tipo: "p", texto: "El plural se usa para **más de una cosa**. La mayoría de las palabras forman el plural agregando **-s**, pero hay algunas reglas:" },
        {
          tipo: "tabla",
          cabecera: ["Regla", "Ejemplos"],
          filas: [
            ["La mayoría: + **s**", "book → books / pen → pens / girl → girls"],
            ["Terminan en s, ss, sh, ch, x, o: + **es**", "bus → buses / class → classes / brush → brushes / watch → watches / box → boxes / tomato → tomatoes"],
            ["Consonante + y: la y cambia a **ies**", "city → cities / baby → babies / family → families"],
            ["Vocal + y: + **s**", "boy → boys / day → days / key → keys"],
            ["Terminan en f / fe: cambia a **ves**", "knife → knives / leaf → leaves / shelf → shelves"],
          ],
        },
      ],
    },
    {
      id: "plurales-irregulares",
      titulo: "Irregular plurals — Plurales irregulares",
      bloques: [
        { tipo: "p", texto: "Algunas palabras **no siguen las reglas**. Hay que aprenderlas de memoria:" },
        {
          tipo: "tabla",
          cabecera: ["Singular", "Plural", "Español"],
          filas: [
            ["man", "men", "hombre / hombres"],
            ["woman", "women", "mujer / mujeres"],
            ["child", "children", "niño / niños"],
            ["person", "people", "persona / personas"],
            ["foot", "feet", "pie / pies"],
            ["tooth", "teeth", "diente / dientes"],
            ["mouse", "mice", "ratón / ratones"],
            ["fish", "fish", "pez / peces"],
            ["sheep", "sheep", "oveja / ovejas"],
          ],
        },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "There are three children in the park.",
            "There are twenty people in the room.",
            "The women are from Brazil.",
          ],
        },
        { tipo: "nota", texto: "Con plural usamos **are**: The children **are** happy. / There **are** two men." },
      ],
    },
  ],

  practica: [
    {
      id: "t3-p1", tipo: "completar", tema: "tobe-pregunta",
      consigna: "Completá las preguntas con Am, Is o Are.",
      banco: ["Am", "Is", "Are"],
      items: [
        { texto: "___ you from Argentina?", resp: ["are"] },
        { texto: "___ she twelve?", resp: ["is"] },
        { texto: "___ I in your class?", resp: ["am"] },
        { texto: "___ they your friends?", resp: ["are"] },
        { texto: "___ it red?", resp: ["is"] },
        { texto: "___ Juan and Pedro at school?", resp: ["are"] },
        { texto: "___ your teacher nice?", resp: ["is"] },
      ],
    },
    {
      id: "t3-p2", tipo: "ordenar", tema: "tobe-pregunta",
      consigna: "Ordená las palabras y escribí la pregunta.",
      items: [
        { texto: "you / are / twelve / ?", resp: "Are you twelve?" },
        { texto: "from / is / she / Brazil / ?", resp: "Is she from Brazil?" },
        { texto: "they / are / friends / ?", resp: "Are they friends?" },
        { texto: "it / is / a pen / ?", resp: "Is it a pen?" },
        { texto: "Argentinian / he / is / ?", resp: "Is he Argentinian?" },
      ],
    },
    {
      id: "t3-p3", tipo: "elegir", tema: "respuestas-cortas",
      consigna: "Elegí la respuesta corta correcta.",
      items: [
        { texto: "Are you thirteen? Yes, ___.", opciones: ["I am", "I'm", "you are"], resp: 0 },
        { texto: "Is Tom English? No, ___.", opciones: ["she isn't", "he isn't", "he not"], resp: 1 },
        { texto: "Is it a book? Yes, ___.", opciones: ["it's", "is it", "it is"], resp: 2 },
        { texto: "Are they from Chile? No, ___.", opciones: ["they aren't", "they isn't", "we aren't"], resp: 0 },
        { texto: "Is Ana in the classroom? Yes, ___.", opciones: ["he is", "she is", "she's"], resp: 1 },
        { texto: "Am I late? No, ___.", opciones: ["you aren't", "I'm not", "you isn't"], resp: 0 },
      ],
    },
    {
      id: "t3-p4", tipo: "completar", tema: "respuestas-cortas",
      consigna: "Completá las respuestas cortas.",
      banco: ["is", "isn't", "are", "aren't", "am", "not"],
      items: [
        { texto: "Is he Brazilian? Yes, he ___.", resp: ["is"] },
        { texto: "Is she your sister? No, she ___.", resp: [["isn't", "is not"]] },
        { texto: "Are they at school? Yes, they ___.", resp: ["are"] },
        { texto: "Are you Chilean? No, I'm ___.", resp: ["not"] },
        { texto: "Is it a ruler? No, it ___.", resp: [["isn't", "is not"]] },
        { texto: "Are you twelve? Yes, I ___.", resp: ["am"] },
        { texto: "Are we late? No, we ___.", resp: [["aren't", "are not"]] },
      ],
    },
    {
      id: "t3-p5", tipo: "elegir", tema: "a-an",
      consigna: "Elegí a o an.",
      items: [
        { texto: "___ apple", opciones: ["a", "an"], resp: 1 },
        { texto: "___ pen", opciones: ["a", "an"], resp: 0 },
        { texto: "___ egg", opciones: ["a", "an"], resp: 1 },
        { texto: "___ ruler", opciones: ["a", "an"], resp: 0 },
        { texto: "___ orange", opciones: ["a", "an"], resp: 1 },
        { texto: "___ umbrella", opciones: ["a", "an"], resp: 1 },
        { texto: "___ book", opciones: ["a", "an"], resp: 0 },
        { texto: "___ eraser", opciones: ["a", "an"], resp: 1 },
        { texto: "___ red apple", opciones: ["a", "an"], resp: 0 },
        { texto: "___ old book", opciones: ["a", "an"], resp: 1 },
      ],
    },
    {
      id: "t3-p6", tipo: "completar", tema: "a-an",
      consigna: "Completá con a o an.",
      banco: ["a", "an"],
      items: [
        { texto: "It's ___ desk.", resp: ["a"] },
        { texto: "It's ___ elephant.", resp: ["an"] },
        { texto: "There's ___ apple on the desk.", resp: ["an"] },
        { texto: "She's ___ student.", resp: ["a"] },
        { texto: "It's ___ blue pencil case.", resp: ["a"] },
        { texto: "There's ___ orange in my schoolbag.", resp: ["an"] },
      ],
    },
    {
      id: "t3-p7", tipo: "completar", tema: "plurales-regulares",
      consigna: "Escribí el plural.",
      items: [
        { texto: "book → ___", resp: ["books"] },
        { texto: "bus → ___", resp: ["buses"] },
        { texto: "box → ___", resp: ["boxes"] },
        { texto: "city → ___", resp: ["cities"] },
        { texto: "boy → ___", resp: ["boys"] },
        { texto: "watch → ___", resp: ["watches"] },
        { texto: "baby → ___", resp: ["babies"] },
        { texto: "knife → ___", resp: ["knives"] },
        { texto: "class → ___", resp: ["classes"] },
        { texto: "day → ___", resp: ["days"] },
        { texto: "tomato → ___", resp: ["tomatoes"] },
        { texto: "leaf → ___", resp: ["leaves"] },
      ],
    },
    {
      id: "t3-p8", tipo: "unir", tema: "plurales-irregulares",
      consigna: "Uní cada palabra con su plural.",
      pares: [
        ["man", "men"],
        ["woman", "women"],
        ["child", "children"],
        ["person", "people"],
        ["foot", "feet"],
        ["tooth", "teeth"],
        ["mouse", "mice"],
      ],
    },
    {
      id: "t3-p9", tipo: "elegir", tema: "plurales-irregulares",
      consigna: "Elegí el plural correcto.",
      items: [
        { texto: "child →", opciones: ["childs", "children"], resp: 1 },
        { texto: "sheep →", opciones: ["sheep", "sheeps"], resp: 0 },
        { texto: "tooth →", opciones: ["tooths", "teeth"], resp: 1 },
        { texto: "person →", opciones: ["people", "persons"], resp: 0 },
        { texto: "man →", opciones: ["mans", "men"], resp: 1 },
        { texto: "potato →", opciones: ["potatos", "potatoes"], resp: 1 },
        { texto: "family →", opciones: ["familys", "families"], resp: 1 },
      ],
    },
    {
      id: "t3-p10", tipo: "completar", tema: "plurales-irregulares",
      consigna: "Completá con el plural de la palabra entre paréntesis.",
      items: [
        { texto: "There are three ___ in the park. (child)", resp: ["children"] },
        { texto: "There are five ___ on the desk. (box)", resp: ["boxes"] },
        { texto: "There are four ___ in the room. (woman)", resp: ["women"] },
        { texto: "There are two ___ at the school. (bus)", resp: ["buses"] },
        { texto: "There are ten ___ in the class. (person)", resp: ["people"] },
        { texto: "There are thirty ___ in my school. (student)", resp: ["students"] },
      ],
    },
    {
      id: "t3-p11", tipo: "vf", tema: "respuestas-cortas",
      consigna: "Leé el diálogo. Marcá True (verdadero) o False (falso).",
      texto: "Lucía: Hi! Are you new?\nEmma: Yes, I am. I'm Emma.\nLucía: Are you from England?\nEmma: No, I'm not. I'm from Canada. I'm Canadian.\nLucía: Is your English teacher nice?\nEmma: Yes, she is. She's great!",
      items: [
        { texto: "Emma is new.", resp: true },
        { texto: "Emma is from England.", resp: false },
        { texto: "Emma is Canadian.", resp: true },
        { texto: "The English teacher isn't nice.", resp: false },
      ],
    },
  ],

  examen: {
    titulo: "Examen 3er Trimestre",
    ejercicios: [
      {
        id: "t3-e1", tipo: "completar",
        consigna: "Completá las preguntas con Am, Is o Are.",
        banco: ["Am", "Is", "Are"],
        items: [
          { texto: "___ you twelve?", resp: ["are"] },
          { texto: "___ he from Uruguay?", resp: ["is"] },
          { texto: "___ I late?", resp: ["am"] },
          { texto: "___ it a ruler?", resp: ["is"] },
          { texto: "___ they Argentinian?", resp: ["are"] },
        ],
      },
      {
        id: "t3-e2", tipo: "elegir",
        consigna: "Elegí la respuesta corta correcta.",
        items: [
          { texto: "Are you a student? Yes, ___.", opciones: ["I am", "I'm", "you are"], resp: 0 },
          { texto: "Is Lucas Chilean? No, ___.", opciones: ["she isn't", "he isn't", "he aren't"], resp: 1 },
          { texto: "Is it blue? Yes, ___.", opciones: ["it is", "it's", "is it"], resp: 0 },
          { texto: "Are they in the classroom? No, ___.", opciones: ["they isn't", "they aren't", "they not"], resp: 1 },
          { texto: "Is Paula your friend? Yes, ___.", opciones: ["she's", "he is", "she is"], resp: 2 },
        ],
      },
      {
        id: "t3-e3", tipo: "ordenar",
        consigna: "Ordená las palabras y escribí la pregunta.",
        items: [
          { texto: "she / is / thirteen / ?", resp: "Is she thirteen?" },
          { texto: "from / you / are / Peru / ?", resp: "Are you from Peru?" },
          { texto: "a book / it / is / ?", resp: "Is it a book?" },
        ],
      },
      {
        id: "t3-e4", tipo: "elegir",
        consigna: "Elegí a o an.",
        items: [
          { texto: "___ orange", opciones: ["a", "an"], resp: 1 },
          { texto: "___ chair", opciones: ["a", "an"], resp: 0 },
          { texto: "___ egg", opciones: ["a", "an"], resp: 1 },
          { texto: "___ notebook", opciones: ["a", "an"], resp: 0 },
          { texto: "___ umbrella", opciones: ["a", "an"], resp: 1 },
          { texto: "___ green apple", opciones: ["a", "an"], resp: 0 },
        ],
      },
      {
        id: "t3-e5", tipo: "completar",
        consigna: "Escribí el plural.",
        items: [
          { texto: "pen → ___", resp: ["pens"] },
          { texto: "box → ___", resp: ["boxes"] },
          { texto: "baby → ___", resp: ["babies"] },
          { texto: "key → ___", resp: ["keys"] },
          { texto: "watch → ___", resp: ["watches"] },
          { texto: "knife → ___", resp: ["knives"] },
        ],
      },
      {
        id: "t3-e6", tipo: "unir",
        consigna: "Uní cada palabra con su plural.",
        pares: [
          ["child", "children"],
          ["woman", "women"],
          ["person", "people"],
          ["foot", "feet"],
          ["man", "men"],
        ],
      },
    ],
  },
};
