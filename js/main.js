/* =========================================================
   Zu & Coffi · Interacciones
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Aparición al hacer scroll ---------- */
  var revelar = document.querySelectorAll('.revelar');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revelar.forEach(function (el) { io.observe(el); });
  } else {
    revelar.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Tarjetas de curiosidades ---------- */
  document.querySelectorAll('.flip').forEach(function (tarjeta) {
    tarjeta.addEventListener('click', function () {
      var volteada = tarjeta.classList.toggle('volteada');
      tarjeta.setAttribute('aria-pressed', volteada ? 'true' : 'false');
    });
  });

  /* ---------- Visor de fotos ---------- */
  var visor = document.getElementById('visor');
  if (visor && typeof visor.showModal === 'function') {
    var vImg = visor.querySelector('img');
    var vTxt = visor.querySelector('p');
    document.querySelectorAll('.polaroid img').forEach(function (img) {
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      function abrir() {
        var pie = img.closest('figure').querySelector('figcaption');
        vImg.src = img.src;
        vImg.alt = img.alt;
        vTxt.textContent = pie ? pie.textContent : '';
        visor.showModal();
      }
      img.addEventListener('click', abrir);
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(); }
      });
    });
    visor.addEventListener('click', function (e) {
      if (e.target === visor || e.target.closest('.visor__cerrar')) visor.close();
    });
  }

  /* ---------- Test: ¿Eres más Zu o más Coffi? ---------- */
  var quiz = document.getElementById('quiz');
  if (!quiz) return;

  var preguntas = [
    { q: 'Llega una visita a casa. ¿Qué haces?', o: [
      ['Le reviso el bolso, los zapatos y las intenciones.', 'zu'],
      ['La observo con calma desde mi rincón y luego decido si me cae bien.', 'coffi']] },
    { q: 'Tu plan ideal para un domingo:', o: [
      ['Tirarme al suelo justo donde pega el sol.', 'coffi'],
      ['Subir lo más alto posible y vigilar mi reino.', 'zu']] },
    { q: 'Suena una lata en la cocina.', o: [
      ['Llego antes de que terminen de abrirla.', 'zu'],
      ['Lo huelo, lo pienso y, si la textura no me convence, ni lo toco.', 'coffi']] },
    { q: 'Antes de dormir…', o: [
      ['Me aseguro de que todos en casa estén acostados (y callados).', 'coffi'],
      ['Me miro al espejo y me recuerdo que soy una máquina.', 'zu']] },
    { q: 'Hay que dar un salto difícil.', o: [
      ['Salto primero y pregunto después.', 'zu'],
      ['Lo estudio con calma… y luego salto más alto que nadie.', 'coffi']] },
    { q: '¿Cuál sería tu frase?', o: [
      ['«Primero el sol, luego todo lo demás.»', 'coffi'],
      ['«Sobreviví a la calle; puedo con un lunes.»', 'zu']] }
  ];

  var resultados = {
    zu: {
      t: '¡Eres más Zu!',
      d: 'Valiente, independiente y con un carácter que no te cabe en el cuerpo. Te comes todo lo que venga del mar sin dramas, te ganas tu lugar donde sea y siempre vas un paso por delante. En pocas palabras: eres una máquina.',
      c: '«Te doy la bienvenida al club. Ahora, enséñame qué llevas en el bolso.» — Zu',
      enlace: '<a class="boton boton--zu" href="zu.html">Conoce a Zu</a>'
    },
    coffi: {
      t: '¡Eres más Coffi!',
      d: 'Cariñoso, tranquilo y con alma de deportista cuando hace falta. Sabes disfrutar de un buen rayo de sol, eliges a tu gente con el corazón y pones orden en casa sin perder la calma.',
      c: '«Un placer conocerte. Siéntate, ponte cómodo… mientras te analizo.» — Coffi',
      enlace: '<a class="boton boton--coffi" href="coffi.html">Conoce a Coffi</a>'
    },
    empate: {
      t: '¡Eres un Zuffi!',
      d: 'Mitad máquina, mitad señor. Tienes la valentía de Zu y el corazón de Coffi: primero exploras todo y luego te acurrucas al sol.',
      c: '«Mmm… nos lo vamos a tener que repartir.» — Zu y Coffi',
      enlace: '<a class="boton boton--zu" href="zu.html">Conoce a Zu</a><a class="boton boton--coffi" href="coffi.html">Conoce a Coffi</a>'
    }
  };

  var paso = 0;
  var puntos = { zu: 0, coffi: 0 };

  function progreso() {
    var s = '<div class="quiz__progreso" aria-hidden="true">';
    for (var i = 0; i < preguntas.length; i++) s += '<span class="' + (i < paso ? 'hecho' : '') + '"></span>';
    return s + '</div>';
  }

  function inicio() {
    paso = 0; puntos = { zu: 0, coffi: 0 };
    quiz.innerHTML =
      '<div class="quiz__duo">' + Ilus.gato('zu', { decorativo: true }) + Ilus.gato('coffi', { decorativo: true }) + '</div>' +
      '<h3>Seis preguntas, una verdad felina</h3>' +
      '<p>Responde con sinceridad (Zu lo va a saber si mientes).</p>' +
      '<div class="botones"><button class="boton" type="button" id="empezar">Empezar el test</button></div>';
    document.getElementById('empezar').addEventListener('click', function () { pregunta(true); });
  }

  function pregunta(enfocar) {
    var p = preguntas[paso];
    var opciones = p.o.map(function (op, i) {
      return '<button class="opcion" type="button" data-gato="' + op[1] + '"><span class="opcion__letra">' + 'AB'.charAt(i) + '</span><span>' + op[0] + '</span></button>';
    }).join('');
    quiz.innerHTML = progreso() +
      '<p class="quiz__contador">Pregunta ' + (paso + 1) + ' de ' + preguntas.length + '</p>' +
      '<h3 class="quiz__pregunta" tabindex="-1">' + p.q + '</h3>' +
      '<div class="quiz__opciones">' + opciones + '</div>';
    quiz.querySelectorAll('.opcion').forEach(function (b) {
      b.addEventListener('click', function () {
        puntos[b.dataset.gato] += 1;
        paso += 1;
        if (paso < preguntas.length) pregunta(true); else resultado();
      });
    });
    if (enfocar) quiz.querySelector('.quiz__pregunta').focus({ preventScroll: true });
  }

  function resultado() {
    var r = puntos.zu > puntos.coffi ? 'zu' : (puntos.coffi > puntos.zu ? 'coffi' : 'empate');
    var R = resultados[r];
    var ilus = r === 'empate'
      ? '<div class="quiz__duo">' + Ilus.gato('zu', { decorativo: true }) + Ilus.gato('coffi', { decorativo: true }) + '</div>'
      : Ilus.gato(r, { decorativo: true, animo: r === 'zu' ? 'perezosos' : 'abiertos' });
    quiz.innerHTML =
      '<div class="quiz__resultado">' + ilus +
      '<p class="quiz__marcador">Zu ' + puntos.zu + ' · Coffi ' + puntos.coffi + '</p>' +
      '<h3 tabindex="-1">' + R.t + '</h3>' +
      '<p>' + R.d + '</p>' +
      '<blockquote>' + R.c + '</blockquote>' +
      '<div class="botones"><button class="boton boton--claro" type="button" id="repetir">Repetir el test</button>' + R.enlace + '</div>' +
      '</div>';
    quiz.querySelector('h3').focus({ preventScroll: true });
    document.getElementById('repetir').addEventListener('click', function () { paso = 0; puntos = { zu: 0, coffi: 0 }; pregunta(true); });
  }

  inicio();
})();
