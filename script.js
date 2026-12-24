/* ==========================================================================
   José D'lucas — Proposal A2 (Obsidian & Amber) Interactive Script
   Bilingual Engine (ES/EN) · Live GitHub Avatar · Counter Fix · Real Mailto
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    initGitHubAvatar();
    initI18n();
    initScrollSpy();
    initCounterAnimation();
    initCvPrint();
    initContactForm();
    initMobileMenu();
});

/* ==========================================================================
   1. Live GitHub Avatar (auto-updates whenever changed on GitHub)
   Uses the immutable numeric user ID URL without a pinned version query.
   ========================================================================== */
function initGitHubAvatar() {
    const img = document.getElementById('github-avatar');
    const frame = document.getElementById('avatar-frame');
    if (!img || !frame) return;

    const avatarUrl = 'https://avatars.githubusercontent.com/u/11862290?s=400';

    img.addEventListener('error', () => {
        frame.classList.add('is-fallback');
    });

    img.src = avatarUrl;
}

/* ==========================================================================
   2. Bilingual (ES / EN) Engine — preserves <strong> via data-i18n-html
   ========================================================================== */
const translations = {
    es: {
        nav_profile: 'Perfil',
        nav_cases: 'Casos',
        nav_exp: 'Experiencia',
        nav_stack: 'Stack',
        nav_contact: 'Contacto',
        btn_cv: 'Descargar CV',
        hero_status: 'DISPONIBLE · ROLES SENIOR SERVERLESS & FULL STACK',
        hero_role: 'Senior Serverless & Full Stack Developer',
        hero_bio: 'Más de <strong>12 años</strong> diseñando ecosistemas <strong>AWS Serverless</strong>, orquestación de <strong>AI Agents &amp; RAG</strong> y plataformas de alto rendimiento con <strong>Laravel, Node.js y Vue.js</strong>, optimizando operaciones empresariales hasta en un <strong>35%</strong>.',
        btn_view_work: 'Ver trayectoria',
        btn_contact: 'Contactar',
        profile_languages: 'ES: Nativo · EN: Técnico / Básico',
        profile_focus_label: 'Especialidades',
        cap_1_title: 'Serverless',
        cap_1_desc: 'Lambda, API Gateway, SQS, Step Functions',
        cap_2_title: 'Backend & APIs',
        cap_2_desc: 'Python, Node.js, Laravel, SQL Server',
        cap_3_title: 'Automatización & IA',
        cap_3_desc: 'Flujos async, RAG e integraciones',
        cap_4_title: 'Frontend & Mobile',
        cap_4_desc: 'Vue 3, React, Ionic, Flutter',
        tag_cases: 'CASOS DE ESTUDIO',
        title_cases: 'Impacto medido en producción',
        subtitle_cases: 'Arquitecturas diseñadas para resolver cuellos de botella reales con resultados cuantificables.',
        case_badge_ai: 'AI Agents & Cloud Architecture',
        case_ai_title: 'Orquestación de AI Agents y Pipelines RAG en Cloud',
        case_ai_desc: 'Infraestructura serverless event-driven (Lambda, SQS, S3) para agentes autónomos y pipelines RAG que analizan contratos, normativas y manuales técnicos, transformando requerimientos no estructurados en reglas automatizadas para la nube.',
        case_ai_stat1: 'Flujos autónomos sin fricción',
        case_ai_stat2: 'Reglas cloud desde documentos',
        case_badge_2: 'Fintech & IA',
        case_2_title: 'Plataforma de Préstamos & Verificación KYC',
        case_2_desc: 'Sistema web seguro para gestión crediticia integrando AWS Rekognition para verificación facial instantánea y automatización de flujos operativos bajo Scrum.',
        case_2_stat1: 'Automatización KYC',
        case_2_stat2: 'Flujos Google Sheets API',
        case_badge_1: 'AWS Serverless',
        case_1_title: 'Transformación Serverless de Gestión de Soporte',
        case_1_desc: 'Diseño y despliegue de un ecosistema serverless event-driven en AWS para optimizar el procesamiento y enrutamiento de tickets de soporte al cliente.',
        case_1_stat1: 'Backlog en 1 mes',
        case_1_stat2: 'Eficiencia en respuesta',
        case_badge_3: 'HealthTech & IoT',
        case_3_title: 'Gestión Médica & Conectividad de Equipos',
        case_3_desc: 'Sistema de citas y sincronización en tiempo real de equipos de diagnóstico (Rayos X, Resonancias, Ultrasonidos) mediante REST APIs y protocolos JSON.',
        case_3_stat1: 'Tiempo de respuesta SQL',
        case_3_stat2: 'Sincronización médica',
        case_badge_4: 'Web Performance & SEO',
        case_4_title: 'E-commerce, Reservas & Plataforma Job Finder',
        case_4_desc: 'Desarrollo principal de Job Finder (CakePHP, REST APIs) y optimización de plataformas de e-commerce y reservas en Laravel enfocadas en velocidad de carga, SEO y conversión móvil.',
        case_4_stat1: 'Tráfico orgánico SEO',
        case_4_stat2: 'Tiempo de respuesta',
        tag_exp: 'TRAYECTORIA',
        title_exp: 'Experiencia profesional',
        subtitle_exp: 'Más de una década liderando arquitectura cloud, backends críticos e integración de producto.',
        exp1_date: 'Feb 2023 — Presente',
        exp1_b1: 'Diseñé la arquitectura event-driven para agentes de IA autónomos (Lambda, SQS, S3), ejecutando flujos de negocio asíncronos y resilientes.',
        exp1_b2: 'Implementé pipelines RAG para clasificar y extraer reglas operativas desde contratos, manuales y normativas hacia la nube.',
        exp1_b3: 'Arquitecturas serverless bajo AWS Well-Architected Framework, optimizando rendimiento, CI/CD y costos operativos en producción.',
        exp_tl_date: 'Feb 2023 — Abr 2023',
        exp_tl_role: 'Desarrollador Web Full Stack · Laravel',
        exp_tl_b1: 'Desarrollo de soluciones full stack con Laravel, Vue.js, Node.js y Serverless Framework (API Gateway + Lambda).',
        exp_tl_b2: 'Implementación de pipelines CI/CD en Bitbucket hacia Amazon EC2, acelerando despliegues y reduciendo incidencias.',
        exp2_date: 'Ene 2021 — Ene 2023',
        exp2_role: 'Desarrollador Full Stack · Laravel & Mobile',
        exp2_b1: 'Liderazgo en aplicaciones híbridas (web y móvil) con Laravel, JavaScript, Flutter y Dart.',
        exp2_b2: 'Pruebas unitarias, CI/CD en Amazon EC2 e integraciones automatizadas con Google Calendar y Gmail API.',
        exp3_date: 'Sep 2020 — Ene 2021',
        exp3_role: 'Desarrollador Web PHP · Laravel',
        exp3_b1: 'Desarrollo de plataforma fintech de gestión crediticia orientada a seguridad y alta confiabilidad de datos financieros.',
        exp3_b2: 'Integración de AWS Rekognition para verificación facial KYC y automatización de reportes con Google Sheets API.',
        exp4_date: 'May 2019 — Jun 2020',
        exp4_b1: 'Sistema integral de citas y servicios médicos; reducción del 40% en tiempos de respuesta mediante caché y optimización SQL.',
        exp4_b2: 'Integración de equipos de diagnóstico (Rayos X, resonancia, ultrasonidos) vía REST APIs y JSON.',
        exp5_date: 'Ene 2018 — May 2019',
        exp5_role: 'Desarrollador Web Full Stack',
        exp5_b1: 'Plataforma Job Finder (CakePHP, REST APIs): -30% tiempo de carga y +25% registros.',
        exp5_b2: 'E-commerce y reservas en Laravel: +40% tráfico SEO, +25% conversión móvil y -35% en tiempos de respuesta.',
        exp6_date: 'Mar 2014 — Ene 2018',
        exp6_b1: 'Sistemas ERP a medida (+30% eficiencia operativa), migración legacy a Laravel/Vue.js y soporte a SaaS de +10,000 usuarios.',
        exp6_b2: 'Automatización en Python/Bash (-40% resolución de incidencias) y monitoreo continuo con Nagios y Zabbix.',
        tag_stack: 'DOMINIOS TÉCNICOS',
        title_stack: 'Stack & arquitectura',
        subtitle_stack: 'Herramientas seleccionadas por confiabilidad, mantenibilidad y escala en producción.',
        stack_ai_title: 'AI Agents & RAG',
        stack_cloud_title: 'AWS & Serverless',
        stack_back_title: 'Backend & Data',
        stack_front_title: 'Frontend, Mobile & Ops',
        edu_title: 'Ingeniería Informática',
        cert_1_title: 'Fundamentos Profesionales en Tecnología Sostenible',
        cert_1_sub: 'Eficiencia energética en cloud e ingeniería sostenible',
        cert_2_title: 'La Sostenibilidad como Oportunidad de Innovación',
        cert_2_sub: 'Optimización de recursos y procesos empresariales',
        tag_contact: 'CONTACTO',
        title_contact: '¿Tienes un desafío técnico o un rol senior?',
        contact_subheading: 'Disponible para liderar arquitecturas AWS Serverless, proyectos de AI Agents / RAG y plataformas Full Stack de alto impacto.',
        form_name: 'Nombre',
        form_email: 'Correo',
        form_subject: 'Asunto',
        form_message: 'Mensaje',
        form_send_btn: 'Preparar mensaje por email',
        form_note: 'Al enviar, se abrirá tu cliente de correo con el mensaje listo para enviar a jsdlcs266@gmail.com.',
        footer_copy: '© 2026 José D\'lucas · Senior Serverless & Full Stack Developer'
    },
    en: {
        nav_profile: 'Profile',
        nav_cases: 'Case Studies',
        nav_exp: 'Experience',
        nav_stack: 'Stack',
        nav_contact: 'Contact',
        btn_cv: 'Download CV',
        hero_status: 'AVAILABLE · SENIOR SERVERLESS & FULL STACK ROLES',
        hero_role: 'Senior Serverless & Full Stack Developer',
        hero_bio: '<strong>12+ years</strong> designing <strong>AWS Serverless</strong> ecosystems, <strong>AI Agents &amp; RAG</strong> orchestration, and high-performance platforms with <strong>Laravel, Node.js, and Vue.js</strong>, optimizing business operations by up to <strong>35%</strong>.',
        btn_view_work: 'View experience',
        btn_contact: 'Get in touch',
        profile_languages: 'ES: Native · EN: Technical / Basic',
        profile_focus_label: 'Core focus',
        cap_1_title: 'Serverless',
        cap_1_desc: 'Lambda, API Gateway, SQS, Step Functions',
        cap_2_title: 'Backend & APIs',
        cap_2_desc: 'Python, Node.js, Laravel, SQL Server',
        cap_3_title: 'Automation & AI',
        cap_3_desc: 'Async workflows, RAG & integrations',
        cap_4_title: 'Frontend & Mobile',
        cap_4_desc: 'Vue 3, React, Ionic, Flutter',
        tag_cases: 'CASE STUDIES',
        title_cases: 'Measured impact in production',
        subtitle_cases: 'Architectures designed to solve real bottlenecks with quantifiable outcomes.',
        case_badge_ai: 'AI Agents & Cloud Architecture',
        case_ai_title: 'AI Agents Orchestration & Cloud RAG Pipelines',
        case_ai_desc: 'Event-driven serverless infrastructure (Lambda, SQS, S3) for autonomous agents and RAG pipelines that parse contracts, regulations, and technical manuals into automated cloud rules.',
        case_ai_stat1: 'Frictionless autonomous workflows',
        case_ai_stat2: 'Cloud rules from unstructured docs',
        case_badge_2: 'Fintech & AI',
        case_2_title: 'Lending Platform & KYC Verification',
        case_2_desc: 'Secure credit management web platform integrating AWS Rekognition for instant facial verification and automated workflows under Scrum.',
        case_2_stat1: 'KYC automation',
        case_2_stat2: 'Google Sheets API workflows',
        case_badge_1: 'AWS Serverless',
        case_1_title: 'Serverless Support Management Transformation',
        case_1_desc: 'Designed and deployed an event-driven serverless ecosystem on AWS to optimize customer support ticket routing and resolution.',
        case_1_stat1: 'Backlog in 1 month',
        case_1_stat2: 'Response efficiency',
        case_badge_3: 'HealthTech & IoT',
        case_3_title: 'Medical Management & Device Connectivity',
        case_3_desc: 'Appointment platform and real-time sync with diagnostic medical equipment (X-Ray, MRI, Ultrasound) via REST APIs and JSON protocols.',
        case_3_stat1: 'SQL response time cut',
        case_3_stat2: 'Real-time device sync',
        case_badge_4: 'Web Performance & SEO',
        case_4_title: 'E-commerce, Booking & Job Finder Platform',
        case_4_desc: 'Lead development of the Job Finder platform (CakePHP, REST APIs) and optimization of Laravel e-commerce and booking sites focused on load speed, SEO, and mobile conversion.',
        case_4_stat1: 'Organic SEO traffic',
        case_4_stat2: 'Response time cut',
        tag_exp: 'EXPERIENCE',
        title_exp: 'Professional experience',
        subtitle_exp: 'Over a decade leading cloud architecture, critical backends, and product delivery.',
        exp1_date: 'Feb 2023 — Present',
        exp1_b1: 'Architected event-driven pipelines for autonomous AI agents (Lambda, SQS, S3), running asynchronous, resilient business workflows.',
        exp1_b2: 'Implemented RAG pipelines to classify and extract operational rules from contracts, manuals, and regulations into the cloud.',
        exp1_b3: 'Serverless architectures aligned with the AWS Well-Architected Framework, optimizing performance, CI/CD, and cloud costs.',
        exp_tl_date: 'Feb 2023 — Apr 2023',
        exp_tl_role: 'Full Stack Web Developer · Laravel',
        exp_tl_b1: 'Full stack product engineering using Laravel, Vue.js, Node.js, and Serverless Framework (API Gateway + Lambda).',
        exp_tl_b2: 'Built Bitbucket CI/CD pipelines to Amazon EC2, accelerating releases and reducing production incidents.',
        exp2_date: 'Jan 2021 — Jan 2023',
        exp2_role: 'Full Stack Developer · Laravel & Mobile',
        exp2_b1: 'Led hybrid web and mobile application development using Laravel, JavaScript, Flutter, and Dart.',
        exp2_b2: 'Unit testing, CI/CD on Amazon EC2, and automated integrations with Google Calendar and Gmail APIs.',
        exp3_date: 'Sep 2020 — Jan 2021',
        exp3_role: 'PHP Web Developer · Laravel',
        exp3_b1: 'Built a fintech lending platform focused on security and reliability of financial data workflows.',
        exp3_b2: 'Integrated AWS Rekognition for facial KYC verification and automated reporting via Google Sheets API.',
        exp4_date: 'May 2019 — Jun 2020',
        exp4_b1: 'Healthcare appointment system; cut response times by 40% via caching and SQL query optimization.',
        exp4_b2: 'Integrated diagnostic medical equipment (X-Ray, MRI, Ultrasound) through REST APIs and JSON.',
        exp5_date: 'Jan 2018 — May 2019',
        exp5_role: 'Full Stack Web Developer',
        exp5_b1: 'Job Finder platform (CakePHP, REST APIs): -30% load time and +25% user signups.',
        exp5_b2: 'Laravel e-commerce & booking platforms: +40% SEO traffic, +25% mobile conversion, -35% response times.',
        exp6_date: 'Mar 2014 — Jan 2018',
        exp6_b1: 'Custom ERP systems (+30% operational efficiency), legacy migration to Laravel/Vue.js, and SaaS support for 10,000+ users.',
        exp6_b2: 'Python/Bash automation (-40% incident resolution time) and continuous monitoring with Nagios & Zabbix.',
        tag_stack: 'TECHNICAL DOMAINS',
        title_stack: 'Stack & architecture',
        subtitle_stack: 'Tools selected for reliability, maintainability, and production scale.',
        stack_ai_title: 'AI Agents & RAG',
        stack_cloud_title: 'AWS & Serverless',
        stack_back_title: 'Backend & Data',
        stack_front_title: 'Frontend, Mobile & Ops',
        edu_title: 'Computer Engineering Degree',
        cert_1_title: 'Career Essentials in Sustainable Tech',
        cert_1_sub: 'Cloud energy efficiency and sustainable engineering',
        cert_2_title: 'Sustainability as an Innovation Opportunity',
        cert_2_sub: 'Resource optimization and enterprise process strategy',
        tag_contact: 'CONTACT',
        title_contact: 'Have a technical challenge or senior role?',
        contact_subheading: 'Available to lead AWS Serverless architectures, AI Agents / RAG initiatives, and high-impact Full Stack platforms.',
        form_name: 'Name',
        form_email: 'Email',
        form_subject: 'Subject',
        form_message: 'Message',
        form_send_btn: 'Draft message via email',
        form_note: 'Submitting opens your email client with the message pre-filled for jsdlcs266@gmail.com.',
        footer_copy: '© 2026 José D\'lucas · Senior Serverless & Full Stack Developer'
    }
};

