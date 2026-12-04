// Edita los títulos, textos y archivos de cada día aquí abajo.
// Guarda fotos, videos y audios dentro de la carpeta media/.
const surprises = [
  {
    title: 'Un comienzo bonito',
    type: 'image',
    file: 'Sofiylucho.jpeg',
    text: 'Bueno, Sofi, bienvenida a diciembre quizás no sea el calendario de que quisieras tener, pero está hecho con muchísimo amor y cariño. Durante estos 24 días encontrarás en este calendario pequeños pedacitos de mi gran amor por ti. No son 24 regalos los cuales si tendrás en el futuro pero en esta ocasión son 24 razones para recordarte lo especial que eres en mi vida, lo importante que siempre has sido y lo mucho que significas para mí. Te amo inmensamente y espero que estés totalmente lista para todo lo que se te viene. Sé que no te gusta mucho esperar, pero créeme que puede que la espera valga la pena y que disfrutes esta linda, creativa y amorosa idea que preparé para ti. Espero que cada día encuentres algo que te saque una sonrisa y te recuerde cuánto te amo. Con muchísimo amor, para ti 🩶❤️'
  },
  {
    title: 'Razones por las que me encantas y siempre serás tú 🩶',
    type: 'text',
    text: [
      "Te ríes de mis chistes.",
      "Me entiendes más que nadie en el mundo.",
      "Me amas incondicionalmente.",
      "Me hace muy feliz cada mensajito tuyo.",
      "Somos los más felices cuando estamos juntitos.",
      "Amo tu forma de ser y espero que jamás la cambies, porque te amo tal y como eres.",
      "Amo cómo me haces sentir, me haces sentir como un niño chiquito cuando estoy contigo.",
      "Amo tu personalidad.",
      "Amo cuando hablas y hablas y no dejas de hablar, porque a mí me encanta escucharte.",
      "Amo tus abrazos, tus besos y tus apapachos. Espero que jamás me falten ni un solo día de mi vida.",
      "Amo tu bella sonrisa. Como te dije un día, me derrite esa sonrisita y, si la acompañas con esos hermosos ojitos que tienes, espero que siempre me miren a mí con amor.",
      "Amo cómo te emocionas al contarme algo que te gusta a ti.",
      "Amo tus ocurrencias, amorcito. Todo lo que haces lo amo porque es tan tú.",
      "Amo la confianza que hemos ido construyendo y espero que nunca se rompa.",
      "Amo cuando hacemos cualquier bobada y terminamos riéndonos como si fuera lo más gracioso del mundo.",
      "Me encanta poder compartir mis sueños contigo y escuchar los tuyos.",
      "Y si me preguntaran qué es lo que más me encanta de ti, probablemente no sabría por dónde empezar, porque no existe una sola cosa que me haga amarte. Me encantas tú, completica, con cada detalle, cada sentimiento y cada pequeña cosita que te hace ser mi Sofi la verdad hay muchas más razones y si las quieres saber solo pregúntame 🩶"
    ]
  },
  {
    title: 'Tu playlist, topi 🩶',
    type: 'image',
    file: 'Resultado del análisis 1.png
',
    text: 'Estas canciones te las dedico y puede que sean más con el pasar del tiempo. Te amo inmensamente y espero que esta sea una de tus playlists favoritas. Espero que disfrutes todas estas canciones que escogí especialmente para ti y que me hacen pensar simplemente en lo hermoso que es tenerte en mi vida. espero que eso pienses cada vez que las escuches, que recuerdes lo mucho que te amo y lo feliz que me hace tenerte conmigo. Cada canción tiene un pedacito de lo que siento por ti y espero que, cada vez que las escuches, encuentres una razón más para sonreír. Te amo inmensamente, mi niña'
  },
  {
    title: 'Nuestra primera salida 🩶🎬',
    type: 'video',
    file: 'videosofisalida.mp4',
    text: 'Nuestra primera salida ha sido ir a cine y, desde ese momento, no hemos dejado de ir. Sé que es nuestra salida favorita porque es simplemente estar tú y yo juntos. No recuerdo cuál película nos vimos, pero sí recuerdo que la disfrutamos porque simplemente éramos nosotros. Ese día estaba bastante nervioso porque no sabía cómo la íbamos a pasar. Así mismo me pasó el primer día que viniste a mi casa, no sabía qué íbamos a hacer, cómo la íbamos a pasar ni cómo nos íbamos a divertir. Pero simplemente siendo nosotros siempre la pasamos maravilloso, y me alegra muchísimo que sea así. Espero que eso jamás cambie y que tengamos muchas más salidas juntos, cada una mejor y diferente que la anterior, pero que siempre la disfrutemos y seamos los más felices. Te amo inmensamente, mi niña, y espero que todavía nos queden muchísimas películas por ver, lugares por conocer y recuerdos por construir juntitos. Nos vimos destino final la primera vez que fuimos a cine ya recordé te amo'
  },
  {
    title: 'Cosas que me gusta hacer contigo',
    type: 'text',
    text: [
      "Si te digo la verdad, me gusta hacer de todo contigo. Siempre la pasamos felices haciendo cualquier cosa, desde lo más simple hasta lo más creativo y loco que podamos hacer. Pero si tuviera que decirlas, serían:",
      "Ver películas Me gusta mucho, ya sea en tu casa, en la mía o en el cine.",
      "Hablar contigo Sea cual sea el tema, simplemente ser tú y yo hablando.",
      "Reírme contigo A veces nos dan ataques de risa que solo nosotros entendemos y que espero que jamás nos falten.",
      "Comer contigo Me gusta compartir comidita y ser felices haciendo eso, porque la verdad nos gusta comer y comernos también JAJAJA. Te amo.",
      "Hacer llamaditas contigo Aunque a ti a veces no tanto y te entiendo",
      "Jugar juegos contigo Especialmente Roblox, porque nos reímos muchísimo.",
      "Salir contigo Sé que lo hacemos poco, pero vamos a implementarlo más porque me encanta compartir esos momenticos contigo.",
      "Ir a tu casa Desde que fui a tu casa ahora me la quiero pasar allá, entonces eso también me gusta, ir a visitarte y compartir contigo.",
      "Estar acostaditos Me encanta cuando estamos acostaditos y me empiezas a hacer apapachos y cariñitos que espero jamás me falten.",
      "Molestarte Me encanta molestarte y hacerte cualquier bobada hasta que te terminas molestando de verdad",
      "Y en conclusión, me gusta hacer todo plan contigo y sé que serán muchísimos más, porque todavía nos faltan inmensas cosas por vivir.",
      "No importa si es un plan grande, una salida, una película o simplemente quedarnos haciendo cualquier bobada, porque si es contigo, seguramente será uno de mis planes favoritos."
    ]
  },
  {
    title: 'Nuestra palabra mágica',
    type: 'text',
    text: 'Que más mágico que tomate amorcito esa palabrita que siempre nos hace sacar una sonrisa estemos como estemos te amo inmensamente muchote y siempre lo haré y ahora que la implementamos para cuando estamos enojaditos amorcito y ya no nos podemos enojar después de decir es sola ra que simplemente es de nosostros y así será toda la vida amor mío te amo🍅'
  },
  {
    title: 'Momentos favoritos contigo',
    type: 'text',
    text: [
      "Obviamente tenía que estar aquí el día en que me besaste y comenzó nuestra linda historia.",
      "El día que te pedí ser mi novia por primera vez y en el que te di a Mogolla. Un momento que siempre voy a recordar con muchísimo cariño.",
      "El día que volvimos a estar juntos fue muy lindo, porque nos dijimos muchas cosas bonitas que teníamos guardadas y enseguida empezamos a tratarnos como la linda pareja que siempre hemos sido.",
      "Todas mis salidas contigo son mis favoritas. No importa el lugar ni lo que hagamos, siempre termino disfrutando muchísimo de estar a tu lado.",
      "Los tres cumpleaños que has pasado conmigo los amo. Son momentos que siempre llevaré conmigo, mi niña, y espero poder acompañarte en muchísimos más.",
      "Y uno de mis momentos favoritos de todos es el fin de semana que pasamos juntos en la cabaña. Estuvimos siempre juntitos, compartimos mucho amor, risas y momentos que guardaré con muchísimo cariño, mi princesa.",
      "Y si algo tengo claro es que quiero seguir acumulando muchísimos momentos favoritos contigo, porque todavía nos quedan demasiadas  historias por vivir recordar y disfrutar 🩶"
    ]
  },
  {
    title: 'mi collage',
    type: 'image',
    file: 'Gemini_Generated_Image_2q6dld2q6dld2q6d.jpg',
    text: 'Me encanta tu forma de hacer que hasta los días normales sean especiales.'
  },
  {
    title: 'Cosas que quiero hacer contigo en esta vida',
    type: 'text',
    text: [
      "Contigo quisiera hacer todo en esta vida pero los más importantes serían:",
      "Casarnos",
      "Formar una familia",
      "Tener nuestra casa",
      "Viajar por muchos lugares en el mundo",
      "Cumplir todas nuestras metas juntos",
      "Cocinar juntos",
      "Ir a un concierto juntos",
      "Durar toda la vida hasta viejitos",
      "Y otras cositas que me encantaría hacer pero solo las puedes saber tú así que cuando quieras me las preguntas y las hacemos te amo 🩶"
    ]
  },
  {
    title: 'tu canción',
    type: 'image',
    file: 'ab67616d0000b27333e3e817150c9046d61aaa47.jpg',
    text: 'Bueno amorcito este día simplemente te quiero recordad lo mucho que te amo a través de una carta yo se que siempre te las hago que siempre empiezan con un te amo y que puede que a veces te diga lo mismo pero es que en todas me gusta recordarte que te amo y que eres la mujer de mi vida y que espero con todo mi corazón que jamás me faltes y que podamos pasar todos los diciembres que nos quedan juntos unos con mejores regalos claro amrocito pero que mejor regalo que el de estar juntitos todos los días de nuestras vidas y ni dejar de ser feliz jamás  Te amo inmensamente y se que en el futuro te daré todos los regalos que quieras porq me voy a esforzar para ser el el mejor en lo que haga y darnos una hermosa vida feliz te amo muchote y espero siempre estés a mi lado amándome y estando incondicionalmente para mí así como yo lo estaré para ti espero todos los diciembres estemos juntos porq eso quiere decir que pasamos todo el año juntos felices y haciendo lo que más nos gusta que es armarnos inmensamente y espero que te esté gustando hasta ahora el pequeño calendario que estás abriendo te amo inmensamente una pequeña carta para no aburrirte con tanto que tengan para decirte y que te dure toda la vida nos vemos en una próxima cartica te amo Sofi reb🩶'
  },
  {
    title: 'Porq es importante para mí',
    type: 'image',
    file: 'WhatsApp Image 2026-12-03 at 7.28.34 PM.jpeg',
    text: 'Amor, sé que el título es un poquito raro, pero lo digo más que todo porque ese número es el del día en que tú naciste, mi niña. Desde que supe esa fecha, se convirtió en una de las más importantes para mí, amorcito. Porque ¿cómo no amar el día en que nació el amor de mi vida? Es imposible no hacerlo. Le doy gracias a Dios por haber permitido que una niña tan especial, maravillosa, hermosa e increíble llegara a mi vida. Y espero de todo corazón que nunca te vayas de ella, amorcito mío. Por esa razón, ese número es tan importante para mí. Porque detrás de él está una de las personas más bonitas que la vida me ha permitido conocer. Siempre lo llevaré presente conmigo y siempre será una fecha especial para mí. Y quiero que sepas que cada vez que llegue ese día, estaré ahí para recordarte lo mucho que te amo, lo afortunado que me siento de tenerte y lo feliz que me hace celebrar que un día como ese llegaste al mundo.'
  },
  {
    title: 'siempre juntitos',
    type: 'text',
    text: [
      "Qué curiosa ha sido nuestra relación,",
      "Hubo momentos en que nos vimos partir,",
      "pero de alguna manera volvimos a coincidir.",
      "Hemos tenido errores y dificultades,",
      "pero también risas y miles de felicidades.",
      "Y al mirar todo lo que hemos vivido,",
      "sé que aún quedan sueños por cumplir contigo y nadie más.",
      "Esta vez quiero que sea diferente,",
      "que cuidemos lo nuestro siempre y para siempre.",
      "Que ninguna dificultad nos vuelva a separar,",
      "porque hasta viejitos contigo quiero llegar.",
      "Quiero recordar nuestras locuras y risas,",
      "nuestros primeros besos y todas las sonrisas.",
      "Mirar hacia atrás y poder comprender,",
      "que todo lo soñado lo logramos hacer.",
      "Porque contigo mi vida es más bonita,",
      "eres esa felicidad que mi corazón necesita.",
      "No te quiero solo en los días de alegría,",
      "te quiero en cada noche y en cada nuevo día.",
      "Y cuando seamos viejitos, mi amor,",
      "seguiremos eligiéndonos con todo el corazón",
      "Tú y yo, juntitos, sin mirar atrás,",
      "cumpliendo nuestros sueños y amándonos cada día más"
    ]
  },
  {
    title: 'Retoooo',
    type: 'text',
    text: 'te reto a que me mandes un video diciendo lo mucho que me amas y cantando el pollito pío.'
  },
  {
    title: 'Una canción para nosotros',
    type: 'audio',
    file: 'Feliz me siento letra - Gunda Merced (Salsa Fever) (Frases en Salsa)(mp3j.cc).mp3',
    text: 'Esta canción no se que dia la escuche y me encanto tanto porque habla de una persona la cual esta enamorado de su enaomrada y creeme que me senti muy identificado y ahora la escucho y en cada momento siempre pienso en ti.❤️'
  },
  {
    title: 'Un video especial',
    type: 'video',
    file: 'Video Juntos.mp4',
    text: 'Lo guardaré siempre.'
  },
  {
    title: 'Top 5 Cosas Que Me Encantan De Ti',
    type: 'text',
    text: '1) tu sonrisa 2) tus cachetes 3)tus labios 4) tu carisma 5) lo hermosa que eres.'
  },
  {
    title: 'Foto sorpresa',
    type: 'image',
    file: 'WhatsApp-Image-2026-12-02-at-5.55.48-PM (1).jpg',
    text: '¿Te acuerdas de este día que alguiennnn llamada thaliana se daño el regalo?'
  },
  {
    title: 'Lista De Sueños Contigo',
    type: 'text',
    text: 'una lista de sueños juntos 1) viajar 2) tener un hijito  3) vivir por allá en el monte NAKAKAKAK 4) poder regalarte tu jorgueeee 5) amarte siempre'
  },
  {
    title: 'Un Pequeño Regalo Para Ti',
    type: 'image',
    file: 'cupon-de-los-50mil.jpg',
    text: 'Un pequeño regalo de lo que te mereces mi amor, escribeme y te los transfiero.'
  },
  {
    title: 'Un recuerdo',
    type: 'image',
    file: 'recuerdoo.jpg',
    text: 'Me gustaría repetir este momento mil veces y se que prontoo vendran mas JAJAJA.'
  },
  {
    title: 'Cartita',
    type: 'text',
    text: 'Ya casi llega Navidad, pero mi regalo favorito sigue siendo compartir momentos contigo.'
  },
  {
    title: 'Video',
    type: 'video',
    file: 'WhatsApp Video 2026-12-02 at 6.06.43 PM.mp4',
    text: 'Un recuerdo donde alguien dijo que no me iba a dar el beso pq la estaba grabando.'
  },
  {
    title: 'Casi Navidad',
    type: 'text',
    text: 'Gracias por acompañarme, por quererme y por crear recuerdos conmigo. ❤️'
  },
  {
    title: 'Feliz Navidad Y Cupon De Regalo De Navidad❤️',
    type: 'image',
    file: 'Regalo-de-navidad.jpg',
    text: 'Feliz Navidad, mi amor. Espero que este pequeño calendario te haya hecho sonreír. Te quiero muchísimo y deseo que sigamos creando recuerdos, riéndonos, acompañándonos y te dejo un pqñoo cuponcito para el regalo que te planee para este dia especial. ❤️'
  }
];

