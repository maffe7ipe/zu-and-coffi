# Brief técnico: Landing "Zu & Coffi"

**Versión:** 1.0, borrador para validar
**Fecha:** 9 de diciembre de 2026

---

## 1. Objetivo

Una landing para **familia y amigos** que les permita **conocer a Zu y a Coffi y sentirse más cerca de ellos** a través de su historia. Los propios gatos narran la historia en primera persona.

- **Público:** familia y amigos (cercanos, en confianza).
- **Sensación buscada:** ternura, cercanía, humor suave y algo de emoción con la historia del rescate de Zu.
- **Formato:** archivos locales que se abren con doble clic, sin servidor ni hosting. Más adelante podría publicarse en GitHub Pages sin cambios.

---

## 2. Personajes y voz narrativa

### Zu, "La Máquina" 🐈‍⬛
- **Quién es:** gata negra rescatada de la calle en Campinas (Brasil). Tenía unos 5 años cuando la encontraron; lleva casi 5 años en casa.
- **Personalidad (voz):** una superviviente orgullosa, valiente y algo dramática. Habla como una reina que viene de abajo: segura de sí misma, directa, con ironía y un lado tierno que casi nunca enseña. Se llama a sí misma "la princesa de la casa" y "una máquina".
- **Muletillas posibles:** "Soy una máquina.", "Esto queda inspeccionado.", "Las piernas humanas no son para mí, gracias."
- **Apodos:** Princesa, Cochita, Zusinha, Máquina.
- **Origen del nombre:** caminaba como un zombi ("zumbi" en portugués), y de ahí quedó Zu.

### Coffi, "El Señor" 🐈
- **Quién es:** gato atigrado adoptado en una ONG de Campinas con 8 meses. Lo habían abandonado en una caja con sus hermanos. Él eligió a su papá humano entre toda la gente que lo quería adoptar.
- **Personalidad (voz):** un caballero tranquilo, cariñoso y algo prudente, pero atlético. Habla con calma, con cierta elegancia y un humor bonachón. Es el "hermano menor" que admira a Zu, pero también la pone en su sitio cuando hace falta.
- **Muletillas posibles:** "Con permiso, me subo a tus piernas.", "Primero el sol, luego todo lo demás."
- **Apodos:** Príncipe, Cochito, Coffisin, El Señor.
- **Origen del nombre:** en casa aman el café. Se llama "Coffi" porque así suena, no como se escribe.

### La relación entre los dos
Al principio Zu le daba patadas voladoras a Coffi. Hoy son inseparables: juegan, se acompañan y se cuidan. Zu es la exploradora que le enseña por dónde saltar; Coffi es más prudente, pero más fuerte y ágil (hace parkour en las paredes). Cuando Zu maúlla demasiado de noche, Coffi la agarra del cuello y la acuesta a dormir.

---

## 3. Arquitectura del sitio

Tres páginas HTML que comparten estilos y recursos:

```
Zu_and_Cofi/
├── index.html          → Home: presentación de los dos + test
├── zu.html             → La historia de Zu
├── coffi.html          → La historia de Coffi
├── css/estilos.css
├── js/main.js          → test, animaciones y navegación
├── img/ilustraciones/  → ilustraciones SVG (hechas a medida)
├── fotos/zu/           → 5 fotos de Zu  (las aportas tú)
├── fotos/coffi/        → 5 fotos de Coffi (las aportas tú)
└── videos/             → opcional
```

Habrá un menú fijo con tres enlaces: Inicio · Zu · Coffi.

### 3.1 Home (`index.html`)
1. **Hero:** ilustración de los dos gatos entre hojas tropicales, con el título *"Zu & Coffi: dos gatos, tres países, una casa"*.
2. **Preséntense, por favor:** un párrafo breve de cada uno, en su voz, y una tarjeta que lleva a su página.
3. **Nuestro viaje:** línea de tiempo ilustrada con Campinas 🇧🇷 → Colombia 🇨🇴 → España 🇪🇸.
4. **Cómo nos hicimos hermanos:** de las patadas voladoras a la hermandad, contado en diálogo entre los dos.
5. **¿Eres más Zu o más Coffi?:** test interactivo de 6 preguntas (por ejemplo: "¿Piernas humanas o suelo al sol?", "¿Inspeccionas los bolsos de las visitas?"). Al final muestra un resultado con ilustración y un mensaje del gato ganador, y permite repetirlo.
6. **Pie de página:** "Hecho con amor (y pelos) en España".

### 3.2 Página de Zu (`zu.html`)
1. **Portada:** la foto de portada de Zu con un marco ilustrado.
2. **Carnet felino:** nombre, apodos, edad aproximada, origen, color, personalidad y superpoder ("trepar cualquier árbol").
3. **Mi historia, por Zu:** narración en capítulos, con las fotos repartidas entre ellos:
   - *Capítulo 1: La calle.* Flaca, sin pelo, tambaleándose.
   - *Capítulo 2: "Es una hembra adulta".* La visita al veterinario y la sorpresa.
   - *Capítulo 3: Meses de batalla.* Los tratamientos y el miedo; "soy una máquina".
   - *Capítulo 4: Princesa en tres países.* Brasil, Colombia y España.