let currentLang = localStorage.getItem('jdl_lang') || 'es';

function initI18n() {
    const toggle = document.getElementById('lang-toggle');
    const esEl = document.querySelector('.lang-es');
    const enEl = document.querySelector('.lang-en');

    applyLanguage(currentLang);

    if (toggle) {
        toggle.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem('jdl_lang', currentLang);
            applyLanguage(currentLang);
        });
    }

    function applyLanguage(lang) {
        document.documentElement.lang = lang;
        if (esEl && enEl) {
            esEl.classList.toggle('active', lang === 'es');
            enEl.classList.toggle('active', lang === 'en');
        }

        const dict = translations[lang] || translations.es;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        // Trusted static HTML strings only (preserves <strong> tags)
        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) {
                el.innerHTML = dict[key];
            }
        });

        updateCvDownloadLinks(lang);
    }
}

function updateCvDownloadLinks(lang) {
    const isEn = lang === 'en';
    const href = isEn ? 'cv/Jose_Dlucas_CV_EN.pdf' : 'cv/Jose_Dlucas_CV_ES.pdf';
    const filename = isEn ? 'Jose_Dlucas_CV_EN.pdf' : 'Jose_Dlucas_CV_ES.pdf';

    ['download-cv-btn', 'download-cv-mobile'].forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        el.setAttribute('href', href);
        el.setAttribute('download', filename);
    });
}

