/* ================================================================
   ✏️  AQUÍ PUEDES PERSONALIZAR TODO EL TEXTO DE LA CARTA
   Solo cambia lo que está entre comillas. No borres las comas.
   ================================================================ */

window.CONFIG = {
  // Su nombre
  nombre: "Daniela",
  nombreCompleto: "Daniela Velandia",

  // Nombre grande que aparece sobre el sobre, justo antes de abrir la carta
  nombreSobre: "Daninininini",

  // Tu firma al final de la carta (pon tu nombre)
  firma: "Te amo, Amor",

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

  // Saludo con el que empieza la carta (se escribe solo, como a mano)
  saludo: "Querida Velandix:",

  // La carta: cada línea entre comillas es un párrafo.
  carta: [
    "No sé ni cómo empezar esto, no es que me la pase haciendo esto. Pero bueno, lo voy a intentar.",
    "First, quiero que sepas que de verdad verdad te amo con todo mi corazón, literalmente en este momento puedo decirte que eres la persona más importante y especial que tengo en mi vida, de hecho no sé qué haría sin ti, no sé cómo hubiera hecho sin haberte conocido aquel jueves en Carpas, magnífico lugar (solo es magnífico porque ahí conocí a la niña que hace trampa con los ojos).",
    "Lit desde ese día me enamoré de ti, sin saber que me estaba enamorando de la niña más tierna, cariñosa, especial, un poco gruñona, pero sobre todo la mujer más linda de este mundo, y no solo digo linda de físico, sino linda en todos los aspectos posibles.",
    "Amo verte cumpliendo cada cosa que te propones: te propusiste pasar Física y, tal cual, lo lograste. Eres esa niña que es de admirar, una personita súper inteligente, sin hablar mierda, la niña más inteligente que conozco.",
    "¿Sabes qué más amo de ti? Pues qué embarrada, porque amo todo de ti, no hay nada que no ame. Amo tu forma de ser, amo cómo hablas, amo esa espontaneidad que tienes… bueno, si me pongo acá a decir todas las cosas no hay cuándo acabe.",
    "¿Sabes quién es la persona más feliz del mundo? Pues sí, yo. Me siento feliz de tener a la mujer que tanto le pedí a Dios al lado mío, el motor de mi vida se podría decir, esa persona que le pone la chispa de felicidad a mi día sin pedírselo, o bueno, creo que ni te das cuenta de lo feliz que me haces día tras día.",
    "Y ojalá nunca, pero nunca, nos separemos. No me quiero separar de ti ni en esta ni en otra vida, que esto sea para siempre, porfiiiii.",
    "Gracias por ser esa razón para siempre sonreír. Gracias por ser mi único lugar seguro. Gracias por aguantarme. Gracias por estar en mi vida. Gracias por dejarme entrar en tu vida. En fin, gracias por existir (mándales las gracias a tus papás por hacerte, plisss jejeje).",
    "Te extraño, Danininini. Y te amo de acá al infinito a pasitos de tortuga."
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