4. **Mi nombre:** la historia de "Zumbi" → Zu.
5. **Curiosidades:** tarjetas ilustradas que se voltean al pasar el ratón o tocarlas:
   - Nunca se sube a las piernas de nadie.
   - Cada noche se mira al espejo del baño y se habla ("soy una máquina").
   - Es una trepadora de árboles nata.
   - Revisa las pertenencias de toda visita.
6. **Sobre mi hermano:** su opinión sobre Coffi y un enlace a su página.

### 3.3 Página de Coffi (`coffi.html`)
Misma estructura, con contenido propio:
- **Capítulos:** *La caja*, *La ONG*, *Yo lo elegí a él* (cómo eligió a su papá humano) y *Llegar a casa de una tal Zu*.
- **Carnet:** superpoder "parkour en las paredes".
- **Curiosidades:**
  - Siempre quiere estar en las piernas de su mamá humana.
  - Se tumba en el suelo a tomar el sol.
  - Es el guardián del sueño: acuesta a Zu cuando maúlla de más.
  - Es un atleta de salto alto.

---

## 4. Diseño visual

- **Concepto:** un bosque tropical ilustrado y cálido, como un cuaderno de viaje.
- **Paleta:**

| Rol | Color | Uso |
|---|---|---|
| Verde selva | `#1F4D3A` | Títulos, menú, fondos oscuros |
| Verde hoja | `#3F7D58` | Botones y acentos |
| Verde claro | `#A8C9A0` | Fondos de sección y detalles |
| Verde niebla | `#E8F0E3` | Fondo general |
| Madera clara | `#D9B98C` | Marcos, tarjetas y bordes |
| Madera crema | `#F5EBDD` | Fondos de tarjetas |
| Acento café | `#6B4A2F` | Detalles para Coffi |
| Negro Zu | `#1A1A1A` | Detalles para Zu, con ojos ámbar `#E0A526` |

- **Ilustraciones:** SVG dibujados a medida: hojas de monstera y palmera, ramas, huellas, siluetas de Zu (negra, ojos ámbar) y de Coffi (atigrado), la taza de café de Coffi, el espejo de Zu y un mapa simple del viaje.
- **Tipografías:** una manuscrita amable para títulos y una legible para el texto. Se incluyen dentro del proyecto para que funcione sin internet.
- **Fotos:** con marco de madera clara, ligera rotación tipo polaroid y pie de foto escrito por el gato.
- **Animaciones:** suaves. Las secciones aparecen al hacer scroll, las hojas se mueven un poco y las tarjetas de curiosidades se voltean. Se respeta la opción "reducir movimiento" del sistema.
- **Responsive:** se ve bien en computadora y en celular.

---

## 5. Requisitos técnicos

- HTML, CSS y JavaScript puros, sin frameworks ni proceso de compilación.
- Funciona abriendo `index.html` con doble clic, sin internet (todo va incluido en la carpeta).
- Fotos optimizadas a un ancho máximo de unos 1600 px para que cargue rápido.
- Accesibilidad: textos alternativos en las fotos, buen contraste y navegación con teclado.
- Compatible con Chrome, Edge, Firefox y Safari.
- Preparado para subirlo a GitHub Pages más adelante, si algún día quieres.

---

## 6. Cómo vas a verla

1. Entra en la carpeta `Desktop\CLAUDIA\Zu_and_Cofi`.
2. Haz doble clic en `index.html`. Se abrirá en tu navegador.
3. Mientras trabajo, también te la puedo mostrar en el navegador integrado de esta app para que veas los avances sin salir de aquí.

Para compartirla con familia y amigos más adelante, hay dos caminos: enviarles la carpeta comprimida en un .zip o publicarla en GitHub Pages (gratis, con tu cuenta).

---

## 7. Material que necesito de ti

Deja las fotos en estas carpetas, con estos nombres:

| Carpeta | Archivos |
|---|---|
| `fotos/zu/` | `portada.jpg`, `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| `fotos/coffi/` | `portada.jpg`, `1.jpg`, `2.jpg`, `3.jpg`, `4.jpg` |
| `videos/` | Opcional, si encuentras alguno |

Si puedes, cuéntame en una línea qué se ve en cada foto (por ejemplo, "Zu en el árbol" o "Coffi al sol"). Así la coloco en el capítulo que le corresponde y escribo su pie de foto. Si no, las reviso yo y las coloco.

---

## 8. Datos por confirmar (para el carnet)

- [ ] Fechas aproximadas: llegada de Zu (¿principios de 2022?), mudanza a Colombia y llegada a España.
- [ ] Edades actuales aproximadas (calculo que Zu tiene unos 10 años y Coffi unos 5).
- [ ] Color de ojos de cada uno.
- [ ] ¿Cómo os llaman los gatos en la historia: "mamá" y "papá", o por vuestros nombres?
- [ ] ¿Comida o premio favorito de cada uno? (opcional)