/* ==========================================================================
   3. Scroll Spy Navigation
   ========================================================================== */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');

    if (!sections.length || !links.length) return;

    const updateActive = () => {
        const scrollPos = window.scrollY + 140;
        let currentId = sections[0].getAttribute('id');

        sections.forEach((sec) => {
            if (scrollPos >= sec.offsetTop) {
                currentId = sec.getAttribute('id');
            }
        });

        links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
        });
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
}

/* ==========================================================================
   4. KPI Counter Animation (preserves data-prefix and data-suffix)
   ========================================================================== */
function initCounterAnimation() {
    const strip = document.querySelector('.kpi-strip');
    const items = document.querySelectorAll('.kpi-number[data-target]');
    if (!strip || !items.length) return;

    let played = false;

    const run = () => {
        if (played) return;
        played = true;

        items.forEach((el) => {
            const target = Number(el.getAttribute('data-target'));
            const prefix = el.getAttribute('data-prefix') || '';
            const suffix = el.getAttribute('data-suffix') || '';
            if (!Number.isFinite(target)) return;

            const duration = 900;
            const start = performance.now();

            const tick = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * eased);
                el.textContent = `${prefix}${current}${suffix}`;

                if (progress < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent = `${prefix}${target}${suffix}`;
                }
            };

            requestAnimationFrame(tick);
        });
    };

    const observer = new IntersectionObserver(
        (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
                run();
                observer.disconnect();
            }
        },
        { threshold: 0.35 }
    );

    observer.observe(strip);
}

