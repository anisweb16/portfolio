// ============================================
// TRANSLATIONS — ES / EN
// ============================================
const translations = {
    es: {
        "nav.inicio":    "Inicio",
        "nav.sobre":     "Sobre mí",
        "nav.servicios": "Servicios",
        "nav.proyectos": "Proyectos",
        "nav.contacto":  "Contacto",

        "hero.sub":           "Portfolio · Desarrollador Full Stack Junior",
        "hero.greeting":      "Hola, soy",
        "hero.desc":          "Desarrollo aplicaciones web y móviles, del backend a la interfaz, con Next.js, React, TypeScript, Flutter, Python/FastAPI y PostgreSQL.",
        "hero.btn_projects":  "Ver proyectos",
        "hero.btn_contact":   "Contactar",
        "hero.btn_cv":        "Ver CV",
        "hero.stat_exp":      "Usuarios en Google Play",
        "hero.stat_projects": "Proyectos",
        "hero.stat_tech":     "Tecnologías",

        "services.title":        "Servicios",
        "services.subtitle":     "Lo que puedo aportar a tu equipo",
        "services.web.title":    "Desarrollo Web",
        "services.web.desc":     "Aplicaciones web con Next.js, React y TypeScript: pantallas de datos, filtros, mapas y diseño responsive.",
        "services.mobile.title": "Aplicaciones Móviles",
        "services.mobile.desc":  "Apps con Flutter y React Native, con código nativo en Kotlin cuando hace falta. Una de ellas, publicada en Google Play.",
        "services.ui.title":     "APIs y Backend",
        "services.ui.desc":      "APIs REST con Python y FastAPI: autenticación, control de acceso por roles (RBAC) y despliegue con Docker.",
        "services.db.title":     "Base de Datos",
        "services.db.desc":      "Modelado de bases de datos relacionales con PostgreSQL, PostGIS y MySQL.",

        "about.title": "Sobre mí",
        "about.p1":    "Soy <strong>Anis Ben Ayed</strong>, desarrollador Full Stack Junior en Madrid. Me gusta que lo que programo acabe en manos de gente real.",
        "about.p2":    "He publicado <strong>Ayah Scan</strong> en Google Play (50 usuarios en su primer mes, sin publicidad) y, en mis prácticas en IRG Enterprises, trabajé en <strong>Homtec</strong>, un CRM inmobiliario en producción, con Next.js, TypeScript, FastAPI y PostgreSQL.",
        "about.p3":    "Soy Técnico Superior en DAM y licenciado en Finanzas. Busco mi primer puesto como desarrollador junior: backend, frontend o full stack, en web o en móvil.",
        "about.f1":    "Proyectos en producción",
        "about.f2":    "Git y code review",
        "about.f3":    "Trabajo en equipo",

        "skills.subtitle": "Tecnologías y herramientas con las que trabajo",

        "projects.title":    "Proyectos",
        "projects.subtitle": "Una selección de mis trabajos más relevantes",
        "projects.code":     "Código",
        "projects.more":     "Ver más",
        "projects.p1.title": "Juego de Damas",
        "projects.p1.desc":  "Aplicación móvil con lógica de movimientos, diseño de tablero y validación de jugadas.",
        "projects.p2.title": "GameXStore — TFG con asistente de IA",
        "projects.p2.desc":  "Proyecto Final de Grado: tienda online con un asistente de Gemini que consulta la base de datos real en cada pregunta. Tres niveles para que el cliente nunca se quede sin respuesta: respuestas en el navegador, backend FastAPI + Gemini y un mensaje alternativo.",
        "projects.p7.title": "Ayah Scan — publicada en Google Play",
        "projects.p7.desc":  "App que escucha una recitación del Corán e identifica la sura y el versículo en unos 8 segundos, entre los 6.236 versículos. Reconocimiento de voz en el propio móvil (el audio no sale del teléfono) y API en FastAPI que encuentra el versículo con búsqueda aproximada. 50 usuarios en su primer mes, sin publicidad.",
        "projects.p8.title": "Homtec — CRM inmobiliario (prácticas)",
        "projects.p8.desc":  "Plataforma en producción (web, app Android y API REST) en IRG Enterprises. API REST independiente para web y móvil, autenticación, base de datos PostgreSQL de 17 tablas, mapas con geocodificación y control de acceso por roles (RBAC). Código privado de la empresa.",
        "projects.p3.title": "Formulario ANIS_GYM",
        "projects.p3.desc":  "Formulario profesional con validación en tiempo real y diseño responsive.",
        "projects.p4.title": "Tickets SQL",
        "projects.p4.desc":  "Script ETL para procesamiento y almacenamiento de tickets en MySQL.",
        "projects.p5.title": "Más proyectos",
        "projects.p5.desc":  "Explora todos mis repositorios con ejercicios y aplicaciones completas.",
        "projects.p6.title": "Salamanca Maison",
        "projects.p6.desc":  "Prototipo web de marca de mobiliario de lujo en el barrio de Salamanca, Madrid.",

        "contact.title":           "Contacto",
        "contact.subtitle":        "¿Tienes una vacante o un proyecto? Hablemos",
        "contact.form.title":      "Envíame un mensaje",
        "contact.form.name":       "Nombre",
        "contact.form.name_ph":    "Tu nombre",
        "contact.form.phone":      "Teléfono",
        "contact.form.subject":    "Asunto",
        "contact.form.select":     "Selecciona...",
        "contact.form.opt0":       "Oferta de empleo",
        "contact.form.opt1":       "Proyecto web",
        "contact.form.opt2":       "Aplicación móvil",
        "contact.form.opt3":       "Colaboración",
        "contact.form.message":    "Mensaje",
        "contact.form.message_ph": "Cuéntame sobre tu proyecto...",
        "contact.form.privacy":    "Acepto la política de privacidad",
        "contact.form.success":    "Se ha abierto tu programa de correo con el mensaje listo. Solo falta pulsar Enviar.",
        "contact.form.send":       "Enviar mensaje",
        "contact.other.title":     "Otros medios",
        "contact.other.subtitle":  "También puedes contactarme por estos canales:",

        "footer.tagline": "Portafolio de Desarrollo",
        "footer.copy":    "© 2026 — Todos los derechos reservados",

        "typed.strings": ["Desarrollador Full Stack", "Backend y Frontend", "Web y Móvil", "Creador de Ayah Scan"],

        "err.nombre":     "El nombre es obligatorio.",
        "err.email":      "El email es obligatorio.",
        "err.email_inv":  "Introduce un email válido.",
        "err.telefono":   "Número de teléfono demasiado corto.",
        "err.asunto":     "Selecciona un motivo de contacto.",
        "err.mensaje":    "El mensaje es obligatorio.",
        "err.msg_short":  "Escribe al menos 10 caracteres.",
        "err.privacidad": "Debes aceptar la política de privacidad."
    },
    en: {
        "nav.inicio":    "Home",
        "nav.sobre":     "About",
        "nav.servicios": "Services",
        "nav.proyectos": "Projects",
        "nav.contacto":  "Contact",

        "hero.sub":           "Portfolio · Junior Full Stack Developer",
        "hero.greeting":      "Hi, I'm",
        "hero.desc":          "I build web and mobile applications, from the backend to the interface, with Next.js, React, TypeScript, Flutter, Python/FastAPI and PostgreSQL.",
        "hero.btn_projects":  "View projects",
        "hero.btn_contact":   "Contact me",
        "hero.btn_cv":        "View CV",
        "hero.stat_exp":      "Users on Google Play",
        "hero.stat_projects": "Projects",
        "hero.stat_tech":     "Technologies",

        "services.title":        "Services",
        "services.subtitle":     "What I can bring to your team",
        "services.web.title":    "Web Development",
        "services.web.desc":     "Web apps with Next.js, React and TypeScript: data screens, filters, maps and responsive design.",
        "services.mobile.title": "Mobile Applications",
        "services.mobile.desc":  "Apps with Flutter and React Native, with native Kotlin code when needed. One of them is live on Google Play.",
        "services.ui.title":     "APIs & Backend",
        "services.ui.desc":      "REST APIs with Python and FastAPI: authentication, role-based access control (RBAC) and Docker deployment.",
        "services.db.title":     "Database",
        "services.db.desc":      "Relational database modeling with PostgreSQL, PostGIS and MySQL.",

        "about.title": "About me",
        "about.p1":    "I am <strong>Anis Ben Ayed</strong>, a Junior Full Stack Developer in Madrid. I like it when the code I write ends up in real people's hands.",
        "about.p2":    "I published <strong>Ayah Scan</strong> on Google Play (50 users in its first month, no ads) and, during my internship at IRG Enterprises, I worked on <strong>Homtec</strong>, a real estate CRM in production, with Next.js, TypeScript, FastAPI and PostgreSQL.",
        "about.p3":    "I hold a Higher Technician degree in DAM and a bachelor's in Finance. I'm looking for my first junior developer role: backend, frontend or full stack, on web or mobile.",
        "about.f1":    "Projects in production",
        "about.f2":    "Git & code review",
        "about.f3":    "Teamwork",

        "skills.subtitle": "Technologies and tools I work with",

        "projects.title":    "Projects",
        "projects.subtitle": "A selection of my most relevant work",
        "projects.code":     "Code",
        "projects.more":     "See more",
        "projects.p1.title": "Checkers Game",
        "projects.p1.desc":  "Mobile application with movement logic, board design and move validation.",
        "projects.p2.title": "GameXStore — Final project with an AI assistant",
        "projects.p2.desc":  "Final Degree Project: an online store with a Gemini assistant that reads the real database on every question. Three levels so customers always get an answer: in-browser replies, a FastAPI + Gemini backend and a fallback message.",
        "projects.p7.title": "Ayah Scan — live on Google Play",
        "projects.p7.desc":  "An app that listens to a Quran recitation and identifies the surah and verse in about 8 seconds, out of 6,236 verses. On-device speech recognition (audio never leaves the phone) and a FastAPI backend that finds the verse with fuzzy search. 50 users in its first month, with no ads.",
        "projects.p8.title": "Homtec — Real estate CRM (internship)",
        "projects.p8.desc":  "A platform in production (web, Android app and REST API) at IRG Enterprises. Standalone REST API for web and mobile, authentication, a 17-table PostgreSQL database, maps with geocoding and role-based access control (RBAC). Company code is private.",
        "projects.p3.title": "ANIS_GYM Form",
        "projects.p3.desc":  "Professional form with real-time validation and responsive design.",
        "projects.p4.title": "Tickets SQL",
        "projects.p4.desc":  "ETL script for processing and storing tickets in MySQL.",
        "projects.p5.title": "More projects",
        "projects.p5.desc":  "Explore all my repositories with exercises and complete applications.",
        "projects.p6.title": "Salamanca Maison",
        "projects.p6.desc":  "Web prototype for a luxury furniture brand in the Salamanca district of Madrid.",

        "contact.title":           "Contact",
        "contact.subtitle":        "Have a job opening or a project? Let's talk",
        "contact.form.title":      "Send me a message",
        "contact.form.name":       "Name",
        "contact.form.name_ph":    "Your name",
        "contact.form.phone":      "Phone",
        "contact.form.subject":    "Subject",
        "contact.form.select":     "Select...",
        "contact.form.opt0":       "Job offer",
        "contact.form.opt1":       "Web project",
        "contact.form.opt2":       "Mobile application",
        "contact.form.opt3":       "Collaboration",
        "contact.form.message":    "Message",
        "contact.form.message_ph": "Tell me about your project...",
        "contact.form.privacy":    "I accept the privacy policy",
        "contact.form.success":    "Your email app has opened with the message ready. Just press Send.",
        "contact.form.send":       "Send message",
        "contact.other.title":     "Other channels",
        "contact.other.subtitle":  "You can also reach me through:",

        "footer.tagline": "Development Portfolio",
        "footer.copy":    "© 2026 — All rights reserved",

        "typed.strings": ["Full Stack Developer", "Backend & Frontend", "Web & Mobile", "Creator of Ayah Scan"],

        "err.nombre":     "Name is required.",
        "err.email":      "Email is required.",
        "err.email_inv":  "Please enter a valid email.",
        "err.telefono":   "Phone number is too short.",
        "err.asunto":     "Please select a subject.",
        "err.mensaje":    "Message is required.",
        "err.msg_short":  "Please write at least 10 characters.",
        "err.privacidad": "You must accept the privacy policy."
    }
};

