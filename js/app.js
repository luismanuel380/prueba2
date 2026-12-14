/* ==========================================================================
   LÓGICA INTERACTIVA — WEB ROSARIO DE LA AURORA
   Funciona 100% sin servidor (compatible con doble clic en index.html)
   ========================================================================== */

(function () {
  "use strict";

  const datos = window.DATOS_AURORA;
  if (!datos) return;

  // 1. Detectar grupo de misterios según el día de la semana actual
  function obtenerGrupoMisteriosHoy() {
    const dia = new Date().getDay(); // 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb
    if (dia === 1 || dia === 6) return "gozosos";
    if (dia === 2 || dia === 5) return "dolorosos";
    if (dia === 4) return "luminosos";
    return "gloriosos"; // Miércoles y Domingo
  }

  function obtenerNombreDiaHoy() {
    const dias = [
      "Domingo",
      "Lunes",
      "Martes",
      "Miércoles",
      "Jueves",
      "Viernes",
      "Sábado"
    ];
    return dias[new Date().getDay()];
  }

  // 2. Rellenar datos institucionales generales
  function inicializarDatosInstitucionales() {
    const inst = datos.institucion;
    const grupoHoyKey = obtenerGrupoMisteriosHoy();
    const grupoHoy = datos.misteriosPorGrupo[grupoHoyKey];

    const setText = (id, valor) => {
      const el = document.getElementById(id);
      if (el && valor) el.textContent = valor;
    };

    setText("top-horario", inst.horarioHabitual);
    setText("top-ciudad", inst.ciudad);
    setText("brand-nombre", inst.nombre);
    setText("brand-subtitulo", inst.subtitulo);
    setText("hero-titulo", inst.nombre);
    setText("hero-lema", inst.lema);
    setText("cinta-horario", inst.horarioHabitual);
    setText("cinta-misterios-hoy", `${obtenerNombreDiaHoy()}: ${grupoHoy.nombre}`);
    setText("cinta-fundacion", inst.fundacion);

    setText("contacto-sede", inst.sede);
    setText("contacto-horario", inst.horarioHabitual);
    setText("contacto-secretaria", inst.horarioSecretaria);

    const elEmail = document.getElementById("contacto-email");
    if (elEmail) {
      elEmail.textContent = inst.email;
      elEmail.href = `mailto:${inst.email}`;
    }

    const elTel = document.getElementById("contacto-telefono");
    if (elTel) {
      elTel.textContent = inst.telefono;
      elTel.href = `tel:${inst.telefono.replace(/\s+/g, "")}`;
    }
  }

  // 3. Renderizar Convocatorias
  function renderizarConvocatorias() {
    const contenedor = document.getElementById("grid-convocatorias");
    if (!contenedor) return;

    contenedor.innerHTML = datos.convocatorias
      .map(
        (item) => `
        <article class="card-convocatoria">
          <span class="badge-fecha">${item.fecha}</span>
          <h3>${item.titulo}</h3>
          <p>${item.descripcion}</p>
          <div class="meta-convocatoria">
            <strong>Lugar: ${item.lugar}</strong>
            <span>${item.detalle}</span>
          </div>
        </article>
      `
      )
      .join("");
  }

  // 4. Renderizar Misterios del Santo Rosario y Contador de Cuentas
  let grupoSeleccionado = obtenerGrupoMisteriosHoy();
  let cuentasRezadas = 0;

  function renderizarMisterios(claveGrupo) {
    grupoSeleccionado = claveGrupo;
    const grupo = datos.misteriosPorGrupo[claveGrupo];
    const contenedor = document.getElementById("lista-misterios");
    const tituloGrupo = document.getElementById("titulo-grupo-misterios");
    if (!contenedor || !grupo) return;

    if (tituloGrupo) {
      tituloGrupo.textContent = `${grupo.nombre} (${grupo.dias})`;
    }

    document.querySelectorAll(".tab-misterio").forEach((btn) => {
      const activo = btn.dataset.grupo === claveGrupo;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-selected", activo ? "true" : "false");
    });

    contenedor.innerHTML = grupo.lista
      .map(
        (m) => `
        <article class="item-misterio">
          <header>
            <h4>${m.numero}: ${m.titulo}</h4>
            <span>${m.cita}</span>
          </header>
          <p>${m.reflexion}</p>
        </article>
      `
      )
      .join("");
  }

  function inicializarContadorRosario() {
    const visual = document.getElementById("cuentas-visuales");
    const textoContador = document.getElementById("texto-contador");
    const btnSumar = document.getElementById("btn-sumar-cuenta");
    const btnReiniciar = document.getElementById("btn-reiniciar-cuenta");

    if (!visual) return;

    function actualizarVistaCuentas() {
      visual.innerHTML = "";
      for (let i = 1; i <= 10; i++) {
        const bolita = document.createElement("span");
        bolita.className = "cuenta" + (i <= cuentasRezadas ? " rezada" : "");
        bolita.title = `Avemaría ${i} de 10`;
        visual.appendChild(bolita);
      }
      if (textoContador) {
        if (cuentasRezadas === 0) {
          textoContador.textContent = "Padrenuestro inicial · Pulsa «+1 Avemaría» para avanzar";
        } else if (cuentasRezadas < 10) {
          textoContador.textContent = `Avemaría ${cuentasRezadas} de 10 de la decena`;
        } else {
          textoContador.textContent = "¡Decena completada! Reza el Gloria y la Jaculatoria de la Aurora.";
        }
      }
    }

    if (btnSumar) {
      btnSumar.addEventListener("click", () => {
        cuentasRezadas = cuentasRezadas >= 10 ? 1 : cuentasRezadas + 1;
        actualizarVistaCuentas();
      });
    }

    if (btnReiniciar) {
      btnReiniciar.addEventListener("click", () => {
        cuentasRezadas = 0;
        actualizarVistaCuentas();
      });
    }

    actualizarVistaCuentas();
  }

  function renderizarOracionesBasicas() {
    const contenedor = document.getElementById("contenedor-oraciones-basicas");
    if (!contenedor) return;

    contenedor.innerHTML = datos.oracionesBasicas
      .map(
        (oracion, idx) => `
        <details class="oracion-acordeon" ${idx === 0 ? "open" : ""}>
          <summary>
            <span>${oracion.titulo}</span>
            <span>▾</span>
          </summary>
          <p class="oracion-texto">${oracion.texto}</p>
        </details>
      `
      )
      .join("");
  }

  // 5. Renderizar Cancionero y Coplas de la Aurora con filtro y búsqueda
  let categoriaCantoActiva = "todos";
  let textoBusquedaCanto = "";

  function renderizarCantos() {
    const contenedor = document.getElementById("grid-cantos");
    if (!contenedor) return;

    const filtrados = datos.cantosYCoplas.filter((canto) => {
      const coincideCat =
        categoriaCantoActiva === "todos" || canto.categoria === categoriaCantoActiva;
      const q = textoBusquedaCanto.trim().toLowerCase();
      const coincideTexto =
        !q ||
        canto.titulo.toLowerCase().includes(q) ||
        canto.origen.toLowerCase().includes(q) ||
        canto.estribillo.toLowerCase().includes(q) ||
        canto.letra.toLowerCase().includes(q);
      return coincideCat && coincideTexto;
    });

    if (filtrados.length === 0) {
      contenedor.innerHTML =
        '<p class="card-canto">No se encontraron coplas o cantos con ese criterio de búsqueda.</p>';
      return;
    }

    contenedor.innerHTML = filtrados
      .map(
        (c) => `
        <article class="card-canto">
          <div class="card-canto-top">
            <span class="tag-origen">${c.origen}</span>
          </div>
          <h3>${c.titulo}</h3>
          <div class="estribillo-box">${c.estribillo.replace(/\n/g, "<br>")}</div>
          <div class="letra-canto">${c.letra}</div>
        </article>
      `
      )
      .join("");
  }

  function inicializarFiltrosCantos() {
    document.querySelectorAll(".btn-filtro").forEach((btn) => {
      btn.addEventListener("click", () => {
        categoriaCantoActiva = btn.dataset.categoria;
        document.querySelectorAll(".btn-filtro").forEach((b) => {
          b.classList.toggle("activo", b === btn);
        });
        renderizarCantos();
      });
    });

    const inputBuscador = document.getElementById("buscador-cantos");
    if (inputBuscador) {
      inputBuscador.addEventListener("input", (e) => {
        textoBusquedaCanto = e.target.value;
        renderizarCantos();
      });
    }
  }

  // 6. Renderizar Itinerarios, Historia, Galería y Junta de Gobierno
  function renderizarItinerarios() {
    const contenedor = document.getElementById("grid-itinerarios");
    if (!contenedor) return;

    contenedor.innerHTML = datos.itinerarios
      .map(
        (it) => `
        <article class="card-itinerario">
          <h3>${it.titulo}</h3>
          <p style="color:#e7c36b;font-weight:600;font-size:0.9rem;">${it.horario}</p>
          <ul class="pasos-ruta">
            ${it.pasos.map((p) => `<li>${p}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }

  function renderizarHistoria() {
    const contenedor = document.getElementById("timeline-historia");
    if (!contenedor) return;

    contenedor.innerHTML = datos.hitosHistoria
      .map(
        (h) => `
        <article class="hito-historia">
          <div class="hito-anio">${h.anio}</div>
          <h3>${h.titulo}</h3>
          <p>${h.descripcion}</p>
        </article>
      `
      )
      .join("");
  }

  function renderizarGaleria() {
    const contenedor = document.getElementById("grid-galeria");
    if (!contenedor) return;

    contenedor.innerHTML = datos.galeria
      .map((g) => {
        const mediaHtml =
          g.tipo === "escudo"
            ? `<div class="item-galeria-ilustracion"><img src="${g.src}" alt="${g.alt}" loading="lazy"></div>`
            : `<img src="${g.src}" alt="${g.alt}" loading="lazy">`;
        return `
          <figure class="item-galeria">
            ${mediaHtml}
            <figcaption>
              <h4>${g.titulo}</h4>
              <p>${g.descripcion}</p>
            </figcaption>
          </figure>
        `;
      })
      .join("");
  }

  function renderizarJunta() {
    const tbody = document.getElementById("tabla-junta-body");
    if (!tbody) return;

    tbody.innerHTML = datos.juntaGobierno
      .map(
        (j) => `
        <tr>
          <th>${j.cargo}</th>
          <td>${j.nombre}</td>
        </tr>
      `
      )
      .join("");
  }

  // 7. Controles de Accesibilidad (Modo Alba), Menú Móvil y Formulario
  function inicializarControlesUI() {
    const btnModoAlba = document.getElementById("btn-modo-alba");
    if (btnModoAlba) {
      btnModoAlba.addEventListener("click", () => {
        const activo = document.body.classList.toggle("modo-alba");
        btnModoAlba.setAttribute("aria-pressed", activo ? "true" : "false");
        btnModoAlba.textContent = activo ? "☀️ Letra Normal" : "🌅 Modo Alba (Letra Grande)";
      });
    }

    const navToggle = document.getElementById("nav-toggle");
    const navPrincipal = document.getElementById("nav-principal");
    if (navToggle && navPrincipal) {
      navToggle.addEventListener("click", () => {
        const abierto = navPrincipal.classList.toggle("abierto");
        navToggle.setAttribute("aria-expanded", abierto ? "true" : "false");
      });

      navPrincipal.querySelectorAll("a").forEach((enlace) => {
        enlace.addEventListener("click", () => {
          navPrincipal.classList.remove("abierto");
          navToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".tab-misterio").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderizarMisterios(btn.dataset.grupo);
      });
    });

    const form = document.getElementById("form-contacto");
    const estado = document.getElementById("estado-envio");
    if (form && estado) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre = document.getElementById("campo-nombre").value.trim();
        const asunto = document.getElementById("campo-asunto").value;
        const mensaje = document.getElementById("campo-mensaje").value.trim();
        const destino = datos.institucion.email;

        const subject = encodeURIComponent(`[Web Rosario Aurora] ${asunto} - ${nombre}`);
        const body = encodeURIComponent(`Nombre: ${nombre}\nMotivo: ${asunto}\n\nMensaje:\n${mensaje}`);
        estado.textContent = `Abriendo tu cliente de correo para enviar la consulta a ${destino}...`;
        window.location.href = `mailto:${destino}?subject=${subject}&body=${body}`;
      });
    }
  }

  // Arranque
  document.addEventListener("DOMContentLoaded", () => {
    inicializarDatosInstitucionales();
    renderizarConvocatorias();
    renderizarMisterios(grupoSeleccionado);
    inicializarContadorRosario();
    renderizarOracionesBasicas();
    renderizarCantos();
    inicializarFiltrosCantos();
    renderizarItinerarios();
    renderizarHistoria();
    renderizarGaleria();
    renderizarJunta();
    inicializarControlesUI();
  });
})();
