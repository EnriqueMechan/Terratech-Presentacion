/* =========================================================
   TERRATECH — Presentación académica HTML
   Navegación, notas del expositor, índice y ampliación.
   Sin dependencias externas. Sin almacenamiento local.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Metadatos de las 11 diapositivas ---------- */
  var SLIDES = [
    { n: "01", title: "Portada", dur: "20 s" },
    { n: "02", title: "Contexto y problemática", dur: "45 s" },
    { n: "03", title: "Objetivo y alcance", dur: "35 s" },
    { n: "04", title: "Flujo del sistema", dur: "45 s" },
    { n: "05", title: "Roles y control de avance", dur: "50 s" },
    { n: "06", title: "Arquitectura y tecnologías", dur: "50 s" },
    { n: "07", title: "Seguridad y correo", dur: "55 s" },
    { n: "08", title: "Docker y portabilidad USB", dur: "65 s" },
    { n: "09", title: "Pruebas y resultados", dur: "45 s" },
    { n: "10", title: "Demostración en vivo", dur: "3–4 min" },
    { n: "11", title: "Conclusión y próximos pasos", dur: "30 s" }
  ];

  /* ---------- Notas del expositor: guion literal + transición ----------
     Contenido tomado íntegramente de ARENA_Instrucciones_TERRATECH.md.
     No se añaden notas privadas ni secretos.                              */
  var NOTES = {
    1: {
      guion:
        "«Presento una propuesta de implementación respaldada por un sistema web funcional. Me enfoqué en la coordinación del trabajo, desde la asignación hasta la revisión y el seguimiento. También preparé una distribución portable para demostrarlo en un equipo compatible»",
      trans: "«Partamos del contexto actual en TERRATECH que motivó la propuesta.»"
    },
    2: {
      guion:
        "«TERRATECH se dedica principalmente al desarrollo web y alojamiento. El jefe coordina con clientes, diseña, cotiza, acuerda plazos y asigna un responsable principal. Los practicantes pueden apoyar con tareas. Como oportunidad de mejora, propuse centralizar responsables, estados, entregables y plazos para que el seguimiento no dependa únicamente de conversaciones dispersas. No he medido una reducción de tiempos en la empresa»",
      trans: "«Sobre esa necesidad definí el objetivo y el alcance de la propuesta.»"
    },
    3: {
      guion:
        "«La propuesta organiza la información, permite asignar trabajo de acuerdo con roles y facilita el seguimiento mediante estados, fechas e historial. El sistema es funcional y está probado localmente; no afirmo que ya se haya implantado en la empresa»",
      trans: "«Veamos ahora el flujo completo de información dentro del sistema.»"
    },
    4: {
      guion:
        "«El módulo comercial complementa el núcleo operativo porque el trabajo nace de solicitudes de clientes. Una cotización de desarrollo aceptada puede convertirse en proyecto. El responsable y los trabajadores ejecutan sus tareas, entregan evidencias y un revisor autorizado decide. Hosting y dominios tienen seguimiento propio. El sistema facilita la coordinación, no reemplaza las decisiones humanas»",
      trans: "«Ese flujo se ejecuta mediante roles con control de avance por etapas.»"
    },
    5: {
      guion:
        "«El propietario administra el sistema y el cierre de proyectos. El supervisor coordina proyectos expresamente autorizados; el colaborador trabaja en sus asignaciones. La aplicación evita autoaprobaciones. Los porcentajes 0, 40, 80 y 100 representan hitos del flujo, no horas ni esfuerzo medido. La proporción de tareas aprobadas es un indicador aparte»",
      trans: "«Continuemos con la arquitectura y las tecnologías que lo sostienen.»"
    },
    6: {
      guion:
        "«Utilicé un monolito modular en Python y Flask. Jinja2 genera las páginas; Tailwind y JavaScript resuelven la interfaz. PostgreSQL conserva las relaciones y transacciones; SQLAlchemy y Psycopg conectan con la base. Alembic administra las seis migraciones. ReportLab y OpenPyXL generan PDF y Excel»",
      trans: "«Toda esta arquitectura incorpora seguridad y envío de correo.»"
    },
    7: {
      guion:
        "«Las contraseñas se protegen con Argon2id y el segundo factor es obligatorio. PyOTP genera el secreto y valida los códigos temporales de Google Authenticator; no necesitamos una API de Google para ese código. Gmail SMTP utiliza una contraseña de aplicación y STARTTLS. El propietario confirma su buzón y autoriza el envío. Recibí el correo de verificación desde Docker; la recepción del ensayo comercial real no consta en la evidencia disponible. Los datos ficticios quedan en avisos internos»",
      trans: "«Pasemos al empaquetado con Docker y la portabilidad por USB.»"
    },
    8: {
      guion:
        "«Docker me permitió empaquetar la aplicación y PostgreSQL en dos imágenes. Compose ejecuta tres servicios: web, base y recordatorios. El worker comparte la imagen de la aplicación y ejecuta ciclos cada 15 minutos. Exporté las imágenes a un TAR, añadí scripts y verificación SHA-256. El instalador importa las imágenes, genera claves nuevas y aplica migraciones. La DEMO carga el escenario al activar los tres roles; el paquete limpio parte sin datos. Los volúmenes conservan la información. No se necesita instalar Python ni PostgreSQL manualmente, pero sí Docker compatible»",
      trans: "«Con el paquete listo, revisemos las pruebas ejecutadas.»"
    },
    9: {
      guion:
        "«La suite final de la tarea 009 registró 143 aprobadas, cuatro omitidas y cero fallidas. Las omitidas son variantes de SQLite de bloqueos comprobados en PostgreSQL. Realicé además 50 pruebas personales de aceptación en cuatro bloques. En 009-B se verificó la instalación simplificada desde otra ruta, persistencia y descarga de adjuntos. Gemini realizó una revisión de estructura, no una auditoría ejecutada»",
      trans: "«Ahora mostraré el sistema con datos ficticios»"
    },
    10: {
      guion:
        "«Guion de acciones: 1) abrir sesión preparada de propietario y proyectos, 2) INNOVA: responsables, tareas y avance; mostrar supervisor y colaborador en sesiones separadas, 3) Horizonte en revisión: historial, observaciones y ZIP autorizado; no cerrar el proyecto para preservar la demo, 4) mostrar cotizaciones, servicios, avisos y reportes PDF/Excel, 5) mostrar Docker Desktop y los paquetes USB. Usar capturas si la app no está disponible. No instalar Docker, escanear QR ni configurar Gmail en vivo»",
      trans:
        "«Transición de apertura: Ahora mostraré el sistema con datos ficticios. Al terminar la demostración: Cerremos con las conclusiones y los próximos pasos.»"
    },
    11: {
      guion:
        "«La propuesta centraliza el trabajo, integra su origen comercial y conserva un historial de asignación y revisión. Las pruebas y el empaquetado respaldan su viabilidad técnica. Como siguiente paso, debe evaluarse en la empresa y preparar un despliegue seguro. Gracias»",
      trans: "«Gracias por su atención; quedo atento a sus preguntas.»"
    }
  };

  /* ---------- Referencias del DOM ---------- */
  var deck = document.getElementById("deck");
  var slides = Array.prototype.slice.call(
    document.querySelectorAll(".slide")
  );
  var viewport = document.getElementById("viewport");
  var progressFill = document.getElementById("progressFill");
  var countNow = document.getElementById("countNow");
  var hudSection = document.getElementById("hudSection");

  var btnPrev = document.getElementById("btnPrev");
  var btnNext = document.getElementById("btnNext");
  var btnIndex = document.getElementById("btnIndex");
  var btnNotes = document.getElementById("btnNotes");
  var btnFull = document.getElementById("btnFull");

  var notesPanel = document.getElementById("notesPanel");
  var notesSlideLabel = document.getElementById("notesSlideLabel");
  var notesGuion = document.getElementById("notesGuion");
  var notesTrans = document.getElementById("notesTrans");
  var notesClose = document.getElementById("notesClose");

  var indexOverlay = document.getElementById("indexOverlay");
  var indexList = document.getElementById("indexList");
  var indexClose = document.getElementById("indexClose");

  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCap = document.getElementById("lbCap");
  var lbClose = document.getElementById("lbClose");

  var total = SLIDES.length;
  var current = 0;
  var notesOpen = false;
  var indexOpen = false;
  var lbOpen = false;
  var lastZoomFocus = null;

  /* ---------- Escalado 16:9 ---------- */
  function fit() {
    var s = Math.min(viewport.clientWidth / 1280, viewport.clientHeight / 720);
    document.documentElement.style.setProperty("--scale", String(s));
  }

  /* ---------- Índice ---------- */
  function buildIndex() {
    indexList.innerHTML = "";
    SLIDES.forEach(function (meta, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "index-item";
      btn.setAttribute("data-go", String(i));

      var n = document.createElement("span");
      n.className = "index-n";
      n.textContent = meta.n;

      var t = document.createElement("span");
      t.className = "index-t";
      t.textContent = meta.title;

      var d = document.createElement("span");
      d.className = "index-d";
      d.textContent = meta.dur;

      btn.appendChild(n);
      btn.appendChild(t);
      btn.appendChild(d);
      btn.addEventListener("click", function () {
        goTo(i);
        closeIndex();
      });
      li.appendChild(btn);
      indexList.appendChild(li);
    });
  }

  function markIndexCurrent() {
    var items = indexList.querySelectorAll(".index-item");
    Array.prototype.forEach.call(items, function (el, i) {
      el.classList.toggle("is-current", i === current);
    });
  }

  /* ---------- Notas ---------- */
  function updateNotes() {
    var meta = SLIDES[current];
    var note = NOTES[current + 1];
    notesSlideLabel.textContent = meta.n + " · " + meta.title;
    notesGuion.textContent = note.guion;
    notesTrans.textContent = note.trans;
  }

  function toggleNotes(force) {
    notesOpen = typeof force === "boolean" ? force : !notesOpen;
    notesPanel.hidden = !notesOpen;
    btnNotes.setAttribute("aria-pressed", notesOpen ? "true" : "false");
    if (notesOpen) updateNotes();
  }

  /* ---------- Índice abierto/cerrado ---------- */
  function openIndex() {
    indexOpen = true;
    indexOverlay.hidden = false;
    markIndexCurrent();
    indexClose.focus();
  }

  function closeIndex() {
    indexOpen = false;
    indexOverlay.hidden = true;
    btnIndex.focus();
  }

  function toggleIndex() {
    if (indexOpen) closeIndex();
    else openIndex();
  }

  /* ---------- Ampliación de capturas ---------- */
  function openLightbox(src, alt, caption) {
    lbOpen = true;
    lbImg.src = src;
    lbImg.alt = alt || "";
    lbCap.textContent = caption || "";
    lightbox.hidden = false;
    lbClose.focus();
  }

  function closeLightbox() {
    lbOpen = false;
    lightbox.hidden = true;
    lbImg.src = "";
    if (lastZoomFocus && document.contains(lastZoomFocus)) {
      lastZoomFocus.focus();
    }
  }

  function bindZoom(el) {
    el.addEventListener("click", function () {
      var img = el.tagName === "IMG" ? el : el.querySelector("img");
      if (!img) return;
      lastZoomFocus = el;
      openLightbox(
        img.getAttribute("src"),
        img.getAttribute("alt"),
        el.getAttribute("data-caption") || ""
      );
    });
    if (el.getAttribute("role") === "button") {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          el.click();
        }
      });
    }
  }

  /* ---------- Pestañas de capturas (diapositiva 05) ---------- */
  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
    var shot = document.getElementById("roleShot");
    var cap = document.getElementById("roleShotCap");
    if (!tabs.length || !shot) return;
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        shot.setAttribute("src", tab.getAttribute("data-src"));
        shot.setAttribute("alt", tab.getAttribute("data-alt") || "");
        if (cap) cap.textContent = tab.getAttribute("data-cap") || "";
      });
    });
  }

  /* ---------- Navegación ---------- */
  function goTo(i) {
    if (i < 0) i = 0;
    if (i > total - 1) i = total - 1;
    current = i;

    slides.forEach(function (s, idx) {
      var active = idx === current;
      s.classList.toggle("is-active", active);
      s.setAttribute("aria-hidden", active ? "false" : "true");
    });

    var meta = SLIDES[current];
    countNow.textContent = meta.n;
    hudSection.textContent = meta.title;
    progressFill.style.width =
      (total > 1 ? (current / (total - 1)) * 100 : 100) + "%";

    if (notesOpen) updateNotes();
    if (indexOpen) markIndexCurrent();
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  /* ---------- Pantalla completa ---------- */
  function toggleFull() {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }

  function updateFullBtn() {
    btnFull.firstChild.textContent = document.fullscreenElement
      ? "Salir "
      : "Pantalla completa ";
  }

  /* ---------- Cerrar la capa superior ---------- */
  function closeTop() {
    if (lbOpen) {
      closeLightbox();
      return true;
    }
    if (indexOpen) {
      closeIndex();
      return true;
    }
    if (notesOpen) {
      toggleNotes(false);
      return true;
    }
    return false;
  }

  /* ---------- Teclado ---------- */
  function onKey(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key;

    if (k === "Escape") {
      if (closeTop()) e.preventDefault();
      return;
    }

    /* La ampliación es modal: solo Esc la cierra. */
    if (lbOpen) return;

    /* Conmutadores disponibles incluso con el índice abierto (I lo cierra). */
    if (k === "i" || k === "I") {
      e.preventDefault();
      toggleIndex();
      return;
    }
    if (k === "n" || k === "N") {
      e.preventDefault();
      toggleNotes();
      return;
    }
    if (k === "f" || k === "F") {
      e.preventDefault();
      toggleFull();
      return;
    }

    /* Con el índice abierto la navegación queda suspendida. */
    if (indexOpen) return;

    switch (k) {
      case "ArrowRight":
      case "ArrowDown":
      case "PageDown":
      case " ":
      case "Spacebar":
        e.preventDefault();
        next();
        break;
      case "ArrowLeft":
      case "ArrowUp":
      case "PageUp":
        e.preventDefault();
        prev();
        break;
      case "Home":
        e.preventDefault();
        goTo(0);
        break;
      case "End":
        e.preventDefault();
        goTo(total - 1);
        break;
      default:
        break;
    }
  }

  /* ---------- Deslizar (táctil) ---------- */
  function initTouch() {
    var x0 = null;
    var y0 = null;
    viewport.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches.length) return;
        x0 = e.touches[0].clientX;
        y0 = e.touches[0].clientY;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchend",
      function (e) {
        if (x0 === null || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - x0;
        var dy = e.changedTouches[0].clientY - y0;
        x0 = null;
        y0 = null;
        if (lbOpen || indexOpen) return;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          if (dx < 0) next();
          else prev();
        }
      },
      { passive: true }
    );
  }

  /* ---------- Arranque ---------- */
  function init() {
    buildIndex();
    initTabs();
    fit();

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-zoom]"),
      bindZoom
    );

    btnPrev.addEventListener("click", function () {
      prev();
      btnPrev.blur();
    });
    btnNext.addEventListener("click", function () {
      next();
      btnNext.blur();
    });
    btnIndex.addEventListener("click", function () {
      toggleIndex();
      btnIndex.blur();
    });
    btnNotes.addEventListener("click", function () {
      toggleNotes();
      btnNotes.blur();
    });
    btnFull.addEventListener("click", function () {
      toggleFull();
      btnFull.blur();
    });
    notesClose.addEventListener("click", function () {
      toggleNotes(false);
      btnNotes.focus();
    });
    indexClose.addEventListener("click", function () {
      closeIndex();
    });
    lbClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", function () {
      fit();
      updateFullBtn();
    });
    window.addEventListener("resize", fit);

    initTouch();
    goTo(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