// ============================================
// i18n ENGINE
// ============================================
let currentLang = 'es';
let typedInstance = null;

function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        stat.textContent = '0';
        const target = parseInt(stat.getAttribute('data-count'));
        const step = target / (2000 / 16);
        let current = 0;
        const update = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                stat.textContent = target + '+';
            }
        };
        update();
    });
}

function applyTranslations(lang) {
    const t = translations[lang];
    if (!t) return;
    currentLang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key] !== undefined) el.innerHTML = t[key];
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
    });

    const cvBtn = document.getElementById('cv-btn');
    if (cvBtn) cvBtn.href = lang === 'en' ? 'cv-anis-en.pdf' : 'cv-anis-es.pdf';

    document.documentElement.setAttribute('lang', lang);
    document.title = lang === 'en'
        ? 'Portfolio – ANIS BEN AYED | Junior Full Stack Developer'
        : 'Portfolio – ANIS BEN AYED | Desarrollador Full Stack Junior';

    if (typedInstance) typedInstance.destroy();
    typedInstance = new Typed('.typed-text', {
        strings: t["typed.strings"],
        typeSpeed: 60, backSpeed: 40, loop: true, showCursor: true, cursorChar: '|'
    });

    // Réinitialiser reveal scroll animations
    document.querySelectorAll('.reveal').forEach(el => {
        el.classList.remove('is-visible');
    });
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => {
            observer.observe(el);
        });
    }, 50);

    // Réinitialiser hero fade-in
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
        el.style.animation = 'none';
        el.offsetHeight;
        el.style.animation = '';
        el.style.animationDelay = (i * 0.15) + 's';
    });

    // Réinitialiser compteurs
    animateCounters();
}

