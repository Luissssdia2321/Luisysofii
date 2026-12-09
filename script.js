// Edita los títulos, textos y archivos de cada día aquí abajo.
// Guarda fotos, videos y audios dentro de la carpeta media/.
const surprises = [
 {title:'Bienvenida a nuestro primer diciembre juntos',type:'image',file:'Sofiylucho.jpeg',text:'Bueno, Sofi, bienvenida a diciembre quizás no sea el calendario de que quisieras tener, pero está hecho con muchísimo amor y cariño. Durante estos 24 días encontrarás en este calendario pequeños pedacitos de mi gran amor por ti. No son 24 regalos los cuales si tendrás en el futuro pero en esta ocasión son 24 razones para recordarte lo especial que eres en mi vida, lo importante que siempre has sido y lo mucho que significas para mí. Te amo inmensamente y espero que estés totalmente lista para todo lo que se te viene. Sé que no te gusta mucho esperar, pero créeme que puede que la espera valga la pena y que disfrutes esta linda, creativa y amorosa idea que preparé para ti. Espero que cada día encuentres algo que te saque una sonrisa y te recuerde cuánto te amo. Con muchísimo amor, para ti 🩶. '},
 {title:'Razones por las que me encantas y siempre serás tú 🩶',type:'text',text:'Te ríes de mis chistes, me entiendes más que nadie en el mundo, me amas incondicionalmente y me hace muy feliz cada mensajito tuyo. Somos los más felices cuando estamos juntitos; amo tu forma de ser y espero que jamás la cambies, porque te amo tal y como eres. Amo cómo me haces sentir, me haces sentir como un niño chiquito cuando estoy contigo, amo tu personalidad y amo cuando hablas y hablas y no dejas de hablar, porque a mí me encanta escucharte. Amo tus abrazos, tus besos y tus apapachos, y espero que jamás me falten ni un solo día de mi vida. Amo tu bella sonrisa; como te dije un día, me derrite esa sonrisita y, si la acompañas con esos hermosos ojitos que tienes, espero que siempre me miren a mí con amor. Amo cómo te emocionas al contarme algo que te gusta a ti, amo tus ocurrencias, amorcito, porque todo lo que haces lo amo ya que es tan tú. Amo la confianza que hemos ido construyendo y espero que nunca se rompa, y amo cuando hacemos cualquier bobada y terminamos riéndonos como si fuera lo más gracioso del mundo. Me encanta poder compartir mis sueños contigo y escuchar los tuyos. Y si me preguntaran qué es lo que más me encanta de ti, probablemente no sabría por dónde empezar, porque no existe una sola cosa que me haga amarte: me encantas tú, completica, con cada detalle, cada sentimiento y cada pequeña cosita que te hace ser mi Sofi. La verdad hay muchas más razones y si las quieres saber solo pregúntame 🩶.'},
 {title:'Tu playlist, topi 🩶',type:'image',file:'Resultado del análisis 1.jpg',text:'Estas canciones te las dedico y puede que sean más con el pasar del tiempo. Te amo inmensamente y espero que esta sea una de tus playlists favoritas. Espero que disfrutes todas estas canciones que escogí especialmente para ti y que me hacen pensar simplemente en lo hermoso que es tenerte en mi vida. espero que eso pienses cada vez que las escuches, que recuerdes lo mucho que te amo y lo feliz que me hace tenerte conmigo. Cada canción tiene un pedacito de lo que siento por ti y espero que, cada vez que las escuches, encuentres una razón más para sonreír. Te amo inmensamente, mi niña. ahhh y estas no seran las unicas canciones que estaran en la playlist cada dia que escuche una cancion que me haga pensar en ti la agregare. '},
 {title:'Nuestra primera salida 🩶🎬',type:'video',file:'videosofisalida.mp4',text:'Nuestra primera salida ha sido ir a cine y, desde ese momento, no hemos dejado de ir. Sé que es nuestra salida favorita porque es simplemente estar tú y yo juntos. No recuerdo cuál película nos vimos, pero sí recuerdo que la disfrutamos porque simplemente éramos nosotros. Ese día estaba bastante nervioso porque no sabía cómo la íbamos a pasar. Así mismo me pasó el primer día que viniste a mi casa, no sabía qué íbamos a hacer, cómo la íbamos a pasar ni cómo nos íbamos a divertir. Pero simplemente siendo nosotros siempre la pasamos maravilloso, y me alegra muchísimo que sea así. Espero que eso jamás cambie y que tengamos muchas más salidas juntos, cada una mejor y diferente que la anterior, pero que siempre la disfrutemos y seamos los más felices. Te amo inmensamente, mi niña, y espero que todavía nos queden muchísimas películas por ver, lugares por conocer y recuerdos por construir juntitos. Nos vimos destino final la primera vez que fuimos a cine ya recordé te amo'},
 {title:'Cosas que me gusta hacer contigo ',type:'image',file:'dia5.jpeg',text:'Si te digo la verdad, me gusta hacer de todo contigo. Siempre la pasamos felices haciendo cualquier cosa, desde lo más simple hasta lo más creativo y loco que podamos hacer, pero si tuviera que decirlas, serían ver películas —me gusta mucho, ya sea en tu casa, en la mía o en el cine—, hablar contigo sea cual sea el tema, simplemente ser tú y yo hablando, y reírme contigo, porque a veces nos dan ataques de risa que solo nosotros entendemos y que espero que jamás nos falten. También me encanta comer contigo, compartir comidita y ser felices haciendo eso, porque la verdad nos gusta comer y comernos también JAJAJA, te amo, además de hacer llamaditas contigo, aunque a ti a veces no tanto y te entiendo, y jugar juegos contigo, especialmente Roblox, porque nos reímos muchísimo. Me gusta salir contigo —sé que lo hacemos poco, pero vamos a implementarlo más porque me encanta compartir esos momenticos contigo—, ir a tu casa —desde que fui a tu casa ahora me la quiero pasar allá, entonces eso también me gusta, ir a visitarte y compartir contigo—, estar acostaditos cuando me empiezas a hacer apapachos y cariñitos que espero jamás me falten, y molestarte haciéndote cualquier bobada hasta que te terminas molestando de verdad. Y en conclusión, me gusta hacer todo plan contigo y sé que serán muchísimos más, porque todavía nos faltan inmensas cosas por vivir; no importa si es un plan grande, una salida, una película o simplemente quedarnos haciendo cualquier bobada, porque si es contigo, seguramente será uno de mis planes favoritos.'},
 {title:'Nuestra palabra mágica',type:'image',file:'tomatico.jpeg',text:'Que más mágico que tomate amorcito esa palabrita que siempre nos hace sacar una sonrisa estemos como estemos te amo inmensamente muchote y siempre lo haré y ahora que la implementamos para cuando estamos enojaditos amorcito y ya no nos podemos enojar después de decir es sola ra que simplemente es de nosostros y así será toda la vida amor mío te amo y eso demuestra lo creativo que somos mi niñas y que literal me solo nos entendemos nosotros y no necesitamos más nada amorcito solo necesitamos estar tu y yo en esta vida amandonos confiando en si nosotros y siendo los más felices pase lo que pase porq somos tú y yo contra el mundo mi Sofi, te amo inmensamente y espero que te guste este día y tienes un cupón de besos y apapachos te los doy mañana porq creo que voy para tu casita te amo inmensamente princesita así que mañana muchos besos en todos lados te amo muchote y es enserio mi niña sin las palabras más sinceros que te dirán en toda la vida y me alegra que solo sea yo te amo mucho🥫'},
 {title:'Mis momentos favoritos contigo',type:'text',text:'Obviamente tenía que estar aquí el día en que me besaste y comenzó nuestra linda historia. El día que te pedí ser mi novia por primera vez y en el que te di a Mogolla. Un momento que siempre voy a recordar con muchísimo cariño. El día que volvimos a estar juntos fue muy lindo, porque nos dijimos muchas cosas bonitas que teníamos guardadas y enseguida empezamos a tratarnos como la linda pareja que siempre hemos sido. Todas mis salidas contigo son mis favoritas. No importa el lugar ni lo que hagamos, siempre termino disfrutando muchísimo de estar a tu lado. Los tres cumpleaños que has pasado conmigo los amo. Son momentos que siempre llevaré conmigo, mi niña, y espero poder acompañarte en muchísimos más. Y uno de mis momentos favoritos de todos es el fin de semana que pasamos juntos en la cabaña. Estuvimos siempre juntitos, compartimos mucho amor, risas y momentos que guardaré con muchísimo cariño, mi princesa. Y si algo tengo claro es que quiero seguir acumulando muchísimos momentos favoritos contigo, porque todavía nos quedan demasiadas  historias por vivir recordar y disfrutar 🩶'},
 {title:'Nuestro Collage',type:'image',file:'Gemini_Generated_Image_2q6dld2q6dld2q6d.jpg',text:'Algunas fotitos de nosotros juntitoss.'},
 {title:'Contigo quisiera hacer todo en esta vida pero los más importantes serían:',type:'image',file:'da9.jpeg',text:'Cosas que quisiera hacer contigo a futuro 🩶 Contigo quisiera hacer todo en esta vida, pero las cosas más importantes serían casarnos y tener una boda muy bonita, formar una familia, tener nuestra propia casa y llenarla de recuerdos, viajar por muchos lugares del mundo y cumplir todas nuestras metas juntos. Me encantaría que podamos cocinar juntos y preparar nuestras comidas favoritas, ir a conciertos juntos, celebrar cada uno de nuestros cumpleaños juntos y pasar nuestras primeras navidades y año nuevo viviendo juntos. También sueño con que podamos adoptar una mascotica y cuidarla entre los dos, ver películas abrazaditos hasta quedarnos dormidos, tener inmensas citas, conocer lugares nuevos y probar cosas que nunca hayamos hecho. Quiero que nos apoyemos en cada etapa de nuestras vidas, celebremos nuestros logros por pequeños que sean, veamos crecer nuestra familia, construyamos un hogar al que siempre queramos regresar, envejezcamos juntos conservando ese amor tan bonito que tenemos y volvamos a enamorarnos el uno del otro en cada etapa de nuestra vida. Y aún hay muchísimas otras cositas, así que cuando quieras me las preguntas y las hacemos. Quiero vivir muchísimas cositas increíbles y cuando seamos viejitos decir que tuvimos una vida muy bonita juntos. Te amo 🩶'},
 {title:'Cartaa',type:'image',file:'xsss.jpeg',text:'Bueno amorcito este día simplemente te quiero recordad lo mucho que te amo a través de una carta yo se que siempre te las hago que siempre empiezan con un te amo y que puede que a veces te diga lo mismo pero es que en todas me gusta recordarte que te amo y que eres la mujer de mi vida y que espero con todo mi corazón que jamás me faltes y que podamos pasar todos los diciembres que nos quedan juntos unos con mejores regalos claro amrocito pero que mejor regalo que el de estar juntitos todos los días de nuestras vidas y ni dejar de ser feliz jamás  Te amo inmensamente y se que en el futuro te daré todos los regalos que quieras porq me voy a esforzar para ser el el mejor en lo que haga y darnos una hermosa vida feliz te amo muchote y espero siempre estés a mi lado amándome y estando incondicionalmente para mí así como yo lo estaré para ti espero todos los diciembres estemos juntos porq eso quiere decir que pasamos todo el año juntos felices y haciendo lo que más nos gusta que es armarnos inmensamente y espero que te esté gustando hasta ahora el pequeño calendario que estás abriendo te amo inmensamente una pequeña carta para no aburrirte con tanto que tengan para decirte y que te dure toda la vida nos vemos en una próxima cartica te amo Sofi reb🩶'},
 {title:'Por qué estoy aquí día a día  y siempre lo estaré',type:'image',file:'dia11.jpeg',text:'Estoy día a día contigo porque hemos pasado por tantas cosas y hemos vivido tantos momentos juntos que, por primera vez, simplemente quiero seguir viviendo y experimentando cosas, pero solamente contigo, amor de mi vida. Estoy día a día contigo porque no me veo con nadie más haciendo las cosas que nosotros hacemos, riéndonos de lo que nos reímos y compartiendo esos momentos que son tan nuestros, que solamente tú y yo entendemos. Son pequeñas cositas que quizás para los demás no significan mucho, pero para nosotros lo significan todo. Estoy día a día contigo porque de verdad quiero hacerte feliz y demostrarte todo el amor que tengo para darte. Porque sé que en algún momento llegué a hacerte daño y quiero reparar esas cosas, demostrarte con mis acciones cuánto te amo y lo mucho que me importa cuidar de ti y de lo nuestro. Estoy día a día contigo porque quiero cumplir ese futuro que tanto hemos anhelado durante estos años, amorcito. Quiero vivir cada una de esas experiencias que tantas veces hemos imaginado y poder mirar atrás algún día, darte un besito y decirte que lo logramos. Y sé que lo vamos a cumplir, porque creo muchísimo en nosotros y en todo lo que todavía nos falta por vivir. Nuestro amor es lo más fuerte del mundo. Tú y yo contra el mundo, amorcito. Nunca me voy a cansar de decírtelo'},
 {title:'tu canción',type:'image',file:'ab67616d0000b27333e3e817150c9046d61aaa47.jpg',text:'No sé exactamente cómo explicarlo, pero cada vez que escucho esta canción inevitablemente pienso en ti. Es como si cada palabra y cada melodía tuvieran un pedacito de nosotros. Y es que, amorcito, hay canciones que simplemente dejan de ser canciones y se convierten en recuerdos de una persona. Para mí, esta siempre vas a ser tú.'},
 {title:'Porq es importante para mí',type:'image',file:'WhatsApp Image 2026-12-03 at 7.28.34 PM.jpeg',text:'Amor, sé que el título es un poquito raro, pero lo digo más que todo porque ese número es el del día en que tú naciste, mi niña. Desde que supe esa fecha, se convirtió en una de las más importantes para mí, amorcito. Porque ¿cómo no amar el día en que nació el amor de mi vida? Es imposible no hacerlo. Le doy gracias a Dios por haber permitido que una niña tan especial, maravillosa, hermosa e increíble llegara a mi vida. Y espero de todo corazón que nunca te vayas de ella, amorcito mío. Por esa razón, ese número es tan importante para mí. Porque detrás de él está una de las personas más bonitas que la vida me ha permitido conocer. Siempre lo llevaré presente conmigo y siempre será una fecha especial para mí. Y quiero que sepas que cada vez que llegue ese día, estaré ahí para recordarte lo mucho que te amo, lo afortunado que me siento de tenerte y lo feliz que me hace celebrar que un día como ese llegaste al mundo'},
 {
    title: 'siempre juntitos',
    type: 'image',file:'dia14.jpeg',
    text: `Qué curiosa ha sido nuestra relación,
Hubo momentos en que nos vimos partir,
pero de alguna manera volvimos a coincidir.

Hemos tenido errores y dificultades,
pero también risas y miles de felicidades.
Y al mirar todo lo que hemos vivido,
sé que aún quedan sueños por cumplir contigo y nadie más.

Esta vez quiero que sea diferente,
que cuidemos lo nuestro siempre y para siempre.
Que ninguna dificultad nos vuelva a separar,
porque hasta viejitos contigo quiero llegar.

Quiero recordar nuestras locuras y risas,
nuestros primeros besos y todas las sonrisas.
Mirar hacia atrás y poder comprender,
que todo lo soñado lo logramos hacer.

Porque contigo mi vida es más bonita,
eres esa felicidad que mi corazón necesita.
No te quiero solo en los días de alegría,
te quiero en cada noche y en cada nuevo día.

Y cuando seamos viejitos, mi amor,
seguiremos eligiéndonos con todo el corazón
Tú y yo, juntitos, sin mirar atrás,
cumpliendo nuestros sueños y amándonos cada día más`
  },
 {title:'Nuestro comienzo ',type:'image',file:'dia15.jpeg',text:'Sé que te encanta escuchar esta historia y estoy seguro de que te la sabes de memoria: yo te parecía lindo, tú me parecías hermosa y yo lo decía, hasta dije que serías mi novia y pues ahora en el futuro serás mi esposa. Y entre miradas y sonrisas comenzó algo maravilloso, amorcito de mi vida, que sin darnos cuenta fue escalando sentimientos; la verdad, como sabes, quedé enamorado cuando entendiste completamente mi locura, amorcito —sabes por qué lo digo, por ese raro cruce en que yo estaba gritando y me puse a molestarte y tú simplemente me seguiste la corriente, amorcito—, también el día del halago que te hice, que jamás olvidaré, que hizo que obviamente te enamoraras más de mí. Pero qué curioso, amor de mi vida, pensábamos que todo era una simple tontería hasta que llegó aquel beso tan especial que hizo comenzar nuestra historia, tan bonita y sin igual, con muchos bajos y altos pero que jamás cambiaría por nada; si pudiera, simplemente arreglaría algunas cositas para no hacerte sufrir, mi niña. Es una historia que algún día les contaremos a nuestros hijos y nietos, mientras recordaremos todo lo que pasamos para llegar a ese momento sin imaginar las cosas tan lindas que nos esperaban. Y ojalá, mi princesa, podamos llegar hasta allá, aunque sé que el camino sus dificultades tendrá, pero si nos amamos y cuidamos nuestro amor, sé que llegaremos juntos mucho más lejos, mi corazón. Te amo muchote, mi pedacito de cielo 🩶.'},
 {title:'preguntas sobre mi si sacas más de 8 bueno tienes derecho a pedirme lo que quieras',type:'image',file:'dia16.jpeg',text:'https://psycatgames.com/es/quiz/e51x-htjj-5g97/'},
 {title:'Besitos Virtualess',type:'',file:'',text:''},
 {title:'Cupón para ver doomsday',type:'image',file:'Vale romántico de cine «Doomsday».png', text:''},
 {title:'Cartica #2',type:'image',file:'dia19.jpeg',text:'Hola amorcito mío de mi vida otra cartica en este bello día ya casi se acerca navidad una fecha muy linda la verdad cuando vivamos juntos yo se que serán las mejores navidad y que habrán muchos regalos debajo del arbolito y en otros lugares amrocito te amo inmensamente muchote  Amorciiitooooo te amo y amo hacerte cartas porq me puedo extender hasta decir no más porq tu eres una persona a la cual le gusta leer y yo soy alguien que le gusta escribir solamente a ti la verdad porq la verdad escribir en general no me llama y escribo feito pero contigo trato de hacerlo bonito para que disfrutes la lectura y sepas bein todo el amor que te estoy transmitiendo a través de mis corticas cartas que yo se que disfrutas mucho leyendo porw sabes que están llena de amor cariño y cosas bonitas mi niña hermosa algunas te hacen llorar pero de la felicidad yo se que nunca te faltarán mis carticas, imagínate su así son más cartas comí serán los votos de nuestra boda dos horas leyendolas pero bueno se aguantan porq es nuestra y es mucho lo que escribiré ese día JAKSJSJDJSJ te amo inmensamente mi princesa nunca me faltes ah que contigo mis días son más bonitos aunque sean feitos tu los haces coloridos te amo muchote amrocito la verdad quiero tenerte cerquita de mi todos los días de mi vida que feito sería que estuvieras lejos de mi por eso le doy gracias a Diosito porw no me has faltado ni me faltaras jamás te amo amrocito tu y yo toditita la vida siendo felices y amándonos más que muchote te amo mi negra te amo tanto tantote 🩶🩶🩶'},
 {title:'Una promesa 🩶',type:'text',text:'Sofi, te prometí quedarme toda la vida a tu lado, simplemente hacerte feliz y hacer mejores tus días. Te prometo que siempre que yo esté a tu lado tendrás con quién hablar, a quién acudir cuando te sientas solita y con quién compartir todos los momentos de tu vida. Puede que algunos sean tristes, pero aquí estaré yo para ayudarte y apoyarte. Puede que otros sean muy alegres, en los que cumplas tus sueños y alcances tus metas, y yo estaré ahí para felicitarte, celebrarlo contigo y recordarte lo orgulloso que siempre estaré de ti. Te prometo que construiremos una vida llena de felicidad, que seguiremos eligiéndonos y amándonos incondicionalmente. Amorcito, te amo inmensamente y mi promesa es jamás dejarte solita, acompañarte en cada etapa de tu vida y amarte cada día un poquito más. Te lo prometo por el meñique y un besito. Te amo muchote. 🩶'},
 {title:'Nuestro número',type:'image',file:'Cupón romántico de abrazos y besos.png',text:'No te pasa que si ves las fechas en la que nos hicimos novios en la que nos reconciliamos y en la que volvemos a hablar siempre es un 21 y por eso siento que este es nuestro número y nuestro día amor y por eso para mí  siempre será más que especial este numerito por eso lo tenía que recalcar en este maravilloso calendario que espero te esté gustando porq ya se está acabando amor mío este día fue un poco corto pero no le quita lo muy especial que fue recordás eso mi amrocito porq quizáss no tenías muy en cuenta eso pero yo shi los pequeños detalles amrocito siempre son buenos la verdad te amo inmensamente princesaTiene un cupón de abrazos besos y apapachos por hacer que sea tan corto este día también unos dulces que quieras solo avísame y redimelo cuando estemos juntos esa es la única condición'},
 {title:'Nuestro menu',type:'image',file:'WhatsApp Image 2026-12-03 at 10.27.34 PM.jpeg',text:'Nuestro menu de enamoradoss.🩶'},
 {title:'Casi Navidad',type:'image',file:'dis23.jpeg',text:'Amorciiitooooo ya solo falta un día para nuestra primera navidad juntos y puede que está navidad estemos lejos pero se que seran muchos la que pasaremos juntos felices y en familia y con muchos regalos por esta serás así amrocito pero eso no le quita que será especial y maravillosa porq estamos juntos siendo la mejor parejita y la parejita más linda del mundo mundial amrocito mio de mi vida te amo inmensamente muchote y lo haré toda la vida y ese sentimiento solo se hace más grande cada día como ya sabrás mi princesa te amooooooooooooooo sabes te amo mucho muchote te extraño haciéndote esto y si ya llegaste hasta aquí quiero que vayas y me digas que me amas y que soy tu gordito hermoso así yo sabré que ya viste esto y lo apareciaste y lo amaste y que sabes que nuestras futuras navidades serán la mejor del mundo mundial con muchos regalos besos y apapachos y comidita navideña y postrecitos y todo mi niña entonces o por ahora estamos lejitos no te preocupes que eso en el futuro lo compensamos te amote y hablamos mañana en el último día de este calendario 🩶🩶🩶'},
 {title:'Feliz Navidad Y Cupon De Regalo De Navidad❤️',type:'image',file:'Regalo-de-navidad.jpg',text:'Feliz Navidad, mi amor. Espero que este pequeño calendario te haya hecho sonreír. Te quiero muchísimo y deseo que sigamos creando recuerdos, riéndonos, acompañándonos y te dejo un pqñoo cuponcito para el regalo que te planee para este dia especial. ❤️'}
];