/* ==========================================================================
   5. Download CV (direct ATS-friendly PDF matching active language)
   ========================================================================== */
function initCvPrint() {
    updateCvDownloadLinks(currentLang);
}

/* ==========================================================================
   6. Copy Email & Real Mailto Contact Form
   ========================================================================== */
function initContactForm() {
    const copyBtn = document.getElementById('copy-email-btn');
    const form = document.getElementById('contact-form');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    const emailAddress = 'jsdlcs266@gmail.com';

    const showToast = (msg) => {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.remove('hidden');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    };

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            if (!navigator.clipboard) {
                showToast(emailAddress);
                return;
            }
            navigator.clipboard.writeText(emailAddress).then(() => {
                showToast(currentLang === 'es' ? 'Email copiado al portapapeles' : 'Email copied to clipboard');
            });
        });
    }

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            const bodyLines = [
                `${currentLang === 'es' ? 'Nombre' : 'Name'}: ${name}`,
                `${currentLang === 'es' ? 'Correo' : 'Email'}: ${email}`,
                '',
                message
            ].join('\n');

            const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines)}`;
            window.location.href = mailtoUrl;

            showToast(
                currentLang === 'es'
                    ? 'Abriendo tu cliente de correo...'
                    : 'Opening your email client...'
            );
        });
    }
}

/* ==========================================================================
   7. Mobile Menu Drawer
   ========================================================================== */
function initMobileMenu() {
    const toggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });
}
