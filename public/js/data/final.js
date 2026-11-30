// EXAMEN FINAL — Integra todos los contenidos del año (Welcome + Unit 1).
// (El formato de los datos está explicado en t1.js)

export default {
  id: "final",
  titulo: "Examen Final",
  resumen: "Todos los contenidos del año: saludos, instrucciones, colores, objetos, números, días y meses, pronombres, to be, nacionalidades, there is / are, preguntas, a / an y plurales.",
  ejercicios: [
    {
      id: "f-e1", tipo: "completar",
      consigna: "Completá el diálogo con las palabras del recuadro.",
      banco: ["morning", "name", "How", "fine", "meet"],
      items: [
        { texto: "A: Good ___, Mrs Ruiz.", resp: ["morning"] },
        { texto: "B: Good morning! What's your ___?", resp: ["name"] },
        { texto: "A: I'm Joaquín. ___ are you?", resp: ["how"] },
        { texto: "B: I'm ___, thank you.", resp: ["fine"] },
        { texto: "A: Nice to ___ you.", resp: ["meet"] },
      ],
    },
    {
      id: "f-e2", tipo: "unir",
      consigna: "Uní cada palabra con su significado.",
      pares: [
        ["Open your book.", "Abrí tu libro."],
        ["Stand up.", "Parate."],
        ["purple", "violeta"],
        ["ruler", "regla"],
        ["schoolbag", "mochila"],
        ["Wednesday", "miércoles"],
      ],
    },
    {
      id: "f-e3", tipo: "completar",
      consigna: "Escribí los números en letras.",
      items: [
        { texto: "13 → ___", resp: ["thirteen"] },
        { texto: "40 → ___", resp: ["forty"] },
        { texto: "27 → ___", resp: [["twenty-seven", "twenty seven"]] },
        { texto: "100 → ___", resp: [["one hundred", "a hundred"]] },
      ],
    },
    {
      id: "f-e4", tipo: "completar",
      consigna: "Completá con el día o el mes que falta.",
      items: [
        { texto: "Monday, ___, Wednesday", resp: ["Tuesday"] },
        { texto: "Friday, ___, Sunday", resp: ["Saturday"] },
        { texto: "March, ___, May", resp: ["April"] },
        { texto: "September, ___, November", resp: ["October"] },
      ],
    },
    {
      id: "f-e5", tipo: "completar",
      consigna: "Completá con am, is o are.",
      banco: ["am", "is", "are"],
      items: [
        { texto: "I ___ thirteen years old.", resp: ["am"] },
        { texto: "My teacher ___ from Spain.", resp: ["is"] },
        { texto: "We ___ in the classroom.", resp: ["are"] },
        { texto: "It ___ a yellow pencil.", resp: ["is"] },
        { texto: "They ___ my friends.", resp: ["are"] },
      ],
    },
    {
      id: "f-e6", tipo: "completar",
      consigna: "Pasá a negativo. Escribí isn't, aren't o am not.",
      banco: ["isn't", "aren't", "am not"],
      items: [
        { texto: "She is Italian. → She ___ Italian.", resp: [["isn't", "is not"]] },
        { texto: "I am late. → I ___ late.", resp: [["am not"]] },
        { texto: "They are at home. → They ___ at home.", resp: [["aren't", "are not"]] },
      ],
    },
    {
      id: "f-e7", tipo: "completar",
      consigna: "Escribí la nacionalidad.",
      banco: ["Argentinian", "Brazilian", "English", "Japanese"],
      items: [
        { texto: "Ana is from Argentina. She's ___.", resp: [["Argentinian", "Argentine"]] },
        { texto: "João is from Brazil. He's ___.", resp: ["Brazilian"] },
        { texto: "Harry is from England. He's ___.", resp: ["English"] },
        { texto: "Yuki is from Japan. She's ___.", resp: ["Japanese"] },
      ],
    },
    {
      id: "f-e8", tipo: "elegir",
      consigna: "Elegí la opción correcta.",
      items: [
        { texto: "There ___ a board in my classroom.", opciones: ["is", "are"], resp: 0 },
        { texto: "There ___ twenty desks.", opciones: ["is", "are"], resp: 1 },
        { texto: "___ there a computer?", opciones: ["Is", "Are"], resp: 0 },
        { texto: "Are there any books? No, there ___.", opciones: ["isn't", "aren't"], resp: 1 },
      ],
    },
    {
      id: "f-e9", tipo: "elegir",
      consigna: "Elegí la respuesta corta correcta.",
      items: [
        { texto: "Are you from Diamante? Yes, ___.", opciones: ["I am", "I'm", "you are"], resp: 0 },
        { texto: "Is Mateo twelve? No, ___.", opciones: ["she isn't", "he isn't", "he aren't"], resp: 1 },
        { texto: "Is it a pen? Yes, ___.", opciones: ["it's", "it is", "is it"], resp: 1 },
        { texto: "Are they Chilean? No, ___.", opciones: ["they aren't", "they isn't", "they not"], resp: 0 },
      ],
    },
    {
      id: "f-e10", tipo: "elegir",
      consigna: "Elegí a o an.",
      items: [
        { texto: "___ apple", opciones: ["a", "an"], resp: 1 },
        { texto: "___ pencil", opciones: ["a", "an"], resp: 0 },
        { texto: "___ eraser", opciones: ["a", "an"], resp: 1 },
        { texto: "___ desk", opciones: ["a", "an"], resp: 0 },
      ],
    },
    {
      id: "f-e11", tipo: "completar",
      consigna: "Escribí el plural.",
      items: [
        { texto: "chair → ___", resp: ["chairs"] },
        { texto: "box → ___", resp: ["boxes"] },
        { texto: "city → ___", resp: ["cities"] },
        { texto: "child → ___", resp: ["children"] },
        { texto: "man → ___", resp: ["men"] },
        { texto: "person → ___", resp: ["people"] },
      ],
    },
    {
      id: "f-e12", tipo: "vf",
      consigna: "Leé el texto. Marcá True (verdadero) o False (falso).",
      texto: "Hello! My name is Camila. I'm fourteen years old and I'm from Diamante, Argentina. My favourite colour is light blue. My birthday is in October. At school, there are twenty-eight students in my class. There's a big board, but there aren't any computers. My best friend is Tiago. He isn't Argentinian. He's from Brazil.",
      items: [
        { texto: "Camila is fourteen.", resp: true },
        { texto: "Her favourite colour is red.", resp: false },
        { texto: "Her birthday is in October.", resp: true },
        { texto: "There are computers in the classroom.", resp: false },
        { texto: "Tiago is Brazilian.", resp: true },
      ],
    },
  ],
};
