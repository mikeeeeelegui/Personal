/* ================================================================
   ✏️  AQUÍ PUEDES PERSONALIZAR TODO EL TEXTO DE LA CARTA
   Solo cambia lo que está entre comillas. No borres las comas.
   ================================================================ */

window.CONFIG = {
  // Su nombre
  nombre: "Daniela",
  nombreCompleto: "Daniela Velandia",

  // Tu firma al final de la carta (pon tu nombre)
  firma: "Tu amor, siempre",

  // Fecha y hora del primer mensaje (se usa en el contador de la carta).
  // Formato: "AAAA-MM-DDTHH:MM:00-05:00"  (el -05:00 es la hora de Colombia)
  // Si la dejas vacía "", el contador no aparece.
  fechaInicio: "2026-02-18T11:45:00-05:00",

  /* ============== EL JUEGO (los 5 niveles) ============== */
  juego: {
    // Contraseña que salta todos los niveles y abre la carta directo
    // (no importa si la escribe con mayúsculas o minúsculas)
    contrasena: "Daniniteamo",

    // NIVEL 1 — su nombre. En la máscara, "_" es una letra que ella debe escribir.
    nombreCompleto: "Daniela Velandia Medina",
    mascaraNombre:  "D__ie__ V_l__d_a _e_in_",

    // NIVEL 2 — el día que empezaron a hablar (fecha y hora del primer mensaje)
    inicioHablar: "2026-02-18T11:45:00-05:00",

    // NIVEL 3 — comida favorita (todas las formas que se aceptan como correctas)
    comidaFavorita: ["sushi", "suchi", "sushis", "el sushi"],

    // NIVEL 4 — lugar de la primera cita.
    // ⚠️ ESCRIBE AQUÍ EL LUGAR. Puedes poner varias formas de escribirlo, ej:
    //     primeraCita: ["parque de la 93", "la 93", "parque 93"],
    // Si lo dejas vacío [], el nivel acepta cualquier respuesta (para que nunca se quede trabada).
    primeraCita: ["osaki", "osaki sushi", "el osaki", "en osaki"],
    pistaPrimeraCita: "Pista: fue un lugar de sushi 🍣… empieza por O 😉"
  },

  // La carta: cada línea entre comillas es un párrafo.
  carta: [
    "Hay cosas que no caben en un mensaje de texto, ni en un abrazo rápido antes de despedirnos. Por eso te escribo esto: para que tengas un lugar al que volver cada vez que quieras recordar cuánto te amo.",
    "Desde que llegaste a mi vida, todo tiene otro color. Los días comunes se volvieron especiales solo porque estás en ellos. Tu risa se convirtió en mi sonido favorito y tu forma de mirarme, en mi lugar seguro.",
    "Me enamora cómo eres: tu manera de cuidar a los que quieres, tu fuerza cuando las cosas se ponen difíciles, tu ternura cuando nadie más la ve. Me enamoran tus manías, tus silencios y hasta tus días grises, porque también son tuyos.",
    "Contigo aprendí que el amor no es solo sentir mariposas, sino elegir a alguien todos los días. Y yo te elijo a ti. Hoy, mañana y todos los días que la vida me regale.",
    "Gracias por quedarte, por tenerme paciencia, por creer en mí incluso cuando yo no lo hago. Gracias por ser mi compañera, mi mejor amiga y el amor de mi vida.",
    "No sé qué nos traiga el futuro, pero sé con quién quiero vivirlo. Y si alguna vez dudas de lo que significas para mí, vuelve a esta carta. Aquí va a estar, esperándote, igual que yo."
  ],

  // Razones por las que la amas (las tarjetas que se voltean)
  razones: [
    "Tu sonrisa, que me arregla cualquier día.",
    "La forma en que me miras cuando crees que no me doy cuenta.",
    "Tu corazón enorme y lo bien que cuidas a quienes quieres.",
    "Porque contigo puedo ser yo mismo, sin miedo.",
    "Tu risa, sobre todo cuando no puedes parar.",
    "Lo valiente que eres, aunque a veces no lo veas.",
    "Porque haces que lo simple se sienta mágico.",
    "Porque cada día a tu lado me haces querer ser mejor."
  ],

  // Promesas
  promesas: [
    "Prometo cuidarte en los días buenos y, sobre todo, en los difíciles.",
    "Prometo escucharte siempre, incluso lo que no dices con palabras.",
    "Prometo hacerte reír cuando lo necesites.",
    "Prometo celebrar tus logros como si fueran míos.",
    "Prometo elegirte, una y otra vez, todos los días."
  ],

  // Frase final grande
  fraseFinal: "Eres y serás siempre mi lugar favorito en el mundo."
};
