/* =========================================================
   Zu & Coffi · Ilustraciones SVG hechas a medida
   Cualquier elemento con data-ilus="..." se rellena con su dibujo.
   ========================================================= */
(function () {
  'use strict';

  var uid = 0;
  function nuevoId(p) { uid += 1; return p + '-' + uid; }

  var PALETA = {
    zu: {
      pelo: '#1C1A1A', sombra: '#2F2B2B', orejaIn: '#5A3F47', ojo: '#C8CF4A',
      nariz: '#6A4750', pecho: '#4A4545', bigote: '#9A938C', boca: '#000',
      parpado: '#7A7272', raya: null, hocico: null, cola: 22, pata: '#1C1A1A'
    },
    coffi: {
      pelo: '#8F7C62', sombra: '#7A6851', orejaIn: '#D9A3A0', ojo: '#7DB35B',
      nariz: '#D58F86', pecho: '#EADFCB', bigote: '#6B5B48', boca: '#4A3A2B',
      parpado: '#2B2118', raya: '#4A3A2B', hocico: '#EADFCB', cola: 15, pata: '#EADFCB'
    },
    calle: {
      pelo: '#2A2626', sombra: '#353030', orejaIn: '#4A3A3E', ojo: '#C8CF4A',
      nariz: '#5A4248', pecho: '#2A2626', bigote: '#7D7670', boca: '#000',
      parpado: '#6A6363', raya: null, hocico: null, cola: 9, pata: '#2A2626'
    }
  };

  function svg(viewBox, contenido, etiqueta) {
    var a11y = etiqueta ? 'role="img" aria-label="' + etiqueta + '"' : 'aria-hidden="true" focusable="false"';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + viewBox + '" ' + a11y + '>' + contenido + '</svg>';
  }

  /* ---------- Ojos ---------- */
  function ojos(c, animo, xs, y) {
    var s = '';
    xs.forEach(function (x) {
      if (animo === 'cerrados') {
        s += '<path d="M' + (x - 8) + ' ' + (y + 1) + ' Q' + x + ' ' + (y + 8) + ' ' + (x + 8) + ' ' + (y + 1) +
          '" stroke="' + c.parpado + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
        return;
      }
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="8.5" ry="9.5" fill="' + c.ojo + '"/>';
      s += '<ellipse cx="' + x + '" cy="' + y + '" rx="2.8" ry="7.5" fill="#111"/>';
      s += '<circle cx="' + (x + 2.5) + '" cy="' + (y - 3.5) + '" r="2" fill="#fff" opacity=".9"/>';
      if (animo === 'perezosos') {
        s += '<path d="M' + (x - 11) + ' ' + (y - 12) + ' H' + (x + 11) + ' V' + (y - 1) + ' H' + (x - 11) + ' Z" fill="' + c.pelo + '"/>';
        s += '<path d="M' + (x - 9) + ' ' + (y - 1) + ' H' + (x + 9) + '" stroke="#0D0D0D" stroke-width="2.4" stroke-linecap="round"/>';
      }
    });
    return s;
  }

  /* ---------- Gato sentado (de frente) ---------- */
  function gatoSentadoInterior(quien, animo) {
    var c = PALETA[quien];
    var s = '';
    var cola = 'M138 204 C 186 206, 194 160, 170 128';

    s += '<path d="' + cola + '" stroke="' + c.pelo + '" stroke-width="' + c.cola + '" fill="none" stroke-linecap="round"/>';
    if (c.raya) s += '<path d="' + cola + '" stroke="' + c.raya + '" stroke-width="' + c.cola + '" fill="none" stroke-dasharray="6 11"/>';

    // cuerpo
    s += '<path d="M100 92 C 62 92, 46 140, 50 186 C 52 210, 72 216, 100 216 C 128 216, 148 210, 150 186 C 154 140, 138 92, 100 92 Z" fill="' + c.pelo + '"/>';
    if (c.raya) {
      s += '<g stroke="' + c.raya + '" stroke-width="5" stroke-linecap="round" fill="none">' +
        '<path d="M53 148 Q 63 146 70 154"/><path d="M51 168 Q 61 166 68 174"/><path d="M53 188 Q 61 187 67 194"/>' +
        '<path d="M147 148 Q 137 146 130 154"/><path d="M149 168 Q 139 166 132 174"/><path d="M147 188 Q 139 187 133 194"/></g>';
    }
    // pecho
    if (quien === 'coffi') s += '<ellipse cx="100" cy="134" rx="20" ry="28" fill="' + c.pecho + '"/>';
    else if (quien === 'zu') s += '<path d="M90 112 L100 140 L110 112 L100 121 Z" fill="' + c.pecho + '"/>';
    else {
      // calvas: Zu cuando estaba en la calle
      s += '<ellipse cx="72" cy="160" rx="9" ry="6" fill="#6E5A5E"/><ellipse cx="128" cy="176" rx="7" ry="5" fill="#6E5A5E"/>';
    }
    // patas
    s += '<path d="M82 150 V206 M118 150 V206" stroke="' + c.sombra + '" stroke-width="15" stroke-linecap="round"/>';
    s += '<ellipse cx="82" cy="209" rx="12" ry="7" fill="' + c.pata + '"/><ellipse cx="118" cy="209" rx="12" ry="7" fill="' + c.pata + '"/>';
    // orejas
    // Coffi: punta de la oreja derecha cortada (marca de esterilización); de frente queda a la izquierda
    var orejaDer = quien === 'coffi' ? 'M60 68 L63.1 32 L76.4 32 L95 47 Z' : 'M60 68 L64 22 L95 47 Z';
    var orejaDerIn = quien === 'coffi' ? 'M68 56 L69.7 37 L74.5 37 L87 48 Z' : 'M68 56 L70 33 L87 48 Z';
    s += '<path d="' + orejaDer + ' M140 68 L136 22 L105 47 Z" fill="' + c.pelo + '"/>';
    s += '<path d="' + orejaDerIn + ' M132 56 L130 33 L113 48 Z" fill="' + c.orejaIn + '"/>';
    if (quien === 'zu') {
      // mechones de pelo largo
      s += '<path d="M60 78 L46 86 L61 91 Z M140 78 L154 86 L139 91 Z M64 22 L60 12 L69 24 Z M136 22 L140 12 L131 24 Z" fill="' + c.pelo + '"/>';
    }
    // cabeza
    s += '<ellipse cx="100" cy="74" rx="42" ry="36" fill="' + c.pelo + '"/>';
    if (c.raya) {
      s += '<g stroke="' + c.raya + '" stroke-width="4" stroke-linecap="round">' +
        '<path d="M100 42 V56 M89 45 L91 56 M111 45 L109 56"/>' +
        '<path d="M60 72 L73 75 M61 82 L73 81 M140 72 L127 75 M139 82 L127 81"/></g>';
    }
    if (c.hocico) s += '<ellipse cx="100" cy="92" rx="17" ry="11" fill="' + c.hocico + '"/>';
    s += ojos(c, animo, [83, 117], 72);
    // nariz y boca
    s += '<path d="M95 86 L105 86 L100 92 Z" fill="' + c.nariz + '"/>';
    s += '<path d="M100 92 Q 96 98 91 95 M100 92 Q 104 98 109 95" stroke="' + c.boca + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    // bigotes
    s += '<g stroke="' + c.bigote + '" stroke-width="1.4" stroke-linecap="round" opacity=".85"><path d="M82 92 L52 87 M82 96 L54 99 M118 92 L148 87 M118 96 L146 99"/></g>';
    return s;
  }

  function gato(quien, opts) {
    opts = opts || {};
    var animo = opts.animo || (quien === 'zu' ? 'perezosos' : 'abiertos');
    var nombre = quien === 'zu' ? 'Zu, gata negra' : 'Coffi, gato atigrado';
    var vb = opts.cara ? '44 14 112 104' : '0 0 200 230';
    return svg(vb, gatoSentadoInterior(quien, animo), opts.decorativo ? null : 'Ilustración de ' + nombre);
  }

  /* ---------- Gato dormido (enroscado) ---------- */
  function dormido(quien, opts) {
    opts = opts || {};
    var c = PALETA[quien];
    var s = '';
    var cola = 'M228 112 C 240 160, 150 168, 92 150';

    s += '<ellipse cx="145" cy="102" rx="88" ry="48" fill="' + c.pelo + '"/>';
    if (c.raya) {
      s += '<g stroke="' + c.raya + '" stroke-width="6" stroke-linecap="round" fill="none">' +
        '<path d="M125 58 Q 118 82 125 108"/><path d="M155 55 Q 148 82 156 110"/><path d="M185 60 Q 178 84 186 106"/><path d="M212 76 Q 206 92 212 104"/></g>';
    }
    // orejas y cabeza
    var corte = quien === 'coffi';
    s += '<path d="' + (corte ? 'M44 84 L39.3 54 L50.4 54 L66 64 Z' : 'M44 84 L38 46 L66 64 Z') + ' M84 62 L104 36 L108 76 Z" fill="' + c.pelo + '"/>';
    s += '<path d="' + (corte ? 'M47 74 L44.6 58 L49.3 58 L60 66 Z' : 'M47 74 L44 54 L60 66 Z') + ' M90 62 L102 46 L104 70 Z" fill="' + c.orejaIn + '"/>';
    s += '<circle cx="72" cy="98" r="38" fill="' + c.pelo + '"/>';
    if (c.raya) s += '<path d="M72 62 V74 M62 64 L64 74 M82 64 L80 74" stroke="' + c.raya + '" stroke-width="4" stroke-linecap="round"/>';
    if (c.hocico) s += '<ellipse cx="70" cy="113" rx="15" ry="10" fill="' + c.hocico + '"/>';
    s += '<path d="M50 98 Q58 105 66 98 M78 98 Q86 105 94 98" stroke="' + c.parpado + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    s += '<path d="M66 106 L74 106 L70 111 Z" fill="' + c.nariz + '"/>';
    if (quien === 'coffi') s += '<path d="M70 111 Q 64 118 59 114 M70 111 Q 76 118 81 114" stroke="' + c.boca + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    // cola y pata
    s += '<path d="' + cola + '" stroke="' + c.pelo + '" stroke-width="' + (c.cola + 2) + '" fill="none" stroke-linecap="round"/>';
    if (c.raya) s += '<path d="' + cola + '" stroke="' + c.raya + '" stroke-width="' + (c.cola + 2) + '" fill="none" stroke-dasharray="7 12"/>';
    s += '<ellipse cx="104" cy="140" rx="18" ry="9" fill="' + c.pata + '"/>';
    // zzz
    if (opts.zzz !== false) {
      s += '<g class="zzz" font-family="Lilita One, Segoe Print, Ink Free, cursive" font-weight="700" fill="' + (opts.colorZ || '#B4BA9F') + '">' +
        '<text x="114" y="44" font-size="20">z</text><text x="128" y="26" font-size="15">z</text><text x="140" y="12" font-size="11">z</text></g>';
    }
    var nombre = quien === 'zu' ? 'Zu' : 'Coffi';
    return svg('20 -4 236 172', s, opts.decorativo ? null : 'Ilustración de ' + nombre + ' durmiendo');
  }

  /* ---------- Hojas ---------- */
  function monstera(color, vena) {
    var m = nuevoId('mask');
    vena = vena || 'rgba(255,255,255,.18)';
    var s = '<defs><mask id="' + m + '"><rect x="-10" y="-10" width="220" height="230" fill="#fff"/>' +
      '<g stroke="#000" stroke-width="7" stroke-linecap="round"><path d="M14 78 L68 98 M20 124 L72 128 M46 164 L84 150 M186 78 L132 98 M180 124 L128 128 M154 164 L116 150"/></g>' +
      '<g fill="#000"><ellipse cx="72" cy="70" rx="6" ry="10"/><ellipse cx="128" cy="70" rx="6" ry="10"/><ellipse cx="82" cy="112" rx="4.5" ry="7"/><ellipse cx="118" cy="112" rx="4.5" ry="7"/></g>' +
      '</mask></defs>';
    s += '<path d="M100 34 L100 0" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/>';
    s += '<path mask="url(#' + m + ')" d="M100 196 C 40 176, 4 120, 16 66 C 28 22, 76 6, 100 34 C 124 6, 172 22, 184 66 C 196 120, 160 176, 100 196 Z" fill="' + color + '"/>';
    s += '<path d="M100 34 Q 98 110 100 192" stroke="' + vena + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
    return svg('0 -4 200 204', s);
  }

  function fronda(color) {
    var P0 = [10, 110], P1 = [150, 10], P2 = [300, 40];
    var s = '<path d="M10 110 Q150 10 300 40" stroke="' + color + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    var n = 16;
    for (var i = 1; i <= n; i++) {
      var t = i / (n + 1), u = 1 - t;
      var x = u * u * P0[0] + 2 * u * t * P1[0] + t * t * P2[0];
      var y = u * u * P0[1] + 2 * u * t * P1[1] + t * t * P2[1];
      var dx = 2 * u * (P1[0] - P0[0]) + 2 * t * (P2[0] - P1[0]);
      var dy = 2 * u * (P1[1] - P0[1]) + 2 * t * (P2[1] - P1[1]);
      var ang = Math.atan2(dy, dx) * 180 / Math.PI;
      var L = 64 * (1 - t * 0.55);
      [-1, 1].forEach(function (lado) {
        var a = ang + lado * 52;
        var r = a * Math.PI / 180;
        var cx = x + Math.cos(r) * L / 2, cy = y + Math.sin(r) * L / 2;
        s += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (L / 2).toFixed(1) +
          '" ry="5.5" transform="rotate(' + a.toFixed(1) + ' ' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ')" fill="' + color + '"/>';
      });
    }
    return svg('-30 -50 370 230', s);
  }

  /* ---------- Cosas favoritas (silueta de un color, con huecos) ---------- */
  function siluetaConHuecos(color, viewBox, ancho, alto, forma, huecos, extra) {
    var m = nuevoId('mask');
    var s = '<defs><mask id="' + m + '" maskUnits="userSpaceOnUse" x="-20" y="-20" width="' + (ancho + 40) + '" height="' + (alto + 40) + '">' +
      '<rect x="-20" y="-20" width="' + (ancho + 40) + '" height="' + (alto + 40) + '" fill="#fff"/>' + huecos + '</mask></defs>';
    s += '<g mask="url(#' + m + ')" fill="' + color + '">' + forma + '</g>';
    return svg(viewBox, s + (extra || ''));
  }

  // Lata de comida húmeda sabor salmón (bajita y ancha, como una de atún)
  function lata(color) {
    var forma = '<rect x="16" y="40" width="168" height="52"/><ellipse cx="100" cy="40" rx="84" ry="22"/><ellipse cx="100" cy="92" rx="84" ry="22"/>';
    var huecos = '<g stroke="#000" stroke-width="4.5" fill="none" stroke-linecap="round">' +
      '<ellipse cx="100" cy="40" rx="70" ry="15"/>' +
      '<ellipse cx="126" cy="36" rx="13" ry="6"/><path d="M113 37 L98 41"/>' +
      '<path d="M16 54 Q100 84 184 54"/><path d="M16 84 Q100 114 184 84"/></g>' +
      '<path d="M74 88 C 82 76, 106 74, 116 86 L128 78 L125 89 L128 100 L116 92 C 106 102, 82 100, 74 88 Z" fill="#000"/>' +
      '<circle cx="86" cy="86" r="2.6" fill="#fff"/>';
    return siluetaConHuecos(color, '0 14 200 104', 200, 120, forma, huecos);
  }

  // Salmón
  function salmon(color) {
    var forma = '<path d="M14 66 C 44 18, 150 14, 192 58 L232 28 L222 66 L232 104 L192 74 C 150 116, 44 112, 14 66 Z"/>' +
      '<path d="M96 30 L114 6 L142 26 Z"/><path d="M110 100 L122 122 L142 104 Z"/>';
    var huecos = '<circle cx="46" cy="58" r="6" fill="#000"/>' +
      '<g stroke="#000" stroke-width="4.5" fill="none" stroke-linecap="round">' +
      '<path d="M72 38 Q 86 66 72 94"/>' +
      '<path d="M104 52 q 9 9 0 18"/><path d="M124 48 q 9 9 0 18"/><path d="M144 54 q 9 9 0 18"/><path d="M114 72 q 9 9 0 18"/><path d="M134 70 q 9 9 0 18"/></g>';
    return siluetaConHuecos(color, '0 0 240 128', 240, 128, forma, huecos);
  }

  // Cordón con nudo y plumita, para perseguir
  function cordon(color) {
    var s = '<path d="M14 124 C 64 40, 112 164, 162 92 C 192 50, 236 44, 236 84 C 236 124, 184 124, 194 82 C 204 40, 262 28, 312 58" stroke="' + color + '" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<circle cx="14" cy="124" r="9" fill="' + color + '"/>' +
      '<g transform="rotate(30 312 58)" fill="' + color + '"><ellipse cx="336" cy="58" rx="24" ry="9"/>' +
      '<path d="M318 58 L306 50 M318 58 L306 66" stroke="' + color + '" stroke-width="4" stroke-linecap="round"/></g>';
    return svg('-10 0 380 160', s);
  }

  // Resorte de juguete
  function resorte(color) {
    var a = 7, b = 26, vueltas = 6, d = '';
    for (var i = 0; i <= vueltas * 48; i++) {
      var t = i / 48 * 2 * Math.PI;
      var x = 34 + a * t - b * Math.sin(t), y = 40 + b * Math.cos(t) * 0.9;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    var ancho = 34 + a * vueltas * 2 * Math.PI + 34;
    return svg('0 0 ' + ancho.toFixed(0) + ' 80', '<path d="' + d + '" stroke="' + color + '" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>');
  }

  // Pelota con franjas
  function pelota(color) {
    var forma = '<circle cx="100" cy="100" r="78"/>';
    var huecos = '<g stroke="#000" fill="none" stroke-linecap="round">' +
      '<path d="M24 86 Q100 112 176 86" stroke-width="9"/><path d="M28 122 Q100 148 172 122" stroke-width="9"/>' +
      '<path d="M52 56 Q66 42 84 38" stroke-width="7"/></g>';
    return siluetaConHuecos(color, '16 16 168 168', 200, 200, forma, huecos);
  }

  // Varita con plumas
  function varita(color) {
    var forma = '<path d="M20 226 L176 22" stroke="' + color + '" stroke-width="8" stroke-linecap="round" fill="none"/>' +
      '<path d="M176 22 C 222 26, 214 70, 196 90 C 180 108, 196 124, 170 140" stroke="' + color + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="168" cy="142" r="8"/>' +
      '<path d="M164 146 C 130 132, 96 142, 84 156 C 112 166, 142 160, 164 146 Z"/>' +
      '<path d="M164 148 C 136 158, 112 182, 110 202 C 136 196, 156 174, 164 148 Z"/>' +
      '<path d="M168 150 C 158 176, 160 206, 172 222 C 186 200, 184 174, 168 150 Z"/>';
    var huecos = '<g stroke="#000" stroke-width="2.5" fill="none" stroke-linecap="round">' +
      '<path d="M158 148 L94 155"/><path d="M160 152 L118 196"/><path d="M168 156 L172 212"/>' +
      '<path d="M120 145 L128 152 M108 149 L114 155 M140 166 L138 175 M128 178 L126 187 M163 176 L172 180 M164 192 L173 194"/></g>';
    return siluetaConHuecos(color, '0 0 240 240', 240, 240, forma, huecos);
  }

  // Ovillo de lana con su hilo suelto
  function ovillo(color) {
    var forma = '<circle cx="92" cy="92" r="72"/>' +
      '<path d="M146 140 C 170 170, 200 150, 220 168 S 250 196, 270 180" stroke="' + color + '" stroke-width="4" fill="none" stroke-linecap="round"/>';
    var huecos = '<g stroke="#000" stroke-width="4.5" fill="none" stroke-linecap="round">' +
      '<path d="M36 52 C 70 70, 80 120, 62 160"/><path d="M60 28 C 96 54, 110 110, 98 164"/><path d="M98 22 C 128 52, 140 98, 136 140"/>' +
      '<path d="M24 104 C 60 92, 120 104, 160 132"/><path d="M30 130 C 70 120, 116 130, 146 152"/>' +
      '<path d="M122 36 C 104 60, 70 76, 24 80"/></g>';
    return siluetaConHuecos(color, '10 10 270 196', 290, 220, forma, huecos);
  }

  // Ratoncito de juguete
  function raton(color) {
    var forma = '<path d="M60 120 C 60 70, 110 46, 160 56 C 196 64, 222 92, 230 118 C 232 126, 226 130, 218 130 L72 132 C 64 132, 60 128, 60 120 Z"/>' +
      '<circle cx="188" cy="58" r="20"/>' +
      '<path d="M62 124 C 30 126, 30 96, 8 100" stroke="' + color + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
    var huecos = '<circle cx="188" cy="58" r="10" fill="#000"/><circle cx="206" cy="96" r="5" fill="#000"/>' +
      '<g fill="#000"><ellipse cx="110" cy="92" rx="14" ry="10"/><ellipse cx="146" cy="108" rx="11" ry="8"/><ellipse cx="98" cy="118" rx="9" ry="6"/></g>' +
      '<path d="M218 112 L238 106 M218 118 L238 120" stroke="#000" stroke-width="3" stroke-linecap="round"/>';
    return siluetaConHuecos(color, '0 30 244 110', 244, 140, forma, huecos);
  }

  // Huellita
  function huella(color) {
    var s = '<g fill="' + color + '"><path d="M100 170 C 60 172, 46 140, 64 118 C 76 102, 88 96, 100 96 C 112 96, 124 102, 136 118 C 154 140, 140 172, 100 170 Z"/>' +
      '<ellipse cx="46" cy="86" rx="18" ry="24" transform="rotate(-20 46 86)"/><ellipse cx="80" cy="50" rx="19" ry="26" transform="rotate(-8 80 50)"/>' +
      '<ellipse cx="120" cy="50" rx="19" ry="26" transform="rotate(8 120 50)"/><ellipse cx="154" cy="86" rx="18" ry="24" transform="rotate(20 154 86)"/></g>';
    return svg('20 18 160 158', s);
  }

  /* ---------- Banderas ---------- */
  var BANDERAS = {
    brasil: '<rect width="60" height="42" fill="#229E45"/><path d="M30 5 L55 21 L30 37 L5 21 Z" fill="#F8D12F"/><circle cx="30" cy="21" r="9" fill="#2B49A3"/><path d="M21.5 19.5 Q30 16.5 38.6 22.5" stroke="#fff" stroke-width="1.5" fill="none"/>',
    colombia: '<rect width="60" height="21" fill="#FCD116"/><rect y="21" width="60" height="10.5" fill="#003893"/><rect y="31.5" width="60" height="10.5" fill="#CE1126"/>',
    espana: '<rect width="60" height="42" fill="#AA151B"/><rect y="10.5" width="60" height="21" fill="#F1BF00"/>'
  };
  var NOMBRES_PAIS = { brasil: 'Bandera de Brasil', colombia: 'Bandera de Colombia', espana: 'Bandera de España' };
  function bandera(pais, decorativa) {
    return svg('0 0 60 42', BANDERAS[pais], decorativa ? null : NOMBRES_PAIS[pais]);
  }

  /* ---------- Iconos (64x64) ---------- */
  var ICONOS = {
    huella: function () {
      return '<g fill="currentColor"><ellipse cx="32" cy="42" rx="12" ry="10"/><ellipse cx="17" cy="27" rx="5" ry="6.5"/><ellipse cx="26.5" cy="18" rx="5" ry="6.5"/><ellipse cx="37.5" cy="18" rx="5" ry="6.5"/><ellipse cx="47" cy="27" rx="5" ry="6.5"/></g>';
    },
    taza: function () {
      return '<path class="vapor" d="M25 20 C 21 15 29 12 25 6 M35 20 C 31 15 39 12 35 6" stroke="#848D72" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
        '<path d="M14 26 H46 V40 C46 50 38 56 30 56 C 22 56 14 50 14 40 Z" fill="#F2E3B6" stroke="#7A5C34" stroke-width="3"/>' +
        '<path d="M46 30 C 56 30 56 44 46 44" fill="none" stroke="#7A5C34" stroke-width="3"/>' +
        '<ellipse cx="30" cy="26" rx="16" ry="3.5" fill="#7A5C34"/>' +
        '<path d="M8 59 H52" stroke="#F2D094" stroke-width="4" stroke-linecap="round"/>';
    },
    espejo: function () {
      return '<rect x="29" y="54" width="6" height="8" rx="2" fill="#D4AE6A"/>' +
        '<ellipse cx="32" cy="32" rx="19" ry="25" fill="#F2D094" stroke="#D4AE6A" stroke-width="2"/>' +
        '<ellipse cx="32" cy="32" rx="14" ry="20" fill="#DDEBEF"/>' +
        '<path d="M25 34 L24 24 L30 30 Z M39 34 L40 24 L34 30 Z" fill="#1C1A1A"/><circle cx="32" cy="37" r="8" fill="#1C1A1A"/>' +
        '<circle cx="29" cy="36" r="1.6" fill="#C8CF4A"/><circle cx="35" cy="36" r="1.6" fill="#C8CF4A"/>' +
        '<path d="M22 22 L27 17" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M52 8 l1.8 4.4 4.4 1.8 -4.4 1.8 -1.8 4.4 -1.8 -4.4 -4.4 -1.8 4.4 -1.8z" fill="#E9B85C"/>';
    },
    arbol: function () {
      return '<rect x="29" y="36" width="7" height="24" rx="2" fill="#7A5C34"/><path d="M33 44 L44 36" stroke="#7A5C34" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="32" cy="26" r="16" fill="#848D72"/><circle cx="18" cy="33" r="10" fill="#848D72"/><circle cx="46" cy="32" r="10" fill="#848D72"/><circle cx="40" cy="18" r="8" fill="#2F4436"/>' +
        '<g fill="#1C1A1A"><circle cx="45" cy="30" r="4.5"/><path d="M41.5 28 L41.5 23 L45 26.5 Z M48.5 28 L48.5 23 L45 26.5 Z"/><ellipse cx="45" cy="36" rx="4" ry="3.5"/></g>' +
        '<circle cx="43.5" cy="30" r=".9" fill="#C8CF4A"/><circle cx="46.5" cy="30" r=".9" fill="#C8CF4A"/>';
    },
    inspeccion: function () {
      return '<path d="M8 26 H42 L39 54 H11 Z" fill="#F2D094" stroke="#7A5C34" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M16 26 C16 14 34 14 34 26" fill="none" stroke="#7A5C34" stroke-width="2.5"/>' +
        '<circle cx="42" cy="38" r="10" fill="rgba(250,243,222,.9)" stroke="#2F4436" stroke-width="3.5"/>' +
        '<path d="M49 45 L58 54" stroke="#2F4436" stroke-width="5" stroke-linecap="round"/>';
    },
    piernasNo: function () {
      return '<rect x="12" y="24" width="40" height="14" rx="5" fill="#848D72"/><rect x="8" y="34" width="48" height="14" rx="5" fill="#B4BA9F"/>' +
        '<rect x="4" y="32" width="10" height="18" rx="4" fill="#848D72"/><rect x="50" y="32" width="10" height="18" rx="4" fill="#848D72"/>' +
        '<path d="M12 50 V56 M52 50 V56" stroke="#7A5C34" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="48" cy="14" r="10" fill="#F2E3B6" stroke="#B5523B" stroke-width="3"/><path d="M41 7 L55 21" stroke="#B5523B" stroke-width="3"/>';
    },
    piernasSi: function () {
      return '<rect x="12" y="24" width="40" height="14" rx="5" fill="#848D72"/><rect x="8" y="34" width="48" height="14" rx="5" fill="#B4BA9F"/>' +
        '<rect x="4" y="32" width="10" height="18" rx="4" fill="#848D72"/><rect x="50" y="32" width="10" height="18" rx="4" fill="#848D72"/>' +
        '<path d="M12 50 V56 M52 50 V56" stroke="#7A5C34" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M32 21 C 22 14 22 5 28 5 C 30.5 5 32 8 32 8 C 32 8 33.5 5 36 5 C 42 5 42 14 32 21 Z" fill="#B5523B"/>';
    },
    sol: function () {
      var s = '<circle cx="32" cy="32" r="12" fill="#E9B85C"/><g stroke="#E9B85C" stroke-width="3.5" stroke-linecap="round">';
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += '<path d="M' + (32 + Math.cos(a) * 18).toFixed(1) + ' ' + (32 + Math.sin(a) * 18).toFixed(1) +
          ' L' + (32 + Math.cos(a) * 26).toFixed(1) + ' ' + (32 + Math.sin(a) * 26).toFixed(1) + '"/>';
      }
      return s + '</g>';
    },
    luna: function () {
      var m = nuevoId('luna');
      return '<defs><mask id="' + m + '"><rect width="64" height="64" fill="#fff"/><circle cx="40" cy="24" r="17" fill="#000"/></mask></defs>' +
        '<circle cx="30" cy="34" r="20" fill="#E9B85C" mask="url(#' + m + ')"/>' +
        '<path d="M48 40 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5 -3.5 -3.5 -1.5 3.5 -1.5z M54 18 l1 2.4 2.4 1 -2.4 1 -1 2.4 -1 -2.4 -2.4 -1 2.4 -1z" fill="#B4BA9F"/>';
    },
    salto: function () {
      return '<rect x="40" y="16" width="20" height="5" rx="2" fill="#F2D094"/><rect x="47" y="21" width="5" height="6" fill="#D4AE6A"/>' +
        '<path d="M10 56 C 12 26, 34 10, 46 12" fill="none" stroke="#848D72" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round"/>' +
        '<path d="M38 6 L47 12 L39 18" fill="none" stroke="#848D72" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g fill="#7A5C34"><ellipse cx="10" cy="58" rx="4" ry="3"/><circle cx="6" cy="53" r="1.6"/><circle cx="10" cy="52" r="1.6"/><circle cx="14" cy="53" r="1.6"/></g>';
    },
    corona: function () {
      return '<path d="M10 46 L8 20 L22 32 L32 12 L42 32 L56 20 L54 46 Z" fill="#E9B85C" stroke="#C9963F" stroke-width="2" stroke-linejoin="round"/>' +
        '<rect x="10" y="46" width="44" height="7" rx="2" fill="#C9963F"/>' +
        '<circle cx="32" cy="36" r="4" fill="#848D72"/><circle cx="20" cy="38" r="3" fill="#B5523B"/><circle cx="44" cy="38" r="3" fill="#B5523B"/>';
    },
    casa: function () {
      return '<path d="M8 30 L32 10 L56 30" fill="none" stroke="#2F4436" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M14 28 V54 H50 V28 L32 14 Z" fill="#F2E3B6" stroke="#2F4436" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M32 48 C 20 40 20 30 27 30 C 30 30 32 33 32 33 C 32 33 34 30 37 30 C 44 30 44 40 32 48 Z" fill="#B5523B"/>';
    }
  };
  function icono(nombre) { return svg('0 0 64 64', ICONOS[nombre]()); }

  /* ---------- Escenas ---------- */
  function escenaCalle() {
    var s = '<rect width="240" height="220" fill="#2F4436"/>' +
      '<g fill="#F2E3B6"><circle cx="30" cy="30" r="1.5"/><circle cx="92" cy="20" r="1.2"/><circle cx="120" cy="46" r="1.5"/><circle cx="18" cy="80" r="1.2"/><circle cx="140" cy="16" r="1"/></g>' +
      '<circle cx="58" cy="44" r="18" fill="#F2E3B6" opacity=".92"/><circle cx="66" cy="38" r="16" fill="#2F4436"/>' +
      '<path d="M174 58 L118 206 H236 L188 58 Z" fill="#E9B85C" opacity=".14"/>' +
      '<circle cx="181" cy="56" r="30" fill="#E9B85C" opacity=".16"/>' +
      '<rect x="178" y="52" width="6" height="160" fill="#1F2E25"/>' +
      '<path d="M166 52 H196 L189 38 H173 Z" fill="#1F2E25"/><circle cx="181" cy="56" r="5" fill="#F3D27A"/>' +
      '<rect x="0" y="204" width="240" height="16" fill="#1F2E25"/>' +
      '<g transform="translate(128 120) scale(0.34 0.4)">' + gatoSentadoInterior('calle', 'perezosos') + '</g>';
    return svg('0 0 240 220', s, 'Ilustración: Zu, muy flaca, sola en la calle de noche bajo una farola');
  }

  function cabecita(cx, cy, pelo, raya, ojo) {
    var s = '<path d="M' + (cx - 17) + ' ' + (cy - 6) + ' L' + (cx - 15) + ' ' + (cy - 28) + ' L' + (cx - 3) + ' ' + (cy - 17) + ' Z M' +
      (cx + 17) + ' ' + (cy - 6) + ' L' + (cx + 15) + ' ' + (cy - 28) + ' L' + (cx + 3) + ' ' + (cy - 17) + ' Z" fill="' + pelo + '"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="19" fill="' + pelo + '"/>';
    if (raya) s += '<path d="M' + cx + ' ' + (cy - 18) + ' V' + (cy - 10) + ' M' + (cx - 7) + ' ' + (cy - 16) + ' L' + (cx - 6) + ' ' + (cy - 9) + ' M' + (cx + 7) + ' ' + (cy - 16) + ' L' + (cx + 6) + ' ' + (cy - 9) + '" stroke="' + raya + '" stroke-width="2.5" stroke-linecap="round"/>';
    s += '<circle cx="' + (cx - 7) + '" cy="' + (cy - 1) + '" r="4.5" fill="' + ojo + '"/><circle cx="' + (cx + 7) + '" cy="' + (cy - 1) + '" r="4.5" fill="' + ojo + '"/>';
    s += '<circle cx="' + (cx - 7) + '" cy="' + (cy - 1) + '" r="2.2" fill="#111"/><circle cx="' + (cx + 7) + '" cy="' + (cy - 1) + '" r="2.2" fill="#111"/>';
    s += '<circle cx="' + (cx - 6) + '" cy="' + (cy - 2.5) + '" r="1" fill="#fff"/><circle cx="' + (cx + 8) + '" cy="' + (cy - 2.5) + '" r="1" fill="#fff"/>';
    s += '<path d="M' + (cx - 2.5) + ' ' + (cy + 6) + ' H' + (cx + 2.5) + ' L' + cx + ' ' + (cy + 9) + ' Z" fill="#D58F86"/>';
    return s;
  }

  function escenaCaja() {
    var s = '<path d="M40 82 L62 54 H158 L180 82 Z" fill="#B88A55"/>' +
      cabecita(68, 78, '#9C9C9C', null, '#9FC3D9') +
      cabecita(110, 70, '#8F7C62', '#4A3A2B', '#7DB35B') +
      cabecita(152, 78, '#C98B4E', '#9A5F2C', '#D6B84A') +
      '<ellipse cx="98" cy="86" rx="7" ry="4.5" fill="#EADFCB"/><ellipse cx="122" cy="86" rx="7" ry="4.5" fill="#EADFCB"/>' +
      '<path d="M28 84 H192 L184 170 H36 Z" fill="#D2A66C" stroke="#8A6A40" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M28 84 L6 108 L36 112 Z" fill="#C4955B" stroke="#8A6A40" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M192 84 L214 108 L184 112 Z" fill="#C4955B" stroke="#8A6A40" stroke-width="2" stroke-linejoin="round"/>' +
      '<rect x="96" y="84" width="28" height="86" fill="#E8D3A8" opacity=".7"/>' +
      '<path d="M146 138 C 140 132 141 126 146 127 C 147.5 127.3 148 129 148 129 C 148 129 148.5 127.3 150 127 C 155 126 156 132 150 138 L148 140 Z" fill="#B5523B" opacity=".75"/>';
    return svg('0 0 220 180', s, 'Ilustración: Coffi y sus hermanos asomándose desde una caja de cartón');
  }

  /* ---------- Exponer y rellenar ---------- */
  window.Ilus = { gato: gato, dormido: dormido, monstera: monstera, fronda: fronda, lata: lata, salmon: salmon, cordon: cordon, resorte: resorte, pelota: pelota, varita: varita, ovillo: ovillo, raton: raton, huella: huella, bandera: bandera, icono: icono, escenaCalle: escenaCalle, escenaCaja: escenaCaja };

  function rellenar(raiz) {
    (raiz || document).querySelectorAll('[data-ilus]').forEach(function (el) {
      var d = el.dataset;
      var dec = d.decorativo === 'si';
      var html = '';
      switch (d.ilus) {
        case 'gato': html = gato(d.gato, { animo: d.animo, cara: d.cara === 'si', decorativo: dec }); break;
        case 'dormido': html = dormido(d.gato, { decorativo: dec, colorZ: d.colorZ }); break;
        case 'monstera': html = monstera(d.color || '#848D72', d.vena); break;
        case 'fronda': html = fronda(d.color || '#848D72'); break;
        case 'lata': html = lata(d.color || '#848D72'); break;
        case 'salmon': html = salmon(d.color || '#848D72'); break;
        case 'cordon': html = cordon(d.color || '#848D72'); break;
        case 'resorte': html = resorte(d.color || '#848D72'); break;
        case 'pelota': html = pelota(d.color || '#848D72'); break;
        case 'varita': html = varita(d.color || '#848D72'); break;
        case 'ovillo': html = ovillo(d.color || '#848D72'); break;
        case 'raton': html = raton(d.color || '#848D72'); break;
        case 'huella': html = huella(d.color || '#848D72'); break;
        case 'bandera': html = bandera(d.pais, dec); break;
        case 'icono': html = icono(d.icono); break;
        case 'escena-calle': html = escenaCalle(); break;
        case 'escena-caja': html = escenaCaja(); break;
      }
      el.innerHTML = html;
    });
  }
  rellenar();
})();
