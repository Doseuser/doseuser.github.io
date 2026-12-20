(() => {
  "use strict";

  document.documentElement.classList.add("js");

  /* ---------- i18n ---------- */
  const dict = {
    es: {
      nav_about: "Sobre mí", nav_skills: "Habilidades", nav_projects: "Proyectos",
      nav_certs: "Certificaciones", nav_education: "Formación", nav_contact: "Contacto",
      hero_badge: "Disponible para roles SOC Nivel 1",
      hero_hi: "Hola, soy",
      hero_role: "Analista SOC Nivel 1 · Monitoreo, triaje y detección",
      hero_lead: "Separo la actividad benigna de los incidentes reales, priorizo por severidad y documento cada hallazgo en notas de caso claras, mapeadas a MITRE ATT&amp;CK.",
      cta_projects: "Ver casos de análisis", cta_contact: "Contactar",
      stat_cases: "casos documentados", stat_noise: "menos ruido en una regla", stat_tests: "detecciones validadas",
      about_label: "// 01 — sobre mí",
      about_title: "Detección con criterio, no solo con alertas",
      about_p1: "Soy candidato a Analista SOC Nivel 1 enfocado en monitoreo de alertas, análisis de logs y triaje. Construyo y pruebo detecciones en un laboratorio propio con Elastic Stack, Wazuh y Sysmon.",
      about_p2: "Mi objetivo es que cada alerta tenga una conclusión sustentada: si es falso positivo, lo demuestro y ajusto la regla con el alcance mínimo; si es un verdadero positivo, escalo a IR con la evidencia ordenada en una cronología.",
      about_p3: "Actualmente me estoy preparando para CompTIA CySA+ y curso el grado en Ciberseguridad en la Universidad Internacional de Valencia (VIU).",
      skills_label: "// 02 — habilidades",
      skills_title: "Herramientas del día a día de un SOC",
      sk1_title: "Monitoreo y triaje", sk1_a: "Revisión de alertas", sk1_b: "Clasificación de verdadero y falso positivo",
      sk1_c: "Priorización por severidad", sk1_d: "Escalamiento a Tier 2",
      sk2_title: "SIEM y detección",
      sk3_title: "Marcos y estándares",
      sk3_text: "Mapeo de hallazgos a técnicas y tácticas para comunicar el impacto de cada alerta.",
      sk4_title: "Sistemas, redes y scripting",
      sk5_title: "Documentación",
      sk5_text: "Notas de caso, cronologías de incidentes y procedimientos de escalamiento escritos para que cualquier analista pueda retomar el caso sin preguntar.",
      proj_label: "// 03 — casos y laboratorio",
      proj_title: "Casos de análisis del laboratorio de detección",
      proj_sub: "Laboratorio propio con Elastic Stack 8.14, Wazuh 4.9 y Sysmon v15.15.",
      c1_title: "Verdadero positivo: PowerShell codificado lanzado desde Outlook",
      c1_verdict: "Verdadero positivo",
      c1_text: "Triaje de PowerShell codificado iniciado por Outlook en un endpoint Windows 11. Pivoté por eventos de DNS, red, archivos y registro para confirmar una infección con loader.",
      c1_s1: "Pivote por DNS, red, archivos y registro",
      c1_s2: "Confirmación de loader",
      c1_s3: "Ampliación del alcance a dos hosts adicionales",
      c1_s4: "Aislamiento de endpoints y bloqueo del dominio",
      c1_s5: "Escalamiento a IR con evidencia",
      c2_title: "Falso positivo con ajuste: fuerza bruta de 1.187 eventos",
      c2_verdict: "Falso positivo",
      c2_text: "Clasifiqué la alerta como escaneo de vulnerabilidades autorizado revisando distribución de cuentas, códigos de estado, calendario de cambios e inventario de activos.",
      c2_metric: "Reducción de alertas de la regla en 14 días",
      c2_scope: "La exclusión se limitó a una cuenta, un host y una ventana horaria para no ocultar actividad real.",
      c3_title: "Detección: PowerShell codificado con descarga secundaria",
      c3_verdict: "Detección",
      c3_text: "Regla Sigma con traducción a Wazuh, validada con Atomic Red Team (13/13 detecciones en pruebas) y ajustada en tres iteraciones para eliminar falsos positivos generados por SCCM.",
      cert_label: "// 04 — certificaciones",
      cert_title: "Certificaciones",
      cert1: "INE Security", cert3: "En preparación",
      edu_label: "// 05 — formación",
      edu_title: "Formación",
      edu1_date: "En curso", edu1_title: "Grado en Ciberseguridad",
      edu2_title: "Técnico en Sistemas",
      edu3_date: "Bachillerato", edu3_title: "Diploma de bachiller",
      lang_title: "Idiomas", lang_es: "Español", lang_es_level: "Nativo", lang_en: "Inglés",
      contact_label: "// 06 — contacto",
      contact_title: "¿Hablamos?",
      contact_sub: "Estoy abierto a oportunidades como Analista SOC Nivel 1 y a conversar sobre detección, triaje y respuesta a incidentes.",
      copy_hint: "Copiar",
      footer_top: "↑ Volver arriba",
      toast_copied: "Correo copiado al portapapeles",
      toast_fail: "No se pudo copiar, escríbeme a ddarkochidori@gmail.com"
    },
    en: {
      nav_about: "About", nav_skills: "Skills", nav_projects: "Projects",
      nav_certs: "Certifications", nav_education: "Education", nav_contact: "Contact",
      hero_badge: "Open to Tier 1 SOC roles",
      hero_hi: "Hi, I'm",
      hero_role: "Tier 1 SOC Analyst · Monitoring, triage & detection",
      hero_lead: "I separate benign activity from real incidents, prioritize by severity and document every finding in clear case notes mapped to MITRE ATT&amp;CK.",
      cta_projects: "View case work", cta_contact: "Get in touch",
      stat_cases: "documented cases", stat_noise: "less noise on one rule", stat_tests: "validated detections",
      about_label: "// 01 — about",
      about_title: "Detection with judgement, not just alerts",
      about_p1: "I'm a Tier 1 SOC Analyst candidate focused on alert monitoring, log analysis and triage. I build and test detections in my own lab using Elastic Stack, Wazuh and Sysmon.",
      about_p2: "My goal is for every alert to end with a supported conclusion: if it's a false positive, I prove it and tune the rule with the smallest possible scope; if it's a true positive, I escalate to IR with the evidence laid out as a timeline.",
      about_p3: "I'm currently preparing for CompTIA CySA+ and pursuing a bachelor's degree in Cybersecurity at Universidad Internacional de Valencia (VIU).",
      skills_label: "// 02 — skills",
      skills_title: "The everyday toolkit of a SOC",
      sk1_title: "Monitoring & triage", sk1_a: "Alert review", sk1_b: "True vs. false positive classification",
      sk1_c: "Severity prioritization", sk1_d: "Escalation to Tier 2",
      sk2_title: "SIEM & detection",
      sk3_title: "Frameworks & standards",
      sk3_text: "Mapping findings to techniques and tactics to communicate the impact of every alert.",
      sk4_title: "Systems, networking & scripting",
      sk5_title: "Documentation",
      sk5_text: "Case notes, incident timelines and escalation procedures written so any analyst can pick up the case without asking questions.",
      proj_label: "// 03 — cases & lab",
      proj_title: "Case analyses from my detection lab",
      proj_sub: "Home lab running Elastic Stack 8.14, Wazuh 4.9 and Sysmon v15.15.",
      c1_title: "True positive: encoded PowerShell launched from Outlook",
      c1_verdict: "True positive",
      c1_text: "Triage of encoded PowerShell started by Outlook on a Windows 11 endpoint. I pivoted through DNS, network, file and registry events to confirm a loader infection.",
      c1_s1: "Pivot through DNS, network, file and registry events",
      c1_s2: "Loader infection confirmed",
      c1_s3: "Scope expanded to two additional hosts",
      c1_s4: "Endpoints isolated and domain blocked",
      c1_s5: "Escalated to IR with evidence",
      c2_title: "False positive with tuning: 1,187-event brute-force alert",
      c2_verdict: "False positive",
      c2_text: "I classified the alert as an authorized vulnerability scan by reviewing account distribution, status codes, the change calendar and the asset inventory.",
      c2_metric: "Rule alert reduction over 14 days",
      c2_scope: "The exclusion was limited to one account, one host and one time window so real activity stays visible.",
      c3_title: "Detection: encoded PowerShell with secondary download",
      c3_verdict: "Detection",
      c3_text: "Sigma rule with Wazuh translation, validated with Atomic Red Team (13/13 detections in tests) and tuned over three iterations to remove false positives from SCCM.",
      cert_label: "// 04 — certifications",
      cert_title: "Certifications",
      cert1: "INE Security", cert3: "In preparation",
      edu_label: "// 05 — education",
      edu_title: "Education",
      edu1_date: "In progress", edu1_title: "Bachelor's in Cybersecurity",
      edu2_title: "Technical Diploma in Systems",
      edu3_date: "High school", edu3_title: "High School Diploma",
      lang_title: "Languages", lang_es: "Spanish", lang_es_level: "Native", lang_en: "English",
      contact_label: "// 06 — contact",
      contact_title: "Let's talk",
      contact_sub: "I'm open to Tier 1 SOC Analyst opportunities and to conversations about detection, triage and incident response.",
      copy_hint: "Copy",
      footer_top: "↑ Back to top",
      toast_copied: "Email copied to clipboard",
      toast_fail: "Couldn't copy, email me at ddarkochidori@gmail.com"
    }
  };

  let lang = "es";
  try { lang = localStorage.getItem("scs-lang") || "es"; } catch (_) {}

  const applyLang = (l) => {
    lang = dict[l] ? l : "es";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[lang][key] !== undefined) el.innerHTML = dict[lang][key];
    });
    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = lang === "es" ? "EN" : "ES";
    document.title = lang === "es"
      ? "Samuel Corredor Sicua | Analista SOC Nivel 1"
      : "Samuel Corredor Sicua | Tier 1 SOC Analyst";
    try { localStorage.setItem("scs-lang", lang); } catch (_) {}
  };

  const langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => applyLang(lang === "es" ? "en" : "es"));
  }

  /* ---------- Nav: scroll state, mobile menu, active link ---------- */
  const nav = document.getElementById("nav");
  const navLinks = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    })
  );

  const sectionIds = ["sobre-mi", "habilidades", "proyectos", "certificaciones", "formacion", "contacto"];
  const linkFor = (id) => navLinks.querySelector(`a[href="#${id}"]`);
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
          const link = linkFor(e.target.id);
          if (link) link.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sectionIds.forEach((id) => {
    const s = document.getElementById(id);
    if (s) navObserver.observe(s);
  });

  /* ---------- Reveal on scroll + metric bars ---------- */
  const revealEls = document.querySelectorAll(".reveal, .metric");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- Terminal typing simulation ---------- */
  const terminal = document.getElementById("terminalBody");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const script = [
    { t: "$ soc-console --queue tier1 --sort severity", c: "dim" },
    { t: "[12:04:11] ALERT  encoded PowerShell · parent=OUTLOOK.EXE", c: "warn" },
    { t: "  → enrich: DNS · network · file · registry", c: "" },
    { t: "  → verdict: TRUE POSITIVE (loader)", c: "bad" },
    { t: "  → action: endpoints isolated · domain blocked", c: "ok" },
    { t: "  → escalated to IR with evidence ✔", c: "ok" },
    { t: "", c: "" },
    { t: "[12:19:40] ALERT  brute force · 1,187 events", c: "warn" },
    { t: "  → check: account spread · status codes", c: "" },
    { t: "  → check: change calendar · asset inventory", c: "" },
    { t: "  → verdict: FALSE POSITIVE (authorized scan)", c: "ok" },
    { t: "  → rule scoped to 1 account / host / window", c: "ok" },
    { t: "  → rule alerts: −94% over 14 days ✔", c: "ok" }
  ];

  const renderLine = (text, cls) => {
    const div = document.createElement("span");
    div.className = "line" + (cls ? " " + cls : "");
    div.textContent = text;
    return div;
  };

  const typeLine = (text, cls, target) =>
    new Promise((resolve) => {
      const span = renderLine("", cls);
      terminal.appendChild(span);
      const caret = document.createElement("span");
      caret.className = "caret";
      let i = 0;
      const step = () => {
        span.textContent = text.slice(0, i);
        span.appendChild(caret);
        if (i < text.length) {
          i++;
          setTimeout(step, 14 + Math.random() * 18);
        } else {
          caret.remove();
          resolve();
        }
      };
      step();
    });

  const runTerminal = async () => {
    terminal.innerHTML = "";
    for (const row of script) {
      if (!row.t) {
        terminal.appendChild(renderLine("", ""));
        continue;
      }
      await typeLine(row.t, row.c);
      await new Promise((r) => setTimeout(r, 220));
    }
    await new Promise((r) => setTimeout(r, 3500));
    runTerminal();
  };

  if (terminal) {
    if (reduceMotion) {
      script.forEach((row) => terminal.appendChild(renderLine(row.t, row.c)));
    } else {
      const io2 = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          io2.disconnect();
          runTerminal();
        }
      }, { threshold: 0.2 });
      io2.observe(terminal);
    }
  }

  /* ---------- Copy email ---------- */
  const toast = document.getElementById("toast");
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = "ddarkochidori@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(dict[lang].toast_copied);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand && document.execCommand("copy");
        ta.remove();
        showToast(ok ? dict[lang].toast_copied : dict[lang].toast_fail);
      }
    });
  }

  /* ---------- Footer year ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Init ---------- */
  applyLang(lang);
})();