const calendar = document.getElementById('calendar'), modal = document.getElementById('modal');
const welcomeScreen = document.getElementById('welcomeScreen'), mainCalendar = document.getElementById('mainCalendar'), enterCalendarBtn = document.getElementById('enterCalendarBtn');
const PREVIEW = true;

if (enterCalendarBtn && welcomeScreen && mainCalendar) {
  enterCalendarBtn.addEventListener('click', () => {
    welcomeScreen.classList.add('hidden');
    mainCalendar.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
}

for (let day = 1; day <= 24; day++) {
  const btn = document.createElement('button');
  btn.className = 'door';
  btn.textContent = day;
  const unlocked = PREVIEW;
  if (!unlocked) {
    btn.classList.add('locked');
    btn.textContent = '🔒';
    btn.title = 'Esta sorpresa se abre el ' + day + ' de diciembre';
  } else {
    btn.addEventListener('click', () => openDay(day));
  }
  calendar.appendChild(btn);
}

function renderTextContent(container, text) {
  if (Array.isArray(text)) {
    const ul = document.createElement('ul');
    text.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    container.appendChild(ul);
  } else if (text) {
    const p = document.createElement('p');
    p.textContent = text;
    container.appendChild(p);
  }
}

function openDay(day) {
  const s = surprises[day - 1];
  if (!s) return;
  document.getElementById('dayLabel').textContent = `DÍA ${day} · DICIEMBRE`;
  document.getElementById('title').textContent = s.title;
  const c = document.getElementById('content');
  c.innerHTML = '';

  const mediaPath = s.file ? `media/${s.file}` : '';

  if (s.type === 'text') {
    renderTextContent(c, s.text);
  }
  if (s.type === 'image') {
    const img = document.createElement('img');
    img.src = mediaPath;
    img.alt = 'Recuerdo';
    c.appendChild(img);
    renderTextContent(c, s.text);
  }
  if (s.type === 'audio') {
    const a = document.createElement('audio');
    a.controls = true;
    a.src = mediaPath;
    c.appendChild(a);
    renderTextContent(c, s.text);
  }
  if (s.type === 'video') {
    const v = document.createElement('video');
    v.controls = true;
    v.src = mediaPath;
    c.appendChild(v);
    renderTextContent(c, s.text);
  }
  modal.classList.remove('hidden');
}

document.getElementById('close').addEventListener('click', () => modal.classList.add('hidden'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.add('hidden'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.add('hidden'); });

// --- Contador Regresivo ---
function actualizarContadorSiguienteDia() {
  const ahora = new Date();
  const manana = new Date(ahora);
  manana.setDate(ahora.getDate() + 1);
  manana.setHours(0, 0, 0, 0);
  const diferencia = manana - ahora;
  const h = String(Math.floor((diferencia / (1000 * 60 * 60)) % 24)).padStart(2, '0');
  const m = String(Math.floor((diferencia / (1000 * 60)) % 60)).padStart(2, '0');
  const seg = String(Math.floor((diferencia / 1000) % 60)).padStart(2, '0');
  const el = document.getElementById('countdown');
  if (el) { el.innerText = `🔒 Falta ${h}h ${m}m ${seg}s para la siguiente sorpresa`; }
}
setInterval(actualizarContadorSiguienteDia, 1000);
actualizarContadorSiguienteDia();

// --- Efecto Nieve Cayendo (Canvas) ---
const canvas = document.getElementById('snowCanvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const numFlakes = 45;
  const flakes = Array.from({ length: numFlakes }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.5 + 0.8,
    speedY: Math.random() * 0.8 + 0.3,
    speedX: Math.random() * 0.4 - 0.2,
    opacity: Math.random() * 0.5 + 0.3
  }));

  function renderSnow() {
    ctx.clearRect(0, 0, width, height);
    flakes.forEach(f => {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX;

      if (f.y > height) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width) f.x = 0;
      if (f.x < 0) f.x = width;
    });
    requestAnimationFrame(renderSnow);
  }
  renderSnow();
}
