(function () {
  var es = {
    "skip": "Saltar al contenido",
    "nav.games": "Juegos", "nav.promise": "Nuestra promesa", "nav.about": "Nosotros", "nav.contact": "Contacto",
    "hero.eyebrow": "Estudio independiente de juegos móviles",
    "hero.lead": "Fair Mischief crea juegos móviles pequeños e ingeniosos que juegan limpio: nunca pay to win.",
    "hero.cta1": "Ver lo que viene", "hero.cta2": "Escríbenos",
    "games.eyebrow": "Juegos", "games.title": "Juegos pequeños. Mucha travesura.",
    "games.lead": "Trazo ya está listo: juégalo en el navegador o instálalo en tu móvil, con Google Play y la App Store en camino. Y Órbita, nuestro segundo juego, ya se puede probar como prototipo.",
    "games.tag1": "Juega ya", "games.g1d": "Dibuja con el dedo, cierra zonas para conquistarlas y corta los trazos del rival. Campaña de 12 niveles, tintas especiales y reto diario.", "games.g1install": "Android y iPhone: abre Trazo y pulsa «Descargar» para instalarlo como app. Versiones en tiendas, próximamente.", "games.g1cta": "Jugar en el navegador",
    "games.tag2": "Prototipo", "games.g2d": "Lanza flotas desde tus planetas y deja que la gravedad curve su rumbo. Turnos simultáneos contra la IA para hacerte con el sistema.", "games.g2cta": "Probar el prototipo",
    "games.tag3": "Secreto", "games.g3d": "Aún no podemos contarlo. Ahí está la gracia.",
    "promise.eyebrow": "La promesa Fair Play", "promise.title": "Sin pay to win. Solo ganar.",
    "promise.lead": "Todos los juegos de Fair Mischief cumplen la misma promesa. Sin letra pequeña.",
    "promise.p1": "Gratis", "promise.p1d": "Descárgalo y juega. El juego completo, para todos.",
    "promise.p2": "Sin pay to win", "promise.p2d": "Gana la habilidad. El dinero nunca compra ventaja. Nunca.",
    "promise.p3": "Anuncios solo opcionales", "promise.p3d": "Mira uno si quieres un bonus. Sin anuncios forzados ni banners mientras juegas.",
    "promise.p4": "Paga una vez, o nunca", "promise.p4d": "Un toque quita los anuncios para siempre. Sin suscripciones, sin cajas de botín, sin temporizadores de energía.",
    "about.eyebrow": "Nosotros", "about.title": "Hechos para ser justos. Diseñados para sorprender.",
    "about.p1": "Fair Mischief es un estudio independiente que crea juegos móviles rápidos, sencillos y sorprendentes. Todos son gratis, con una única compra opcional para quitar anuncios y cosméticos que nunca dan ventaja.",
    "about.p2": "Juega limpio: contigo, con tu tiempo y tu dinero. Rompe las reglas: en el diseño, con mecánicas frescas y juegos pequeños que hacen una cosa ingeniosa.",
    "about.v1": "Rápidos", "about.v1d": "Una partida empieza en segundos.",
    "about.v2": "Sencillos", "about.v2d": "Las reglas caben en una pantalla. Diversión desde el primer minuto.",
    "about.v3": "Sorprendentes", "about.v3d": "Un giro ingenioso por juego. Otra partida, sin trampas.",
    "contact.eyebrow": "Contacto", "contact.title": "¿Quieres jugar, colaborar o saludar?",
    "contact.lead": "Jugadores, prensa, plataformas y otros traviesos: lo leemos todo.",
    "footer.privacy": "Privacidad"
  };
  var nodes = document.querySelectorAll("[data-i18n]");
  var en = {};
  nodes.forEach(function (n) { en[n.getAttribute("data-i18n")] = n.textContent; });

  function apply(lang) {
    var dict = lang === "es" ? es : en;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (dict[k]) n.textContent = dict[k];
    });
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    document.querySelectorAll("[data-show-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-show-lang") !== lang;
    });
    try { localStorage.setItem("fm-lang", lang); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem("fm-lang"); } catch (e) {}
  var param = new URLSearchParams(location.search).get("lang");
  var initial = param || saved || ((navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  apply(initial === "es" ? "es" : "en");

  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.getAttribute("data-lang")); });
  });
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