const calendar=document.getElementById('calendar'),modal=document.getElementById('modal');
const welcomeScreen=document.getElementById('welcomeScreen'),mainCalendar=document.getElementById('mainCalendar'),enterCalendarBtn=document.getElementById('enterCalendarBtn');
const today=new Date();
const PREVIEW=false;

if(enterCalendarBtn&&welcomeScreen&&mainCalendar){
 enterCalendarBtn.addEventListener('click',()=>{
  welcomeScreen.classList.add('hidden');
  mainCalendar.classList.remove('hidden');
  window.scrollTo({top:0,behavior:'instant'});
 });
}

for(let day=1;day<=24;day++){
 const btn=document.createElement('button');btn.className='door';btn.textContent=day;
 const unlocked=PREVIEW||(today.getMonth()===11&&today.getDate()>=day);
 if(!unlocked){btn.classList.add('locked');btn.textContent='🔒';btn.title='Esta sorpresa se abre el '+day+' de diciembre';}
 else {btn.addEventListener('click',()=>openDay(day));}
 calendar.appendChild(btn);
}

function openDay(day){
 const s=surprises[day-1];document.getElementById('dayLabel').textContent=`DÍA ${day} · DICIEMBRE`;
 document.getElementById('title').textContent=s.title;const c=document.getElementById('content');c.innerHTML='';
 if(s.type==='text'){const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 if(s.type==='image'){const img=document.createElement('img');img.src=s.file;img.alt='Recuerdo';c.appendChild(img);if(s.text){const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}}
 if(s.type==='audio'){const a=document.createElement('audio');a.controls=true;a.src=s.file;c.appendChild(a);const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 if(s.type==='video'){const v=document.createElement('video');v.controls=true;v.src=s.file;c.appendChild(v);const p=document.createElement('p');p.textContent=s.text;c.appendChild(p)}
 modal.classList.remove('hidden');
}

document.getElementById('close').addEventListener('click',()=>modal.classList.add('hidden'));
modal.addEventListener('click',e=>{if(e.target===modal)modal.classList.add('hidden')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')modal.classList.add('hidden')});

// --- Contador Regresivo ---
function actualizarContadorSiguienteDia(){
 const ahora=new Date();
 const manana=new Date(ahora);
 manana.setDate(ahora.getDate()+1);
 manana.setHours(0,0,0,0);
 const diferencia=manana-ahora;
 const h=String(Math.floor((diferencia/(1000*60*60))%24)).padStart(2,'0');
 const m=String(Math.floor((diferencia/(1000*60))%60)).padStart(2,'0');
 const s=String(Math.floor((diferencia/1000)%60)).padStart(2,'0');
 const el=document.getElementById('countdown');
 if(el){el.innerText=`🔒 Falta ${h}h ${m}m ${s}s para la siguiente sorpresa`;}
}
setInterval(actualizarContadorSiguienteDia,1000);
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
