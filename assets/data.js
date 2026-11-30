/* ==========================================================
   MIDI · Plan de entrenamiento — contenido
   Todo el contenido del sitio vive aquí. Editar y hacer push.
   ========================================================== */
window.MIDI = {
  inicio: "2026-11-30",

  /* ---------- Rutina diaria (se marca todos los días) ---------- */
  rutina: [
    { id: "paseo",    t: "Paseo de olfateo",            d: "25–30 min · despacio, que huela todo", h: "Mañana" },
    { id: "comida",   t: "Desayuno trabajado",          d: "En dispensador o esparcido en el pasto", h: "Mañana" },
    { id: "entreno1", t: "Entreno corto #1",            d: "5 min · ejercicios del día",            h: "Mediodía" },
    { id: "ejercicio",t: "Ejercicio fuerte",            d: "20 min · Jolly Ball, tira y afloja con reglas, correr", h: "Tarde" },
    { id: "entreno2", t: "Entreno corto #2",            d: "5 min · ejercicios del día",            h: "Tarde" },
    { id: "masticar", t: "Masticar",                    d: "15 min · Kong congelado o hueso apto",  h: "Noche" },
    { id: "siesta",   t: "Siestas en su espacio",       d: "Necesita 16–18 h de sueño al día",      h: "Todo el día" },
    { id: "noche",    t: "Durmió adentro",              d: "Nunca sola en el patio de noche",       h: "Noche" }
  ],

  /* ---------- Incidentes (contadores diarios) ---------- */
  incidentes: [
    { id: "manos",   t: "Mordió manos",            p: "manos" },
    { id: "saltos",  t: "Saltó encima de alguien", p: "salta" },
    { id: "ladridos",t: "Ladró a quien pasa",      p: "ladra" },
    { id: "gruñido", t: "Gruñó o se puso rígida",  p: "gruñe" },
    { id: "sola",    t: "Lloró o golpeó estando sola", p: "sola" },
    { id: "mordida", t: "Se lanzó a morder a alguien", p: "mordida", alerta: true }
  ],

  /* ---------- Biblioteca de ejercicios ---------- */
  ejercicios: {
    si: {
      n: "Marcador «¡Sí!»", tag: "Base",
      obj: "Que «sí» signifique: eso que acabas de hacer se gana un premio. Es la herramienta con la que se enseña todo lo demás.",
      pasos: [
        "Ten 10 premios pequeños en la mano (pedacitos de su concentrado sirven).",
        "Di «¡sí!» con voz clara y en menos de 1 segundo dale un premio. Ella no tiene que hacer nada.",
        "Haz 20 repeticiones, en dos o tres tandas.",
        "Prueba: di «sí» cuando esté mirando a otro lado. Si gira rápido hacia ti, está cargado."
      ],
      exito: "Gira la cabeza hacia ti apenas oye «sí».",
      error: "Decir «sí» sin dar premio. Cada «sí» siempre paga."
    },
    cama: {
      n: "«A tu cama»", tag: "Calma",
      obj: "Un lugar a donde ir en vez de saltar, ladrar o perseguir. Es la respuesta a casi todos los problemas.",
      pasos: [
        "Tira un premio sobre la cama. Cuando se sube: «sí» y otro premio sobre la cama.",
        "10 repeticiones. Cuando ya va sola hacia la cama, di «a tu cama» justo antes de tirar el premio.",
        "Luego solo señala la cama sin tirar nada; paga cuando llegue.",
        "Suma tiempo: 5 s, 10 s, 30 s, 1 min echada en la cama antes del premio.",
        "Termina con «libre» para que sepa que se puede ir."
      ],
      exito: "Va a la cama con la palabra desde 3 m y se queda 1 minuto.",
      error: "Usar la cama como castigo. La cama siempre es un buen lugar."
    },
    sienta: {
      n: "«Sienta»", tag: "Obediencia",
      obj: "La posición por defecto: sentarse es la forma de pedir las cosas.",
      pasos: [
        "Premio frente a su nariz. Sube la mano despacio hacia atrás, por encima de su cabeza.",
        "Cuando la cola toca el piso: «sí» + premio.",
        "Después de 5 aciertos, haz el mismo gesto con la mano vacía y paga con la otra mano.",
        "Luego di «sienta» una vez antes del gesto. Poco a poco el gesto se hace más pequeño."
      ],
      exito: "Se sienta con la palabra 8 de cada 10 veces.",
      error: "Repetir «sienta, sienta, sienta». Se dice una vez; si no lo hace, ayúdala con el gesto."
    },
    saludo: {
      n: "Saludo con 4 patas", tag: "Modales",
      obj: "Que aprenda que saltar no le da atención y sentarse sí.",
      pasos: [
        "Entra a la casa. Si salta, date la vuelta, cruza los brazos y quédate en silencio.",
        "Cuando las 4 patas tocan el piso (o se sienta): «sí», agáchate y salúdala con calma.",
        "Si vuelve a saltar, levántate y date la vuelta otra vez.",
        "Sal y entra 5 veces seguidas. Después hazlo con Richi."
      ],
      exito: "Se sienta sola cuando te ve llegar.",
      error: "Empujarla con las rodillas o con las manos: para ella eso es juego."
    },
    guacal: {
      n: "Guacal feliz · estar solita", tag: "Soledad",
      obj: "Que estar sola sea tranquilo y no una crisis. Este ejercicio ataca de raíz lo de la ventana.",
      pasos: [
        "Pon el guacal en tu cuarto con una cobija. Tira premios adentro y deja que entre y salga sola.",
        "Dale las comidas adentro del guacal con la puerta abierta.",
        "Dale un Kong congelado adentro, cierra la puerta 1 minuto y quédate sentado al lado.",
        "Sal del cuarto: 1 → 3 → 5 → 10 → 20 → 30 minutos. Vuelve ANTES de que llore.",
        "Si llora, la próxima vez usa la mitad del tiempo. Ábrele solo después de 3 segundos de silencio."
      ],
      exito: "30 minutos sola, tranquila, sin llorar.",
      error: "Avanzar tiempo muy rápido o salir con despedidas largas. Salir y volver es algo aburrido."
    },
    calma: {
      n: "Protocolo de calma", tag: "Calma",
      obj: "Enseñarle que no hacer nada también se gana premio. Clave para un Heeler acelerado.",
      pasos: [
        "Siéntate con el celular o un libro. Ella está con correa junto a su cama.",
        "Cada vez que se eche, suspire o apoye la cabeza: pon un premio entre sus patas, en silencio.",
        "No le hables ni la mires mucho. 5 minutos.",
        "Cuando ya se echa rápido, espacia los premios: cada 10 s, cada 30 s, cada minuto."
      ],
      exito: "Se echa y se relaja sola en 1 minuto al empezar.",
      error: "Premiar con voz emocionada: la vuelve a activar."
    },
    tug: {
      n: "Tira y afloja con reglas", tag: "Boca",
      obj: "Darle una salida legítima a la boca y a la energía, con reglas claras.",
      pasos: [
        "Usa un juguete largo (soga) para que tu mano quede lejos de su boca.",
        "Tú empiezas el juego con «¡toma!». Juega 10 segundos.",
        "Di «suelta» y haz el intercambio con un premio. Pídele «sienta». Vuelve a «¡toma!».",
        "Si sus dientes tocan tu piel: «ups» con voz neutra, sueltas el juguete y te vas 30 segundos."
      ],
      exito: "Suelta a la primera y en 3 sesiones no toca tu piel.",
      error: "Dejar que el juego se acelere sin pausas. Cada 10 segundos hay una pausa."
    },
    suelta: {
      n: "«Suelta» (intercambio)", tag: "Boca",
      obj: "Que suelte lo que tenga en la boca sin pelear. Le va a servir toda la vida (y para el frisbee).",
      pasos: [
        "Mientras tiene el juguete en la boca, pon un premio rico frente a su nariz.",
        "Apenas abre la boca: «suelta» + «sí» + premio.",
        "Devuélvele el juguete enseguida, así aprende que soltar no es perder.",
        "10 repeticiones. Luego di «suelta» antes de mostrar el premio."
      ],
      exito: "Suelta con la palabra, sin ver el premio primero.",
      error: "Arrancarle el juguete de la boca o perseguirla."
    },
    deja: {
      n: "«Deja»", tag: "Autocontrol",
      obj: "Autocontrol: no tocar algo que quiere. Ayuda con las manos, la comida y la calle.",
      pasos: [
        "Pon un premio en tu puño cerrado. Deja que lo lama o lo muerda, sin hacer nada.",
        "Cuando aleje la nariz aunque sea un segundo: «sí» + premio de la OTRA mano.",
        "Luego con la mano abierta (ciérrala si se lanza), luego con el premio en el piso.",
        "Agrega la palabra «deja» cuando ya se aleja sola."
      ],
      exito: "Premio en el piso a 30 cm y ella te mira a ti en vez de tomarlo.",
      error: "Darle el premio que le pediste dejar. Siempre paga desde la otra mano."
    },
    toca: {
      n: "«Toca» (nariz a la palma)", tag: "Base trucos",
      obj: "Cambiar la boca por la nariz. Redirige los mordiscos y es la base de casi todos los trucos.",
      pasos: [
        "Pon la palma abierta a 5 cm de su nariz. Cuando la toque con la nariz: «sí» + premio.",
        "Mueve la palma a la izquierda, a la derecha, más abajo, más arriba.",
        "Agrega la palabra «toca».",
        "Úsalo para llamarla o para moverla de un lugar sin tocarla."
      ],
      exito: "Cruza la habitación para tocar tu palma.",
      error: "Acercar la mano a su nariz. Ella es la que se acerca."
    },
    manejo: {
      n: "Manejo suave", tag: "Confianza",
      obj: "Que acepte que la toquen (orejas, patas, boca). Baja las mordidas y facilita el veterinario.",
      pasos: [
        "Toca el hombro 1 segundo → premio. Retira la mano.",
        "Luego oreja 1 s → premio. Pata 1 s → premio. Levantar el labio 1 s → premio.",
        "Si se tensa, se voltea o abre la boca hacia tu mano: fuiste muy rápido. Vuelve al hombro.",
        "Solo 2 minutos, cuando ella esté cansada y tranquila."
      ],
      exito: "Te deja revisar sus patas y orejas relajada.",
      error: "Sujetarla a la fuerza."
    },
    nombre: {
      n: "Nombre · «Mírame»", tag: "Atención",
      obj: "Que su nombre signifique «mírame». Es la base de «Mira eso» y de la llamada.",
      pasos: [
        "Di «Midi» una sola vez. Cuando te mire: «sí» + premio.",
        "Empieza en casa sin ruido. Luego en el patio. Luego en la puerta de la casa. Luego en la calle.",
        "Nunca uses su nombre para regañarla."
      ],
      exito: "Te mira al primer «Midi» aunque haya algo interesante.",
      error: "Repetir su nombre muchas veces: se vuelve ruido."
    },
    miraeso: {
      n: "«Mira eso»", tag: "Ladridos",
      obj: "Cambiar lo que siente cuando pasa alguien: de «amenaza» a «¡premio!».",
      pasos: [
        "Ponte a una distancia en la que ve a la persona pero NO ladra (normalmente 15–20 m).",
        "En cuanto mire a la persona: «sí» + premio. Cada vez que mire, repite.",
        "Con práctica mirará a la persona y luego te mirará a ti esperando el premio. Eso es el éxito.",
        "Si ladra o se pone rígida, estás muy cerca: da media vuelta y aléjate tranquilo.",
        "Cuando logre 5 veces seguidas tranquila, acércate 1–2 m en la siguiente sesión."
      ],
      exito: "Ve pasar a alguien a 5 m y te mira a ti.",
      error: "Acercarte demasiado rápido. Si ladra, el ejercicio ya no funciona en esa distancia."
    },
    junto: {
      n: "Caminar sin tirar", tag: "Paseo",
      obj: "Un paseo con la correa floja. Un paseo tranquilo la calma más que un paseo donde va arrastrándote.",
      pasos: [
        "Correa de 1,8 m. Lleva los premios a la altura de tu pierna.",
        "Cada 2–3 pasos con la correa floja: «sí» + premio junto a tu pierna.",
        "Si tira: te detienes como un árbol. Cuando la correa se afloja, sigues caminando.",
        "Cambia de dirección a menudo para que esté pendiente de ti."
      ],
      exito: "Una cuadra entera con la correa floja.",
      error: "Seguir caminando mientras tira: le enseñas que tirar funciona."
    },
    timbre: {
      n: "Ensayo de timbre", tag: "Visitas",
      obj: "Que el timbre o un golpe en la puerta signifique «a mi cama».",
      pasos: [
        "Toca la puerta o haz sonar el timbre (sirve una grabación en el celular).",
        "Enseguida: «a tu cama» + varios premios en la cama.",
        "10 repeticiones al día, sin que llegue nadie de verdad.",
        "Cuando ya corre a la cama al oír el timbre, abre y cierra la puerta mientras ella sigue ahí."
      ],
      exito: "Suena el timbre y va a su cama sola.",
      error: "Practicar solo cuando llega una visita real. Primero se ensaya."
    },
    visita: {
      n: "Visita guiada", tag: "Visitas",
      obj: "Visitas tranquilas, paso a paso, con alguien de confianza (Richi).",
      pasos: [
        "Antes de que llegue: Midi con correa, o en su guacal con un Kong.",
        "La visita entra, se sienta y NO mira, NO toca y NO le habla a Midi.",
        "Tú le das premios a Midi cada vez que está tranquila, mirando a la visita o echada.",
        "Más adelante: la visita tira premios al piso, sin mirarla.",
        "Último paso: si Midi se acerca y se sienta, la visita le da un premio en la palma abierta."
      ],
      exito: "Una visita de 30 min con Midi tranquila y con la correa floja.",
      error: "Que la visita se agache sobre ella, la abrace o intente «hacerse amiga»."
    },
    ven: {
      n: "«Ven» (llamada)", tag: "Obediencia",
      obj: "Que venga siempre que la llamas. Es la orden que más protege su vida.",
      pasos: [
        "Juego de ping-pong: dos personas en la casa, cada una dice «Midi, ven» una vez y le hace fiesta cuando llega.",
        "Sube la distancia y practica entre cuartos.",
        "En el parque, con una correa larga de 5–10 m.",
        "Nunca la llames para algo que no le gusta (baño, regaño, terminar el paseo): ve tú por ella."
      ],
      exito: "Viene a la primera en el patio, aunque esté olfateando.",
      error: "Llamarla muchas veces sin que venga. Si no viene, ve por ella y baja la dificultad."
    },
    quieto: {
      n: "«Quieto»", tag: "Obediencia",
      obj: "Que se quede en su lugar hasta que la liberes.",
      pasos: [
        "Las 3 D se trabajan una a la vez: Duración, Distancia, Distracción.",
        "Sentada, di «quieto», espera 2 s, «sí» + premio, «libre».",
        "Duración: 5 s, 10 s, 30 s, 1 min.",
        "Distancia: 1 paso atrás, 2, 5. Vuelve siempre tú a pagarle.",
        "Distracción: aplaude, deja caer algo, pasa alguien."
      ],
      exito: "1 minuto quieta contigo a 5 m.",
      error: "Llamarla para que venga al final del «quieto». Vuelves tú hacia ella."
    },
    echate: {
      n: "«Échate»", tag: "Obediencia",
      obj: "Una posición de calma. Base para la cama, el «quieto» y el truco «¡Bang!».",
      pasos: [
        "Sentada. Lleva el premio desde su nariz hacia el piso, entre sus patas.",
        "Cuando los codos toquen el piso: «sí» + premio en el piso.",
        "Si se levanta, empieza otra vez desde «sienta».",
        "Luego la mano vacía y la palabra."
      ],
      exito: "Se echa con la palabra 8 de cada 10 veces.",
      error: "Empujarla hacia abajo."
    },
    chocala: {
      n: "Choca esos cinco", tag: "Truco",
      obj: "Truco fácil y simpático para la primera impresión.",
      pasos: [
        "Sentada. Pon un premio en el puño cerrado, cerca del piso.",
        "Cuando levante la pata para escarbar el puño: «sí» + premio.",
        "Sube el puño poco a poco. Luego abre la palma.",
        "Agrega «¡choca!»."
      ],
      exito: "Choca tu palma a la altura de su pecho con la palabra.",
      error: "Agarrarle la pata."
    },
    reverencia: {
      n: "Reverencia", tag: "Truco",
      obj: "Un truco elegante que además estira la espalda antes de jugar.",
      pasos: [
        "De pie. Lleva el premio desde su nariz hacia el piso, entre sus patas delanteras.",
        "Cuando baje el pecho con la cola todavía arriba: «sí», antes de que se eche.",
        "Si se echa, pon el brazo suavemente bajo su barriga como apoyo.",
        "Agrega «reverencia»."
      ],
      exito: "Reverencia de 2 segundos con la palabra.",
      error: "Pagar cuando ya se echó."
    },
    bang: {
      n: "¡Bang! (se hace la muerta)", tag: "Truco",
      obj: "El clásico que siempre impresiona.",
      pasos: [
        "Échate. Lleva el premio desde su nariz hacia su hombro para que se recueste de lado.",
        "Cuando quede de lado: «sí» + premio.",
        "Agrega la mano en forma de pistola y «¡bang!».",
        "Luego desde sentada, y al final desde de pie."
      ],
      exito: "«¡Bang!» desde de pie y se queda 3 s de lado.",
      error: "Practicar en piso duro: que sea en tapete o pasto."
    },
    slalom: {
      n: "Entre piernas (slalom)", tag: "Truco",
      obj: "Coordinación y conexión contigo. Muy de Heeler.",
      pasos: [
        "Piernas abiertas. Con un premio, guíala por debajo de una pierna.",
        "Haz un 8 alrededor de tus piernas.",
        "Luego camina despacio mientras ella pasa entre tus piernas a cada paso.",
        "Agrega «slalom»."
      ],
      exito: "Slalom de 6 pasos caminando.",
      error: "Ir muy rápido al principio."
    },
    trae: {
      n: "«Trae» a la mano", tag: "Frisbee",
      obj: "La base del frisbee: traer el disco y soltarlo en tu mano.",
      pasos: [
        "Pon el juguete en el piso cerca de ella. Cuando lo tome: «sí».",
        "Pon la mano debajo; cuando lo suelte en tu mano: premio (intercambio).",
        "Aumenta la distancia de a 1 m.",
        "Agrega «trae»."
      ],
      exito: "Trae el disco desde 10 m y lo suelta en tu mano.",
      error: "Perseguirla cuando no lo trae. Date la vuelta y corre en dirección contraria."
    }
  },

  /* ---------- Plan día a día (4 semanas) ---------- */
  semanas: [
    {
      n: 1, t: "Base y calma", c: "blue",
      resumen: "Cargar el «sí», darle un lugar seguro (cama y guacal) y empezar a enseñarle a estar sola.",
      meta: ["Duerme adentro todas las noches", "«Sienta» 8 de cada 10 veces", "10 min sola en el guacal sin llorar"],
      dias: [
        { e: ["si", "guacal"], foco: "Carga el «sí» (20 reps). Presenta el guacal con premios adentro, con la puerta abierta. Desde hoy duerme adentro." },
        { e: ["si", "cama", "guacal"], foco: "«A tu cama» tirando el premio (3 × 10). Las comidas se las das adentro del guacal." },
        { e: ["cama", "sienta", "guacal"], foco: "Cama señalando. «Sienta» con señuelo. Guacal con la puerta cerrada 1 min, tú al lado." },
        { e: ["sienta", "saludo", "cama", "guacal"], foco: "Saludo con 4 patas (tú). Cama 10 s. Sales del cuarto 1 min." },
        { e: ["saludo", "cama", "guacal"], foco: "Saludo con 4 patas con Richi. Solita 3 min." },
        { e: ["calma", "cama", "guacal"], foco: "Primer protocolo de calma (5 min). Solita 5 min." },
        { e: ["sienta", "cama", "guacal"], foco: "Repaso de la semana y evaluación. Solita 10 min.", eval: true }
      ]
    },
    {
      n: 2, t: "Boca y manos", c: "tan",
      resumen: "Darle a la boca algo legítimo (tira y afloja, intercambio) y enseñarle que las manos no son juguete.",
      meta: ["Sin mordidas fuertes a manos en 3 días seguidos", "«Suelta» a la primera", "20 min sola"],
      dias: [
        { e: ["tug", "calma"], foco: "Tira y afloja con reglas: tú empiezas y tú terminas. Diente en la piel = fin del juego." },
        { e: ["suelta", "tug"], foco: "Intercambio «suelta» (10 reps). Úsalo dentro del juego de tira." },
        { e: ["tug", "suelta", "guacal"], foco: "Tira + suelta + sienta en ciclos de 10 s. Solita 15 min." },
        { e: ["deja", "calma"], foco: "«Deja» con el puño cerrado." },
        { e: ["toca", "deja"], foco: "«Toca»: cambia boca por nariz. «Deja» con la mano abierta." },
        { e: ["manejo", "toca"], foco: "Manejo suave: orejas, patas, boca (2 min, cansada)." },
        { e: ["tug", "suelta", "guacal"], foco: "Repaso y evaluación. Solita 20 min.", eval: true }
      ]
    },
    {
      n: 3, t: "Ladridos y la calle", c: "green",
      resumen: "Bajarle el volumen al mundo: tapar la vista, su nombre como «mírame» y «Mira eso» en el paseo.",
      meta: ["Ve pasar a alguien a 10 m sin ladrar", "Una cuadra con la correa floja", "30 min sola"],
      dias: [
        { e: ["nombre"], foco: "Tapa la vista a la calle (papel esmerilado o adhesivo). Nombre / «Mírame» en casa." },
        { e: ["nombre", "junto"], foco: "Nombre con distracciones. Primeros pasos con la correa floja." },
        { e: ["miraeso", "junto"], foco: "«Mira eso» a distancia grande (al otro lado de la calle o más)." },
        { e: ["miraeso", "calma"], foco: "«Mira eso»: acércate 1–2 m si todo va bien. Calma al volver." },
        { e: ["junto", "nombre"], foco: "Paseo con la correa floja + cambios de dirección." },
        { e: ["miraeso", "junto"], foco: "«Mira eso» en el paseo normal. Si ladra, te alejas." },
        { e: ["miraeso", "guacal"], foco: "Repaso y evaluación. Solita 30 min.", eval: true }
      ]
    },
    {
      n: 4, t: "Visitas", c: "red",
      resumen: "Visitas tranquilas con un plan: el timbre significa «cama» y la visita la ignora. Con Richi de ayudante.",
      meta: ["Timbre = va a su cama", "Visita de 30 min con Midi tranquila", "Cero lanzamientos a morder"],
      dias: [
        { e: ["timbre", "cama"], foco: "Ensayo de timbre (10 reps). Todavía no hay visita real." },
        { e: ["timbre", "visita"], foco: "Richi entra. Midi con correa. Richi la ignora por completo." },
        { e: ["visita", "calma"], foco: "Richi sentado. Premios para Midi cada vez que está tranquila." },
        { e: ["visita", "timbre"], foco: "Richi tira premios al piso, sin mirarla." },
        { e: ["visita", "sienta"], foco: "Si Midi se acerca y se sienta, Richi le da un premio en la palma abierta." },
        { e: ["visita", "cama"], foco: "Una visita nueva de confianza: repite el paso del día 23." },
        { e: ["visita", "cama", "sienta"], foco: "Evaluación final. Si se cumplen las metas, pasas a la Fase 2.", eval: true }
      ]
    }
  ],

  /* ---------- Protocolos: si pasa X → haz Y ---------- */
  protocolos: [
    {
      id: "ladra", ico: "📢", t: "Ladra a alguien que pasa", nivel: "frecuente",
      haz: [
        "No le grites: para ella es como si tú también estuvieras ladrando.",
        "Di «Midi» una vez con voz alegre. Si te mira: «sí» + premio.",
        "Si sigue, llévala con calma por el collar o la correa lejos de la ventana o la reja, 1–2 minutos.",
        "Prevención: tapa la vista y no la dejes sola mirando la calle."
      ],
      no: ["Gritarle «¡cállate!»", "Dejarla en la ventana «vigilando»"],
      porque: "Cada ladrido que practica la entrena más. Quitarle la vista corta el ciclo, y «Mira eso» cambia lo que siente."
    },
    {
      id: "visita", ico: "🚪", t: "Suena el timbre o llega una visita", nivel: "frecuente",
      haz: [
        "ANTES de abrir: Midi con correa, o en su guacal con un Kong.",
        "Avísale a la visita las reglas: no mirarla, no tocarla, no hablarle.",
        "«A tu cama» + premios mientras la visita entra y se sienta.",
        "Sale con correa solo cuando lleve 2–3 min tranquila. Premios por estar tranquila.",
        "Si se pone rígida, mira fijo o gruñe: vuelve a su espacio con un Kong, sin regaños."
      ],
      no: ["Que la visita se agache sobre ella o la abrace", "Abrir la puerta con Midi suelta"],
      porque: "Las visitas son su mayor detonante ahora. La manejas tú, antes de que pase algo."
    },
    {
      id: "salta", ico: "🦘", t: "Salta encima de alguien", nivel: "frecuente",
      haz: [
        "La persona se da la vuelta, cruza los brazos y se queda en silencio.",
        "Si tiene la correa puesta, písala para que no pueda saltar.",
        "Cuando tenga las 4 patas en el piso: «sí» + premio EN EL PISO (premio abajo = cabeza abajo).",
        "Con la tía, los abuelos y los niños: correa siempre puesta. Todavía no hay saludo libre."
      ],
      no: ["Empujarla con la rodilla o las manos", "Saludarla mientras salta"],
      porque: "Salta porque le funciona: recibe atención. Si solo gana atención con las 4 patas en el piso, deja de saltar."
    },
    {
      id: "manos", ico: "✋", t: "Te muerde las manos jugando", nivel: "frecuente",
      haz: [
        "Quédate quieto. «Ups» con voz neutra. Pon un juguete en su boca.",
        "Si vuelve a morder: te levantas y te vas 30 segundos (o ella a su cama o guacal 1–2 min).",
        "Al volver, calmado. Si pasa mucho, está cansada o sobreestimulada: es hora de la siesta.",
        "Ten siempre un juguete a mano cuando estés con ella."
      ],
      no: ["Retirar la mano rápido (activa la persecución)", "Golpearle el hocico", "Jugar de manos"],
      porque: "La mano que se mueve rápido es una presa. La mano quieta y el juguete que aparece le enseñan qué sí se muerde."
    },
    {
      id: "talones", ico: "🐄", t: "Muerde pies o tobillos al caminar", nivel: "frecuente",
      haz: [
        "Detente. Los pies que se mueven son «vacas» para un Heeler.",
        "Tira un juguete al piso o pídele «a tu cama».",
        "Dale salida al instinto de arrear con una Jolly Ball (pelota grande que no cabe en su boca)."
      ],
      no: ["Correr o patalear", "Regañarla por el instinto: se redirige, no se elimina"],
      porque: "Su raza fue criada para morder talones. No se quita, se canaliza."
    },
    {
      id: "gruñe", ico: "⚠️", t: "Gruñe, enseña los dientes o se pone rígida", nivel: "aviso",
      haz: [
        "Detén lo que estás haciendo. Aléjate o aleja a la persona. Sin regaños.",
        "Anota en el registro del día: quién, dónde, qué estaba haciendo ella (dormida, comiendo, con un juguete).",
        "Mira el patrón en el seguimiento: ¿pasa cuando tiene sueño? ¿con una persona en particular?"
      ],
      no: ["Castigar el gruñido", "Obligarla a «aguantar» la situación"],
      porque: "El gruñido es su aviso. Si lo castigas, aprende a morder sin avisar."
    },
    {
      id: "mordida", ico: "🚨", t: "Se lanza a morder a alguien", nivel: "alerta",
      haz: [
        "Calma. No grites ni le pegues.",
        "Sepárala con la correa o llévala a su espacio. Revisa a la persona.",
        "Marca el incidente en el seguimiento y anota qué pasó justo antes.",
        "Si vuelve a pasar: llama a un educador canino o etólogo ESA semana.",
        "Desde ya: visitas siempre con correa o con una barrera de por medio."
      ],
      no: ["Castigarla física o verbalmente", "Dejar que la persona «la corrija»"],
      porque: "Esto ya no es solo educación: necesita que un profesional la vea. Lo que anotes es oro para esa evaluación."
    },
    {
      id: "dormida", ico: "😴", t: "Está dormida o cansada y alguien se acerca", nivel: "aviso",
      haz: [
        "Regla de la casa: nadie la toca dormida ni en su cama.",
        "Si hay que moverla: llámala desde lejos con su nombre y un premio, que venga ella.",
        "Pon su cama en un lugar sin paso de gente."
      ],
      no: ["Despertarla tocándola", "Acariciarla mientras duerme"],
      porque: "Las mordidas «cuando tiene sueño» son por cuidar su espacio y por cansancio. Un espacio respetado = un perro que no necesita defenderse."
    },
    {
      id: "sola", ico: "🪟", t: "Llora, rasguña o golpea la ventana estando sola", nivel: "alerta",
      haz: [
        "Lo inmediato: que no tenga acceso a vidrios. Nunca sola en el patio.",
        "No entres mientras llora, pero tampoco dejes que llegue al pánico: espera 3 s de silencio y entra.",
        "La próxima vez usa la mitad del tiempo en el ejercicio de soledad.",
        "Si se lastima o entra en pánico: es ansiedad, no capricho. Retrocede en el entrenamiento y consulta."
      ],
      no: ["Abrirle mientras golpea", "Dejarla sola 8 horas «para que se acostumbre»"],
      porque: "Correr de lado a lado y golpear el vidrio es pánico. Se trata con soledad gradual + cansancio mental antes de dejarla."
    },
    {
      id: "zoomies", ico: "🌀", t: "Está acelerada y no para", nivel: "frecuente",
      haz: [
        "No la persigas: para ella sería el mejor juego.",
        "Detén el juego. Tira un puñado de premios en el pasto (olfatear baja las pulsaciones).",
        "Luego un Kong o algo para masticar en su cama o guacal: siesta."
      ],
      no: ["Más pelota para «cansarla»", "Perseguirla"],
      porque: "Un cachorro acelerado casi siempre es un cachorro cansado. Lo que necesita es dormir, no más actividad."
    },
    {
      id: "roba", ico: "🧦", t: "Agarra algo prohibido y no lo suelta", nivel: "frecuente",
      haz: [
        "No la persigas.",
        "Haz el intercambio: un premio a su nariz, «suelta», «sí».",
        "Si lo que agarró es peligroso, ofrécele algo todavía mejor (un pedazo de pollo).",
        "Prevención: lo que no quieres que muerda, fuera de su alcance."
      ],
      no: ["Correr detrás de ella", "Abrirle la boca a la fuerza"],
      porque: "Si la persigues, robar se vuelve un juego. Con el intercambio, soltar le conviene."
    },
    {
      id: "recurso", ico: "🍖", t: "Cuida su comida o un juguete (gruñe si te acercas)", nivel: "aviso",
      haz: [
        "No le quites la comida «para probar».",
        "Al pasar cerca de su plato, tira un premio más rico dentro y sigue de largo.",
        "Que nadie meta la mano en su plato. Que coma en un lugar tranquilo."
      ],
      no: ["Quitarle el plato para «enseñarle quién manda»"],
      porque: "Tu cercanía tiene que significar «llegan cosas buenas», no «me lo van a quitar»."
    },
    {
      id: "tira", ico: "🦮", t: "Tira de la correa", nivel: "frecuente",
      haz: [
        "Detente como un árbol.",
        "Cuando la correa se afloja, sigues. Si tira, vuelves a parar.",
        "Paga a la altura de tu pierna cuando va a tu lado."
      ],
      no: ["Dar tirones con la correa", "Seguir caminando mientras tira"],
      porque: "Avanzar es su premio. Solo avanza con la correa floja."
    }
  ],

  /* ---------- Reglas de la casa (para todos) ---------- */
  reglas: [
    ["Nadie toca a Midi dormida o en su cama.", "Su cama es su zona segura."],
    ["Solo se saluda con las 4 patas en el piso.", "Si salta: darse la vuelta y silencio."],
    ["Las manos no son juguete.", "Siempre hay un juguete de por medio."],
    ["Visitas: no mirarla, no tocarla, no hablarle al llegar.", "Ella se acerca cuando esté lista."],
    ["Nadie le grita ni le pega.", "Si gruñe: alejarse y avisarle a David."],
    ["Nunca sola en el patio ni afuera de noche.", "Duerme adentro, en su guacal."],
    ["Cada orden se dice una sola vez.", "«Sienta», no «sienta-sienta-sienta»."],
    ["Todos usamos las mismas palabras.", "Ver el glosario."]
  ],

  glosario: [
    ["Sí", "Lo hiciste bien → premio"], ["Ups", "Error, no hay premio (voz neutra)"],
    ["Sienta", "Sentarse"], ["Échate", "Acostarse"], ["A tu cama", "Ir a la cama y quedarse"],
    ["Quieto", "No moverse hasta «libre»"], ["Libre", "Terminó el ejercicio"],
    ["Ven", "Venir hacia mí"], ["Suelta", "Soltar lo que tiene en la boca"],
    ["Deja", "No tocar eso"], ["Toca", "Nariz a mi palma"], ["Midi", "Mírame"],
    ["Junto", "Caminar a mi lado"], ["Trae", "Traer a mi mano"]
  ],

  /* ---------- Fase 2: obediencia básica ---------- */
  obediencia: {
    t: "Fase 2 · Obediencia básica", sub: "Semanas 5 a 8",
    intro: "Cada orden se aprende primero en casa y luego se generaliza. Un perro «sabe» una orden solo cuando la hace en cualquier lugar. Marca el nivel que va logrando.",
    niveles: ["Casa", "Patio", "Calle", "Con distracciones"],
    items: ["nombre", "sienta", "echate", "cama", "quieto", "ven", "junto", "suelta", "deja", "toca"]
  },

  /* ---------- Fase 3: nivel pro ---------- */
  pro: {
    t: "Fase 3 · Nivel pro", sub: "Desde la semana 9",
    frisbee: [
      { n: 1, t: "Amar el disco", edad: "Ya", d: "El disco es especial: le sirves la comida en el frisbee y juegas a tira y afloja con un disco blando. El disco se guarda cuando no se usa." },
      { n: 2, t: "Rodar", edad: "Ya", d: "Haz rodar el disco por el piso como una rueda. Que lo persiga, lo «trae» y lo «suelta» en tu mano." },
      { n: 3, t: "Pases cortos", edad: "7–12 meses", d: "Lanzamientos de 1–3 m a la altura de su boca, sin que tenga que saltar. Sobre pasto." },
      { n: 4, t: "Lanzamientos planos", edad: "12–14 meses + visto bueno del veterinario", d: "Lanzamientos más largos y planos. Atrapadas en el aire bajas, sin giros." },
      { n: 5, t: "Saltos y trucos aéreos", edad: "Adulta y en forma", d: "Saltos, rebotes en tu espalda y combinaciones. Idealmente con un instructor de disc dog." }
    ],
    reglasFrisbee: [
      "Solo discos blandos para perros (de tela o caucho), nunca uno duro de playa.",
      "Máximo 10–15 lanzamientos por sesión. Sobre pasto, nunca en piso duro.",
      "Calentamiento: 3 min de caminata + reverencias.",
      "Termina siempre antes de que se canse o se obsesione. El disco se guarda.",
      "No hay saltos altos hasta que se cierren los cartílagos de crecimiento (12–14 meses)."
    ],
    trucos: ["toca", "chocala", "reverencia", "bang", "slalom", "trae"],
    nivelesTruco: ["Con señuelo", "Con gesto", "Con palabra", "En cualquier lugar"]
  },

  /* ---------- Cuándo llamar a un profesional ---------- */
  alertas: [
    "Se lanza a morder a una persona otra vez.",
    "Muerde y no suelta, o deja una marca o herida.",
    "Se lastima o entra en pánico estando sola.",
    "En 2 semanas de rutina completa no hay ninguna mejora.",
    "Gruñe a alguien de la casa en situaciones normales."
  ]
};
