/* =========================================================
   emy's studio — main.js
   Ogni interazione segue lo schema visto a lezione:
   selezionare → listener → evento → funzione → azione
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. MENU HAMBURGER (tablet e smartphone) ---------- */
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu-principale");

  function apriMenu() {
    menu.classList.add("aperto");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Chiudi il menu");
    document.body.classList.add("menu-bloccato");
  }
  function chiudiMenu() {
    menu.classList.remove("aperto");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Apri il menu");
    document.body.classList.remove("menu-bloccato");
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      if (menu.classList.contains("aperto")) { chiudiMenu(); } else { apriMenu(); }
    });
    // cliccando una voce il menu si chiude e la pagina scorre all'ancora
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", chiudiMenu);
    });
    // il tasto Esc chiude il menu (controllo e libertà dell'utente)
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("aperto")) { chiudiMenu(); toggle.focus(); }
    });
  }

  /* ---------- 2. TESTATA: bordo quando si scorre ---------- */
  const testata = document.querySelector(".testata");
  function controllaScroll() {
    if (window.scrollY > 10) { testata.classList.add("con-bordo"); } else { testata.classList.remove("con-bordo"); }
  }
  window.addEventListener("scroll", controllaScroll);
  controllaScroll();

  /* ---------- 3. MENU AD ANCORE: "dove sono?" ----------
     La voce della sezione visibile si accende. */
  const vociAncora = document.querySelectorAll('.menu a[href^="#"]');
  if (vociAncora.length && "IntersectionObserver" in window) {
    const osservatoreSezioni = new IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (voce.isIntersecting) {
          vociAncora.forEach(function (a) {
            const attiva = a.getAttribute("href") === "#" + voce.target.id;
            a.classList.toggle("attivo", attiva);
            if (attiva) { a.setAttribute("aria-current", "location"); } else { a.removeAttribute("aria-current"); }
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    vociAncora.forEach(function (a) {
      const sezione = document.querySelector(a.getAttribute("href"));
      if (sezione) { osservatoreSezioni.observe(sezione); }
    });
  }

  /* ---------- 4. FILTRI DEI PROGETTI ---------- */
  const filtri = document.querySelectorAll(".filtro");
  const cards = document.querySelectorAll(".card-progetto");
  const avvisoFiltri = document.querySelector("#avviso-filtri");
  filtri.forEach(function (filtro) {
    filtro.addEventListener("click", function () {
      const scelta = filtro.dataset.filtro;
      filtri.forEach(function (f) { f.setAttribute("aria-pressed", f === filtro ? "true" : "false"); });
      let visibili = 0;
      cards.forEach(function (card) {
        const mostra = scelta === "tutti" || card.dataset.categoria.split(" ").includes(scelta);
        card.classList.toggle("nascosta", !mostra);
        if (mostra) { visibili++; }
      });
      // feedback anche per chi usa un lettore di schermo
      if (avvisoFiltri) { avvisoFiltri.textContent = visibili + (visibili === 1 ? " progetto visibile" : " progetti visibili"); }
    });
  });

  /* ---------- 5. FASCIA CHE SI APRE E SI CHIUDE (slideDown / slideUp) ---------- */
  const slideToggle = document.querySelector("#slide-toggle");
  const miaRow = document.querySelector("#miaRow");
  function slideDown(element) { element.style.height = element.scrollHeight + "px"; }
  function slideUp(element) { element.style.height = "0px"; }
  if (slideToggle && miaRow) {
    slideToggle.addEventListener("click", function () {
      const aperta = slideToggle.getAttribute("aria-expanded") === "true";
      if (aperta) {
        slideUp(miaRow);
        slideToggle.setAttribute("aria-expanded", "false");
        slideToggle.querySelector(".etichetta").textContent = "Mostra altre bozze";
      } else {
        slideDown(miaRow);
        slideToggle.setAttribute("aria-expanded", "true");
        slideToggle.querySelector(".etichetta").textContent = "Nascondi le bozze";
      }
    });
    // se la finestra cambia misura la fascia aperta si adatta
    window.addEventListener("resize", function () {
      if (slideToggle.getAttribute("aria-expanded") === "true") { miaRow.style.height = "auto"; }
    });
  }

  /* ---------- 6. LIGHTBOX ---------- */
  const lightbox = document.querySelector(".lightbox");
  let ultimoPulsante = null;
  function apriLightbox(src, testo) {
    const img = lightbox.querySelector("img");
    img.src = src;
    img.alt = testo;
    lightbox.querySelector("p").textContent = testo;
    lightbox.classList.add("active");
    document.body.classList.add("menu-bloccato");
    lightbox.querySelector(".lightbox-chiudi").focus();
  }
  function chiudiLightbox() {
    lightbox.classList.remove("active");
    document.body.classList.remove("menu-bloccato");
    if (ultimoPulsante) { ultimoPulsante.focus(); }   // il focus torna dove era
  }
  if (lightbox) {
    document.querySelectorAll("[data-lightbox]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        ultimoPulsante = btn;
        apriLightbox(btn.dataset.lightbox, btn.dataset.didascalia || "");
      });
    });
    lightbox.querySelector(".lightbox-chiudi").addEventListener("click", chiudiLightbox);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) { chiudiLightbox(); } });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("active")) { chiudiLightbox(); }
    });
  }

  /* ---------- 7. SFOGLIATORE (libretto e manuale) ---------- */
  document.querySelectorAll(".sfoglia").forEach(function (sfoglia) {
    const pagine = JSON.parse(sfoglia.dataset.pagine);       // es. [["a.jpg"], ["b.jpg","c.jpg"]]
    const etichette = JSON.parse(sfoglia.dataset.etichette);
    const miniature = JSON.parse(sfoglia.dataset.miniature);
    const titolo = sfoglia.dataset.titolo;
    const palco = sfoglia.querySelector(".sfoglia-pagine");
    const stato = sfoglia.querySelector(".sfoglia-stato");
    const indietro = sfoglia.querySelector(".indietro");
    const avanti = sfoglia.querySelector(".avanti");
    const contenitoreMini = sfoglia.querySelector(".miniature");
    let attuale = 0;

    // creo le miniature
    pagine.forEach(function (gruppo, i) {
      const b = document.createElement("button");
      b.className = "miniatura";
      b.type = "button";
      b.setAttribute("aria-label", "Vai a: " + etichette[i]);
      miniature[i].forEach(function (src) {
        const im = document.createElement("img");
        im.src = src; im.alt = ""; im.loading = "lazy";
        b.appendChild(im);
      });
      b.addEventListener("click", function () { mostra(i); });
      contenitoreMini.appendChild(b);
    });

    function mostra(i) {
      attuale = Math.max(0, Math.min(pagine.length - 1, i));
      const gruppo = pagine[attuale];
      palco.innerHTML = "";
      const box = document.createElement("div");
      if (gruppo.length > 1) { box.className = "doppia"; }
      gruppo.forEach(function (src, k) {
        const im = document.createElement("img");
        im.src = src;
        im.alt = titolo + ", " + etichette[attuale] + (gruppo.length > 1 ? " (pagina " + (k + 1) + " di 2)" : "");
        box.appendChild(im);
      });
      palco.appendChild(box);
      stato.textContent = etichette[attuale] + " · " + (attuale + 1) + " di " + pagine.length;
      indietro.disabled = attuale === 0;
      avanti.disabled = attuale === pagine.length - 1;
      contenitoreMini.querySelectorAll(".miniatura").forEach(function (m, k) {
        m.setAttribute("aria-current", k === attuale ? "true" : "false");
      });
    }

    indietro.addEventListener("click", function () { mostra(attuale - 1); });
    avanti.addEventListener("click", function () { mostra(attuale + 1); });

    // frecce della tastiera
    sfoglia.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { mostra(attuale - 1); }
      if (e.key === "ArrowRight") { mostra(attuale + 1); }
    });

    // swipe sullo smartphone (eventi touch)
    let inizioX = 0;
    palco.addEventListener("touchstart", function (e) { inizioX = e.changedTouches[0].clientX; }, { passive: true });
    palco.addEventListener("touchend", function (e) {
      const diff = e.changedTouches[0].clientX - inizioX;
      if (diff < -40) { mostra(attuale + 1); }
      if (diff > 40) { mostra(attuale - 1); }
    });

    mostra(0);
  });

  /* ---------- 8. ELEMENTI CHE COMPAIONO SCORRENDO ----------
     JavaScript aggiunge una classe, il CSS fa transform + transition. */
  const daRivelare = document.querySelectorAll(".rivela");
  if ("IntersectionObserver" in window) {
    const osservatore = new IntersectionObserver(function (voci) {
      voci.forEach(function (voce) {
        if (voce.isIntersecting) {
          voce.target.classList.add("visibile");
          osservatore.unobserve(voce.target);
        }
      });
    }, { threshold: 0.15 });
    daRivelare.forEach(function (el) { osservatore.observe(el); });
  } else {
    daRivelare.forEach(function (el) { el.classList.add("visibile"); });
  }

  /* ---------- 9. MODULO CONTATTI ----------
     Controllo i campi prima dell'invio e spiego l'errore vicino al campo
     (prevenzione e recupero dagli errori, euristiche di Nielsen 5 e 9). */
  const modulo = document.querySelector("#modulo-contatti");
  if (modulo) {
    const conferma = document.querySelector(".modulo-ok");

    function segnala(campo, errore) {
      const box = campo.closest(".campo");
      box.classList.toggle("errore", errore);
      campo.setAttribute("aria-invalid", errore ? "true" : "false");
    }

    // l'errore sparisce appena l'utente corregge
    modulo.querySelectorAll("input, textarea").forEach(function (campo) {
      campo.addEventListener("input", function () {
        if (campo.closest(".campo.errore") && campo.checkValidity()) { segnala(campo, false); }
      });
    });

    modulo.addEventListener("submit", function (e) {
      e.preventDefault();
      const nome = modulo.querySelector("#nome");
      const email = modulo.querySelector("#email");
      const messaggio = modulo.querySelector("#messaggio");
      const privacy = modulo.querySelector("#privacy");
      const controlli = [
        [nome, nome.value.trim().length > 1],
        [email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())],
        [messaggio, messaggio.value.trim().length > 9],
        [privacy, privacy.checked]
      ];
      let primoErrore = null;
      controlli.forEach(function (c) {
        segnala(c[0], !c[1]);
        if (!c[1] && !primoErrore) { primoErrore = c[0]; }
      });
      if (primoErrore) { primoErrore.focus(); return; }

      // il sito non ha un server: preparo una mail già scritta
      const tipo = modulo.querySelector('input[name="tipo"]:checked');
      const oggetto = "Contatto dal sito" + (tipo ? " · " + tipo.value : "");
      const corpo = messaggio.value.trim() + "\n\n" + nome.value.trim() + "\n" + email.value.trim();
      const link = "mailto:emysstudio@gmail.com?subject=" + encodeURIComponent(oggetto) + "&body=" + encodeURIComponent(corpo);

      modulo.hidden = true;
      conferma.classList.add("visibile");
      conferma.querySelector("a.btn").href = link;
      conferma.querySelector("h3").focus();
      window.location.href = link;
    });
  }

  /* ---------- 10. ANNO NEL FOOTER ---------- */
  const anno = document.querySelector("#anno");
  if (anno) { anno.textContent = new Date().getFullYear(); }
});
