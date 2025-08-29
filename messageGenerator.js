// messageGenerator.js

// Arrays con partes del mensaje
const saludos = ["¡Hola!", "¡Buenas!", "¡Hey!", "¡Saludos!", "¡Qué tal!"];
const consejos = [
  "Confía en ti mismo.",
  "Sigue aprendiendo cada día.",
  "Los errores son oportunidades.",
  "Nunca te rindas.",
  "Aprovecha el momento."
];
const frases = [
  "“El futuro pertenece a quienes creen en la belleza de sus sueños.” – Eleanor Roosevelt",
  "“Todo parece imposible hasta que se hace.” – Nelson Mandela",
  "“Sé el cambio que quieres ver en el mundo.” – Mahatma Gandhi",
  "“No cuentes los días, haz que los días cuenten.” – Muhammad Ali",
  "“La creatividad es la inteligencia divirtiéndose.” – Albert Einstein"
];

// Función para elegir un elemento aleatorio
function elegirAleatorio(arr) {
  const index = Math.floor(Math.random() * arr.length);
  return arr[index];
}

// Función principal
function generarMensaje() {
  const saludo = elegirAleatorio(saludos);
  const consejo = elegirAleatorio(consejos);
  const frase = elegirAleatorio(frases);

  console.log(`${saludo}\n💡 Consejo: ${consejo}\n📜 Frase: ${frase}`);
}

// Ejecutar el mensaje
generarMensaje();
