// 2do TRIMESTRE — Unidad 1 (Champions Starter), primera parte
// Contenidos del programa: Pronombres personales. Información personal.
// Verbo TO BE: formas afirmativa y negativa. Países y nacionalidades.
// Existencial "There" (afirmativa, negativa, interrogativa).
// (El formato de los datos está explicado en t1.js)

export default {
  id: "t2",
  numero: 2,
  titulo: "2do Trimestre",
  unidad: "Unit 1 (parte 1)",
  resumen: "Pronombres personales, información personal, verbo to be (afirmativo y negativo), países y nacionalidades, there is / there are.",
  contenidos: [
    "Pronombres personales",
    "Verbo to be: forma afirmativa",
    "Verbo to be: forma negativa",
    "Información personal",
    "Países y nacionalidades",
    "There is / There are",
  ],

  temas: [
    {
      id: "pronombres",
      titulo: "Personal pronouns — Pronombres personales",
      bloques: [
        { tipo: "p", texto: "Los pronombres reemplazan el nombre de una persona, un animal o una cosa." },
        {
          tipo: "tabla",
          cabecera: ["Inglés", "Español", "Ejemplo"],
          filas: [
            ["I", "yo", "I am Lucas."],
            ["you", "vos / tú / usted", "You are my friend."],
            ["he", "él", "Juan → he"],
            ["she", "ella", "María → she"],
            ["it", "eso (cosas y animales)", "the book → it / the dog → it"],
            ["we", "nosotros / nosotras", "Ana and I → we"],
            ["you", "ustedes", "you and Pedro → you"],
            ["they", "ellos / ellas", "Tom and Lucy → they"],
          ],
        },
        { tipo: "nota", texto: "**I** (yo) se escribe siempre con mayúscula. **you** sirve para una persona (vos) y para varias (ustedes). **it** se usa para cosas y animales." },
      ],
    },
    {
      id: "tobe-afirmativo",
      titulo: "Verb to be — Forma afirmativa",
      bloques: [
        { tipo: "p", texto: "El verbo **to be** significa **ser** o **estar**. Tiene tres formas en presente: **am**, **is** y **are**. Se puede escribir en forma larga o en forma corta (contracción)." },
        {
          tipo: "tabla",
          cabecera: ["Forma larga", "Forma corta", "Ejemplo"],
          filas: [
            ["I am", "I'm", "I'm twelve."],
            ["You are", "You're", "You're my friend."],
            ["He is", "He's", "He's from Chile."],
            ["She is", "She's", "She's in the classroom."],
            ["It is", "It's", "It's a pen."],
            ["We are", "We're", "We're students."],
            ["You are", "You're", "You're in 1st year."],
            ["They are", "They're", "They're Brazilian."],
          ],
        },
        { tipo: "p", texto: "**Truco para recordar:** I → **am** / he, she, it → **is** / you, we, they → **are**." },
        { tipo: "nota", texto: "Para decir la edad usamos **to be**: I'm thirteen. (Tengo trece años.) No usamos \"have\"." },
      ],
    },
    {
      id: "tobe-negativo",
      titulo: "Verb to be — Forma negativa",
      bloques: [
        { tipo: "p", texto: "Para hacer una oración negativa agregamos **not** después de am, is o are." },
        {
          tipo: "tabla",
          cabecera: ["Forma larga", "Forma corta", "Ejemplo"],
          filas: [
            ["I am not", "I'm not", "I'm not from Spain."],
            ["You are not", "You aren't", "You aren't late."],
            ["He is not", "He isn't", "He isn't my brother."],
            ["She is not", "She isn't", "She isn't twelve."],
            ["It is not", "It isn't", "It isn't a pencil."],
            ["We are not", "We aren't", "We aren't at school."],
            ["You are not", "You aren't", "You aren't in my class."],
            ["They are not", "They aren't", "They aren't Italian."],
          ],
        },
        { tipo: "nota", texto: "Con **I** no existe \"I amn't\". Siempre es **I'm not** o **I am not**." },
      ],
    },
    {
      id: "info-personal",
      titulo: "Personal information — Información personal",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["Pregunta", "Respuesta"],
          filas: [
            ["What's your name? (¿Cómo te llamás?)", "My name's Martina. / I'm Martina."],
            ["How old are you? (¿Cuántos años tenés?)", "I'm thirteen (years old)."],
            ["Where are you from? (¿De dónde sos?)", "I'm from Argentina."],
            ["What's your nationality? (¿Cuál es tu nacionalidad?)", "I'm Argentinian."],
            ["What's your favourite colour? (¿Cuál es tu color favorito?)", "It's purple."],
          ],
        },
        { tipo: "p", texto: "**Modelo de presentación personal:**" },
        {
          tipo: "ejemplos",
          items: [
            "Hi! My name is Martina. I'm thirteen years old. I'm from Argentina. I'm Argentinian. I live in Diamante, Entre Ríos. My favourite colour is purple.",
          ],
        },
      ],
    },
    {
      id: "paises",
      titulo: "Countries and nationalities — Países y nacionalidades",
      bloques: [
        {
          tipo: "tabla",
          cabecera: ["País (Country)", "Nacionalidad (Nationality)", "País (Country)", "Nacionalidad (Nationality)"],
          filas: [
            ["Argentina", "Argentinian", "Spain", "Spanish"],
            ["Brazil", "Brazilian", "England", "English"],
            ["Chile", "Chilean", "the UK", "British"],
            ["Uruguay", "Uruguayan", "the USA", "American"],
            ["Paraguay", "Paraguayan", "Italy", "Italian"],
            ["Peru", "Peruvian", "France", "French"],
            ["Mexico", "Mexican", "Germany", "German"],
            ["Canada", "Canadian", "China", "Chinese"],
            ["Australia", "Australian", "Japan", "Japanese"],
          ],
        },
        { tipo: "p", texto: "Los países y las nacionalidades se escriben **siempre con mayúscula**: I'm **A**rgentinian." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "Where are you from? — I'm from Brazil. I'm Brazilian.",
            "Pierre is from France. He's French.",
            "Yuki and Ken are from Japan. They're Japanese.",
          ],
        },
        { tipo: "nota", texto: "Después de **from** va el **país** (from Italy). Sin from, va la **nacionalidad** (I'm Italian)." },
      ],
    },
    {
      id: "there",
      titulo: "There is / There are — Hay",
      bloques: [
        { tipo: "p", texto: "**There is** y **There are** significan **hay**. Usamos **There is** con una sola cosa (singular) y **There are** con varias cosas (plural)." },
        {
          tipo: "tabla",
          cabecera: ["", "Singular (una cosa)", "Plural (varias cosas)"],
          filas: [
            ["Afirmativa", "There is (There's) a board.", "There are two windows."],
            ["Negativa", "There isn't a computer.", "There aren't any books."],
            ["Pregunta", "Is there a map?", "Are there any pens?"],
            ["Respuesta corta", "Yes, there is. / No, there isn't.", "Yes, there are. / No, there aren't."],
          ],
        },
        { tipo: "p", texto: "Para preguntar cantidad: **How many** + cosa en plural + **are there?** — How many students are there? — There are thirty." },
        {
          tipo: "ejemplos",
          titulo: "Ejemplos",
          items: [
            "There's a red pen on the desk. (Hay una lapicera roja en el banco.)",
            "There are twenty chairs in the classroom.",
            "Is there a TV? — No, there isn't.",
            "Are there any windows? — Yes, there are.",
          ],
        },
        { tipo: "nota", texto: "En las negativas y preguntas en plural usamos **any**: There aren't **any** books. / Are there **any** pens?" },
      ],
    },
  ],

  practica: [
    {
      id: "t2-p1", tipo: "elegir", tema: "pronombres",
      consigna: "Elegí el pronombre correcto.",
      items: [
        { texto: "María → ___", opciones: ["he", "she", "it", "they"], resp: 1 },
        { texto: "Carlos → ___", opciones: ["he", "she", "it", "we"], resp: 0 },
        { texto: "the dog → ___", opciones: ["he", "she", "it", "they"], resp: 2 },
        { texto: "Pedro and I → ___", opciones: ["they", "we", "you", "he"], resp: 1 },
        { texto: "Tom and Lucy → ___", opciones: ["we", "she", "it", "they"], resp: 3 },
        { texto: "the pencil → ___", opciones: ["it", "he", "they", "she"], resp: 0 },
        { texto: "Mrs Gómez → ___", opciones: ["he", "she", "we", "it"], resp: 1 },
      ],
    },
    {
      id: "t2-p2", tipo: "completar", tema: "tobe-afirmativo",
      consigna: "Completá con am, is o are.",
      banco: ["am", "is", "are"],
      items: [
        { texto: "I ___ twelve years old.", resp: ["am"] },
        { texto: "She ___ my friend.", resp: ["is"] },
        { texto: "We ___ in the classroom.", resp: ["are"] },
        { texto: "They ___ from Brazil.", resp: ["are"] },
        { texto: "It ___ a red pen.", resp: ["is"] },
        { texto: "He ___ Argentinian.", resp: ["is"] },
        { texto: "You ___ my teacher.", resp: ["are"] },
        { texto: "My name ___ Lucas.", resp: ["is"] },
      ],
    },
    {
      id: "t2-p3", tipo: "completar", tema: "tobe-afirmativo",
      consigna: "Escribí la forma corta (contracción).",
      items: [
        { texto: "I am → ___", resp: ["I'm"] },
        { texto: "She is → ___", resp: ["she's"] },
        { texto: "We are → ___", resp: ["we're"] },
        { texto: "They are → ___", resp: ["they're"] },
        { texto: "He is → ___", resp: ["he's"] },
        { texto: "It is → ___", resp: ["it's"] },
        { texto: "You are → ___", resp: ["you're"] },
      ],
    },
    {
      id: "t2-p4", tipo: "completar", tema: "tobe-negativo",
      consigna: "Pasá las oraciones a negativo. Escribí isn't, aren't o am not.",
      banco: ["isn't", "aren't", "am not"],
      items: [
        { texto: "She is twelve. → She ___ twelve.", resp: [["isn't", "is not"]] },
        { texto: "They are in Spain. → They ___ in Spain.", resp: [["aren't", "are not"]] },
        { texto: "I am Chilean. → I ___ Chilean.", resp: [["am not"]] },
        { texto: "We are friends. → We ___ friends.", resp: [["aren't", "are not"]] },
        { texto: "It is a book. → It ___ a book.", resp: [["isn't", "is not"]] },
        { texto: "You are late. → You ___ late.", resp: [["aren't", "are not"]] },
        { texto: "He is my teacher. → He ___ my teacher.", resp: [["isn't", "is not"]] },
      ],
    },
    {
      id: "t2-p5", tipo: "elegir", tema: "tobe-negativo",
      consigna: "Elegí la opción correcta.",
      items: [
        { texto: "I ___ from Peru.", opciones: ["isn't", "'m not", "aren't"], resp: 1 },
        { texto: "Lucas ___ thirteen.", opciones: ["isn't", "aren't", "am not"], resp: 0 },
        { texto: "My friends ___ at school.", opciones: ["isn't", "aren't", "'m not"], resp: 1 },
        { texto: "The book ___ blue.", opciones: ["aren't", "isn't", "am not"], resp: 1 },
        { texto: "You ___ in my class.", opciones: ["aren't", "isn't", "am not"], resp: 0 },
      ],
    },
    {
      id: "t2-p6", tipo: "unir", tema: "info-personal",
      consigna: "Uní cada pregunta con su respuesta.",
      pares: [
        ["What's your name?", "My name's Lucas."],
        ["How old are you?", "I'm thirteen."],
        ["Where are you from?", "I'm from Argentina."],
        ["What's your nationality?", "I'm Argentinian."],
        ["What's your favourite colour?", "It's green."],
        ["How are you?", "I'm fine, thanks."],
      ],
    },
    {
      id: "t2-p7", tipo: "completar", tema: "info-personal", libre: true,
      consigna: "Completá con tu información personal. (Respuesta libre)",
      items: [
        { texto: "My name is ___.", resp: [""] },
        { texto: "I'm ___ years old.", resp: [""] },
        { texto: "I'm from ___.", resp: [""] },
        { texto: "I'm ___ (nacionalidad).", resp: [""] },
        { texto: "My favourite colour is ___.", resp: [""] },
      ],
    },
    {
      id: "t2-p8", tipo: "completar", tema: "paises",
      consigna: "Escribí la nacionalidad de cada país.",
      banco: ["Argentinian", "Brazilian", "Chilean", "Spanish", "English", "American", "Italian", "Japanese"],
      items: [
        { texto: "Argentina → ___", resp: [["Argentinian", "Argentine"]] },
        { texto: "Brazil → ___", resp: ["Brazilian"] },
        { texto: "Chile → ___", resp: ["Chilean"] },
        { texto: "Spain → ___", resp: ["Spanish"] },
        { texto: "England → ___", resp: ["English"] },
        { texto: "the USA → ___", resp: ["American"] },
        { texto: "Italy → ___", resp: ["Italian"] },
        { texto: "Japan → ___", resp: ["Japanese"] },
      ],
    },
    {
      id: "t2-p9", tipo: "elegir", tema: "paises",
      consigna: "¿País o nacionalidad? Elegí la opción correcta.",
      items: [
        { texto: "Pierre is from France. He's ___.", opciones: ["France", "French"], resp: 1 },
        { texto: "Rosa is from ___.", opciones: ["Mexico", "Mexican"], resp: 0 },
        { texto: "Hans is ___.", opciones: ["Germany", "German"], resp: 1 },
        { texto: "We are from ___.", opciones: ["Uruguay", "Uruguayan"], resp: 0 },
        { texto: "Li is from China. She's ___.", opciones: ["China", "Chinese"], resp: 1 },
        { texto: "Jack and Amy are from ___.", opciones: ["Canada", "Canadian"], resp: 0 },
      ],
    },
    {
      id: "t2-p10", tipo: "elegir", tema: "there",
      consigna: "Elegí la opción correcta.",
      items: [
        { texto: "There ___ a board in the classroom.", opciones: ["is", "are"], resp: 0 },
        { texto: "There ___ thirty chairs.", opciones: ["is", "are"], resp: 1 },
        { texto: "There ___ a computer.", opciones: ["is", "are"], resp: 0 },
        { texto: "There ___ two windows.", opciones: ["is", "are"], resp: 1 },
        { texto: "___ there a map?", opciones: ["Is", "Are"], resp: 0 },
        { texto: "___ there any books?", opciones: ["Is", "Are"], resp: 1 },
        { texto: "Is there a TV? No, there ___.", opciones: ["isn't", "aren't"], resp: 0 },
        { texto: "Are there any pens? Yes, there ___.", opciones: ["is", "are"], resp: 1 },
      ],
    },
    {
      id: "t2-p11", tipo: "completar", tema: "there",
      consigna: "Pasá a negativo. Escribí isn't o aren't.",
      banco: ["isn't", "aren't"],
      items: [
        { texto: "There is a cat. → There ___ a cat.", resp: [["isn't", "is not"]] },
        { texto: "There are two doors. → There ___ two doors.", resp: [["aren't", "are not"]] },
        { texto: "There is a computer. → There ___ a computer.", resp: [["isn't", "is not"]] },
        { texto: "There are ten books. → There ___ ten books.", resp: [["aren't", "are not"]] },
        { texto: "There is a map. → There ___ a map.", resp: [["isn't", "is not"]] },
      ],
    },
    {
      id: "t2-p12", tipo: "vf", tema: "there",
      consigna: "Leé el texto. Marcá True (verdadero) o False (falso).",
      texto: "Hello! I'm Valentina. I'm thirteen and I'm from Diamante, Argentina. This is my classroom. It's big. There are twenty-five students in my class. There's a big board and there are two windows. There isn't a computer, but there's a TV. My teacher's name is Mrs Ríos. She's very nice.",
      items: [
        { texto: "Valentina is twelve.", resp: false },
        { texto: "She's from Argentina.", resp: true },
        { texto: "There are twenty-five students in the class.", resp: true },
        { texto: "There's a computer in the classroom.", resp: false },
        { texto: "There are two windows.", resp: true },
        { texto: "The teacher's name is Mr Ríos.", resp: false },
      ],
    },
  ],

  examen: {
    titulo: "Examen 2do Trimestre",
    ejercicios: [
      {
        id: "t2-e1", tipo: "elegir",
        consigna: "Elegí el pronombre correcto.",
        items: [
          { texto: "Sofía → ___", opciones: ["he", "she", "it"], resp: 1 },
          { texto: "Mr Díaz → ___", opciones: ["he", "she", "they"], resp: 0 },
          { texto: "the cat → ___", opciones: ["she", "it", "we"], resp: 1 },
          { texto: "Juan and I → ___", opciones: ["they", "we", "you"], resp: 1 },
          { texto: "Ana and Luis → ___", opciones: ["we", "it", "they"], resp: 2 },
        ],
      },
      {
        id: "t2-e2", tipo: "completar",
        consigna: "Completá con am, is o are.",
        banco: ["am", "is", "are"],
        items: [
          { texto: "I ___ from Argentina.", resp: ["am"] },
          { texto: "He ___ my friend.", resp: ["is"] },
          { texto: "They ___ students.", resp: ["are"] },
          { texto: "It ___ a blue pen.", resp: ["is"] },
          { texto: "We ___ thirteen.", resp: ["are"] },
          { texto: "She ___ Italian.", resp: ["is"] },
        ],
      },
      {
        id: "t2-e3", tipo: "completar",
        consigna: "Pasá a negativo. Escribí isn't, aren't o am not.",
        banco: ["isn't", "aren't", "am not"],
        items: [
          { texto: "He is Chilean. → He ___ Chilean.", resp: [["isn't", "is not"]] },
          { texto: "We are in the classroom. → We ___ in the classroom.", resp: [["aren't", "are not"]] },
          { texto: "I am twelve. → I ___ twelve.", resp: [["am not"]] },
          { texto: "It is red. → It ___ red.", resp: [["isn't", "is not"]] },
          { texto: "They are from Peru. → They ___ from Peru.", resp: [["aren't", "are not"]] },
        ],
      },
      {
        id: "t2-e4", tipo: "completar",
        consigna: "Escribí la nacionalidad.",
        banco: ["Brazilian", "Argentinian", "French", "Mexican", "British"],
        items: [
          { texto: "I'm from Argentina. I'm ___.", resp: [["Argentinian", "Argentine"]] },
          { texto: "Pedro is from Brazil. He's ___.", resp: ["Brazilian"] },
          { texto: "Marie is from France. She's ___.", resp: ["French"] },
          { texto: "Carlos is from Mexico. He's ___.", resp: ["Mexican"] },
          { texto: "Tom is from the UK. He's ___.", resp: ["British"] },
        ],
      },
      {
        id: "t2-e5", tipo: "elegir",
        consigna: "Elegí la opción correcta.",
        items: [
          { texto: "There ___ a desk.", opciones: ["is", "are"], resp: 0 },
          { texto: "There ___ five books.", opciones: ["is", "are"], resp: 1 },
          { texto: "There ___ a computer. (negativo)", opciones: ["isn't", "aren't"], resp: 0 },
          { texto: "___ there any chairs?", opciones: ["Is", "Are"], resp: 1 },
          { texto: "Is there a board? Yes, there ___.", opciones: ["is", "are"], resp: 0 },
        ],
      },
      {
        id: "t2-e6", tipo: "vf",
        consigna: "Leé el texto. Marcá True (verdadero) o False (falso).",
        texto: "Hi! My name is Bruno. I'm twelve years old. I'm from Paraná, Argentina. My best friend is Sam. He isn't Argentinian. He's from England. He's English. In our classroom there are thirty students. There isn't a TV, but there are two big boards.",
        items: [
          { texto: "Bruno is twelve.", resp: true },
          { texto: "Sam is Argentinian.", resp: false },
          { texto: "Sam is from England.", resp: true },
          { texto: "There are thirty students in the classroom.", resp: true },
          { texto: "There is a TV in the classroom.", resp: false },
        ],
      },
    ],
  },
};