// ============================================
// LANG SWITCHER
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const langBtns = document.querySelectorAll('.lang-btn');

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            if (lang === currentLang) return;
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyTranslations(lang);
        });
    });

    typedInstance = new Typed('.typed-text', {
        strings: translations.es["typed.strings"],
        typeSpeed: 60, backSpeed: 40, loop: true, showCursor: true, cursorChar: '|'
    });
});

// ============================================
// HEADER SHRINK ON SCROLL
// ============================================
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
        header.style.padding = "10px 60px";
        header.style.background = "rgba(0,0,0,0.75)";
    } else {
        header.style.padding = "16px 60px";
        header.style.background = "rgba(0,0,0,0.45)";
    }
});

// ============================================
// HAMBURGER MENU
// ============================================
const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('.nav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// ============================================
// VALIDACIÓN FORMULARIO
// ============================================
const form = document.getElementById("form");
const msgOk = document.getElementById("form-msg");
const errorNombre     = document.getElementById("error-nombre");
const errorEmail      = document.getElementById("error-email");
const errorTelefono   = document.getElementById("error-telefono");
const errorAsunto     = document.getElementById("error-asunto");
const errorMensaje    = document.getElementById("error-mensaje");
const errorPrivacidad = document.getElementById("error-privacidad");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = translations[currentLang];

    let nombre     = document.getElementById("nombre").value.trim();
    let email      = document.getElementById("email").value.trim();
    let telefono   = document.getElementById("telefono").value.trim();
    let asunto     = document.getElementById("asunto").value;
    let mensaje    = document.getElementById("mensaje").value.trim();
    let privacidad = document.getElementById("privacidad").checked;
    let hayError   = false;

    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorTelefono.textContent = "";
    errorAsunto.textContent = "";
    errorMensaje.textContent = "";
    errorPrivacidad.textContent = "";
    msgOk.classList.add("hidden");

    if (!nombre) { errorNombre.textContent = t["err.nombre"]; hayError = true; }
    if (!email)  { errorEmail.textContent  = t["err.email"];  hayError = true; }
    else if (!email.includes("@") || !email.includes(".")) { errorEmail.textContent = t["err.email_inv"]; hayError = true; }
    if (telefono && telefono.length < 9) { errorTelefono.textContent = t["err.telefono"]; hayError = true; }
    if (!asunto)  { errorAsunto.textContent  = t["err.asunto"];  hayError = true; }
    if (!mensaje) { errorMensaje.textContent = t["err.mensaje"]; hayError = true; }
    else if (mensaje.length < 10) { errorMensaje.textContent = t["err.msg_short"]; hayError = true; }
    if (!privacidad) { errorPrivacidad.textContent = t["err.privacidad"]; hayError = true; }

    if (hayError) return;

    // No hay backend: se abre el correo del visitante con el mensaje ya escrito.
    const subject = `[Portfolio] ${asunto} — ${nombre}`;
    const body = `${mensaje}\n\n${nombre}\n${email}${telefono ? "\n" + telefono : ""}`;
    window.location.href = `mailto:anisbenayed69@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    msgOk.classList.remove("hidden");
    form.reset();
});

// ============================================
// ANIMACIONES AL SCROLL
// ============================================
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

reveals.forEach((el) => observer.observe(el));