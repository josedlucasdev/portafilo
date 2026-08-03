/* ==========================================================================
   José D'lucas - Interactive Portfolio Script & Bilingual Engine (ES/EN)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize all components
    initCloudCanvas();
    initI18n();
    initTypingEffect();
    initNavbarScroll();
    initSkillsFilter();
    initCounterAnimation();
    initContactForm();
    initMobileMenu();
});

/* ==========================================================================
   1. Interactive Cloud / Particle Canvas Background
   ========================================================================== */
function initCloudCanvas() {
    const canvas = document.getElementById('cloud-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = Math.min(Math.floor(width / 18), 70);

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2 + 1,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            color: Math.random() > 0.4 ? 'rgba(56, 189, 248, ' : 'rgba(255, 153, 0, '
        });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function render() {
        ctx.clearRect(0, 0, width, height);

        // Draw connections
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 130) {
                    const alpha = (1 - dist / 130) * 0.25;
                    ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // Draw & move particles
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            ctx.fillStyle = p.color + '0.8)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(render);
    }

    render();
}

/* ==========================================================================
   2. Bilingual (ES / EN) Internationalization System
   ========================================================================== */
const translations = {
    es: {
        nav_home: "Inicio",
        nav_about: "Sobre Mí",
        nav_skills: "Habilidades",
        nav_exp: "Experiencia",
        nav_impact: "Impacto",
        nav_contact: "Contacto",
        btn_hire: "Contratarme",
        hero_status: "Disponible para roles Senior & Arquitecto Cloud",
        hero_greeting: "Hola, soy",
        hero_role_prefix: "Especialista en",
        hero_bio: "Desarrollador Full Stack Senior y Arquitecto Serverless en AWS con más de 10 años de trayectoria. Especializado en diseñar ecosistemas de alto impacto con Laravel, Vue.js, Node.js y AWS Lambda, logrando optimizar la operatividad empresarial hasta en un 35%.",
        btn_view_work: "Ver Trayectoria",
        btn_contact_me: "Contactar Ahora",
        metric_years: "Años de Experiencia",
        metric_backlog: "Reducción Backlog",
        metric_efficiency: "Eficiencia en Respuestas",
        metric_ops: "Optimización Operativa",
        tag_about: "// Perfil Profesional",
        title_about: "Arquitectura Resiliente & Código Limpio",
        about_heading: "Extracto & Visión Técnica",
        about_p1: "Mi enfoque combina el desarrollo de software de vanguardia con la arquitectura de infraestructura eficiente. Me especializo en la construcción de ecosistemas Cloud-Native y Serverless utilizando AWS (Lambda, API Gateway, SQS, Step Functions, Cognito, SES) para crear aplicaciones robustas que escalan automáticamente según la demanda del negocio.",
        about_p2: "Más allá del código, me apasiona liderar equipos multidisciplinarios bajo una cultura de proactividad, metodologías ágiles (Scrum) e innovación continua. Mi objetivo es transformar desafíos técnicos complejos en ventajas competitivas medibles.",
        about_languages: "Español (Nativo) | Inglés (Técnico / Limited Working)",
        pillar_cloud_title: "Arquitectura Cloud AWS",
        pillar_cloud_desc: "Diseño serverless y microservicios resilientes con Lambda, API Gateway, SQS, Step Functions, Cognito y EC2.",
        pillar_back_title: "Backend Robustness",
        pillar_back_desc: "Dominio experto en PHP / Laravel, Node.js y Python para APIs de alto rendimiento y lógica financiera.",
        pillar_front_title: "Frontend Dinámico",
        pillar_front_desc: "Creación de UIs intuitivas, dinámicas y reactivas con Vue.js, JavaScript moderno y Flutter en mobile.",
        pillar_iot_title: "IoT & Real-Time",
        pillar_iot_desc: "Implementación de protocolos de comunicación en tiempo real (MQTT) e integración con hardware médico e industrial.",
        tag_skills: "// Dominios Técnicos",
        title_skills: "Stack Tecnológico & Herramientas",
        filter_all: "Todos",
        filter_cloud: "AWS & Cloud",
        filter_backend: "Backend",
        filter_frontend: "Frontend & Mobile",
        filter_devops: "DevOps & IoT",
        level_expert: "Experto",
        level_advanced: "Avanzado",
        level_intermediate: "Intermedio",
        tag_impact: "// Casos de Éxito",
        title_impact: "Logros Destacados de Alto Impacto",
        case_badge_1: "Arquitectura Serverless AWS",
        case_1_title: "Transformación Serverless de Gestión de Soporte",
        case_1_desc: "Diseño y despliegue de un ecosistema serverless event-driven en AWS para optimización del sistema de tickets de soporte al cliente.",
        case_1_stat1: "Backlog de tickets en 1 mes",
        case_1_stat2: "Eficiencia en respuesta",
        case_badge_2: "Plataforma Fintech",
        case_2_title: "Plataforma de Préstamos Financieros & IA",
        case_2_desc: "Desarrollo en CrediMinuto de un sistema web altamente seguro para gestión crediticia integrando AWS Rekognition para verificación facial instantánea.",
        case_2_stat1: "Automatización KYC",
        case_2_stat2: "Flujos con Google Sheets API",
        case_badge_3: "HealthTech & IoT",
        case_3_title: "Gestión Médica & Conectividad IoT",
        case_3_desc: "Sistema de citas y sincronización en tiempo real de equipos médicos (Rayos X, Resonancias, Ultrasonidos) mediante REST APIs y protocolos JSON.",
        case_3_stat1: "Tiempo de respuesta SQL",
        case_3_stat2: "Comunicación de equipos",
        tag_exp: "// Historial Laboral",
        title_exp: "Experiencia Profesional",
        exp1_b1: "Diseño e implementación de Arquitecturas Serverless escalables y de alta disponibilidad alineadas a AWS Well-Architected Framework.",
        exp1_b2: "Integración de funciones Serverless con diversas fuentes de datos y APIs de terceros para pacientes y usuarios profesionales.",
        exp1_b3: "Gestión de despliegues y pruebas continuas (CI/CD) con el stack de herramientas AWS, minimizando fricción en producción.",
        exp1_b4: "Optimización de rendimiento y costos operativos en infraestructura cloud de la empresa.",
        exp_wortix_b1: "Desarrollo de soluciones tecnológicas innovadoras utilizando un stack robusto: Laravel, Vue.js, JavaScript, Node.js y Serverless Framework.",
        exp_wortix_b2: "Diseño y despliegue de arquitecturas cloud orientadas a APIs REST con AWS API Gateway y AWS Lambda.",
        exp_wortix_b3: "Implementación de pipelines de Integración y Despliegue Continuo (CI/CD) con Bitbucket hacia instancias Amazon EC2.",
        exp2_b1: "Liderazgo en el desarrollo de aplicaciones híbridas web y móviles con Laravel, Flutter y Dart.",
        exp2_b2: "Implementación de CI/CD hacia instancias EC2 con Bitbucket Pipeline, optimizando lanzamientos.",
        exp2_b3: "Integraciones de automatización con Google Calendar API y Gmail API.",
        exp3_b1: "Desarrollo de plataforma fintech para gestión de préstamos, enfocada en seguridad y manejo crítico de datos.",
        exp3_b2: "Integración de AWS Rekognition para verificación de identidad e imágenes.",
        exp4_b1: "Desarrollo del sistema de gestión sanitaria y citas médicas. Reducción del 40% en tiempos de respuesta de consultas SQL.",
        exp4_b2: "Integración REST de equipos de diagnóstico (Rayos X, Ultrasonidos).",
        exp5_b1: "Desarrollo del sistema 'Job Finder' (CakePHP/REST) incrementando registros de candidatos en 25%.",
        exp5_b2: "Plataformas E-commerce y sistemas de reservas en tiempo real con optimización SEO (+40% tráfico).",
        exp6_b1: "Automatización con scripts Python/Bash reduciendo incidencias en 40%.",
        exp6_b2: "Implementación de monitoreo con Nagios y Zabbix para infraestructura crítica.",
        tag_edu: "// Formación & Certificados",
        title_edu: "Educación y Credenciales",
        edu_title: "Ingeniería Informática",
        edu_desc: "Título Profesional de Ingeniero en Informática con sólida base en ciencias de la computación, arquitectura de sistemas y desarrollo de software.",
        cert_1_title: "Fundamentos Profesionales en Tecnología Sostenible",
        cert_1_issuer: "Emitido por Microsoft & LinkedIn",
        cert_1_desc: "Certificación oficial orientada a prácticas de ingeniería de software sostenible, la eficiencia energética en cloud y la innovación verde.",
        cert_2_title: "La Sostenibilidad como Oportunidad de Innovación",
        cert_2_issuer: "Emitido por LinkedIn",
        cert_2_desc: "Estrategias de desarrollo de soluciones tecnológicas alineadas con la optimización de recursos y la sostenibilidad de procesos empresariales.",
        tag_contact: "// Hablemos",
        title_contact: "Iniciemos un Proyecto Juntos",
        contact_heading: "¿Tienes una oportunidad o un desafío técnico?",
        contact_subheading: "Estoy disponible para liderar arquitecturas Serverless en AWS, proyectos Full Stack y asesorías de optimización de infraestructura.",
        label_location: "Ubicación",
        form_name: "Nombre Completo",
        form_email: "Correo Electrónico",
        form_subject: "Asunto",
        form_message: "Mensaje",
        form_send_btn: "Enviar Mensaje",
        footer_copy: "© 2026 José D'lucas. Senior Full Stack & AWS Serverless Architect."
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_skills: "Skills",
        nav_exp: "Experience",
        nav_impact: "Impact",
        nav_contact: "Contact",
        btn_hire: "Hire Me",
        hero_status: "Available for Senior & Cloud Architect Roles",
        hero_greeting: "Hello, I am",
        hero_role_prefix: "Specializing in",
        hero_bio: "Senior Full Stack Developer & AWS Serverless Architect with 10+ years of track record. Specialized in designing high-impact cloud ecosystems with Laravel, Vue.js, Node.js, and AWS Lambda, optimizing business ops up to 35%.",
        btn_view_work: "View Work",
        btn_contact_me: "Get in Touch",
        metric_years: "Years of Experience",
        metric_backlog: "Backlog Reduction",
        metric_efficiency: "Response Efficiency",
        metric_ops: "Operational Efficiency",
        tag_about: "// Professional Profile",
        title_about: "Resilient Architecture & Clean Code",
        about_heading: "Summary & Technical Vision",
        about_p1: "My approach combines cutting-edge software development with efficient infrastructure architecture. I specialize in building Cloud-Native & Serverless ecosystems using AWS (Lambda, API Gateway, SQS, Step Functions, Cognito, SES) to create robust applications that scale automatically with business demand.",
        about_p2: "Beyond code, I am passionate about leading multidisciplinary teams under a culture of proactivity, agile methodologies (Scrum), and continuous innovation. My goal is to transform complex technical challenges into measurable competitive advantages.",
        about_languages: "Spanish (Native) | English (Limited Working / Technical)",
        pillar_cloud_title: "AWS Cloud Architecture",
        pillar_cloud_desc: "Serverless and resilient microservice design with Lambda, API Gateway, SQS, Step Functions, Cognito, and EC2.",
        pillar_back_title: "Backend Robustness",
        pillar_back_desc: "Expert mastery of PHP / Laravel, Node.js, and Python for high-performance APIs and financial logic.",
        pillar_front_title: "Dynamic Frontend",
        pillar_front_desc: "Creating intuitive, dynamic, and reactive UIs with Vue.js, modern JavaScript, and Flutter for mobile.",
        pillar_iot_title: "IoT & Real-Time",
        pillar_iot_desc: "Implementation of real-time communication protocols (MQTT) and integration with medical & industrial hardware.",
        tag_skills: "// Technical Domains",
        title_skills: "Tech Stack & Tooling",
        filter_all: "All",
        filter_cloud: "AWS & Cloud",
        filter_backend: "Backend",
        filter_frontend: "Frontend & Mobile",
        filter_devops: "DevOps & IoT",
        level_expert: "Expert",
        level_advanced: "Advanced",
        level_intermediate: "Intermediate",
        tag_impact: "// Success Stories",
        title_impact: "High Impact Achievements",
        case_badge_1: "AWS Serverless Architecture",
        case_1_title: "Serverless Support Management Transformation",
        case_1_desc: "Design and deployment of an event-driven serverless ecosystem on AWS to optimize customer support ticketing.",
        case_1_stat1: "Ticket backlog in 1 month",
        case_1_stat2: "Response efficiency boost",
        case_badge_2: "Fintech Platform",
        case_2_title: "Financial Loan Platform & AI Verification",
        case_2_desc: "Built a highly secure web platform for loan management at CrediMinuto, integrating AWS Rekognition for facial verification.",
        case_2_stat1: "KYC Automation",
        case_2_stat2: "Workflows via Google Sheets API",
        case_badge_3: "HealthTech & IoT",
        case_3_title: "Medical Management & IoT Connectivity",
        case_3_desc: "Real-time appointment and medical device sync (X-Ray, MRI, Ultrasound) via REST APIs and JSON protocols.",
        case_3_stat1: "SQL Response time cut",
        case_3_stat2: "Device sync speed",
        tag_exp: "// Work History",
        title_exp: "Professional Experience",
        exp1_b1: "Designed and implemented scalable, high-availability Serverless architectures following AWS Well-Architected Framework.",
        exp1_b2: "Integrated Serverless functions with diverse data sources and 3rd party APIs for patients and medical users.",
        exp1_b3: "Managed continuous deployment (CI/CD) pipelines with AWS tools, minimizing production friction.",
        exp1_b4: "Led technical optimization of serverless applications, balancing high performance and cost reduction.",
        exp_wortix_b1: "Built innovative software solutions leveraging a robust stack: Laravel, Vue.js, JavaScript, Node.js, and Serverless Framework.",
        exp_wortix_b2: "Designed and deployed AWS API Gateway and Lambda functions aimed at elevating end-user digital experience.",
        exp_wortix_b3: "Participated and implemented Continuous Integration & Deployment (CI/CD) pipelines with Bitbucket targeting AWS EC2 servers.",
        exp2_b1: "Led full-stack and mobile development using Laravel, Flutter, and Dart for hybrid cross-platform solutions.",
        exp2_b2: "Implemented CI/CD pipelines to Amazon EC2 instances with Bitbucket Pipelines, accelerating release cycles.",
        exp2_b3: "Designed strategic integrations with Google Calendar and Gmail APIs.",
        exp3_b1: "Developed fintech loan management platform in Laravel focused on security and critical financial data flow.",
        exp3_b2: "Successfully integrated AWS Rekognition for identity verification and image processing.",
        exp4_b1: "Key role in healthcare appointment system development. Reduced SQL query response time by 40%.",
        exp4_b2: "Successfully integrated medical equipment (X-Ray, MRI, Ultrasound) via REST APIs.",
        exp5_b1: "Principal web developer for 'Job Finder' platform (CakePHP/REST), increasing user signups by 25%.",
        exp5_b2: "Custom E-commerce platforms and real-time booking systems with SEO optimization (+40% traffic boost).",
        exp6_b1: "Designed Python/Bash automation scripts, cutting resolution time for technical tickets by 40%.",
        exp6_b2: "Implemented real-time monitoring infrastructure with Nagios & Zabbix.",
        tag_edu: "// Education & Certifications",
        title_edu: "Education & Credentials",
        edu_title: "Computer Engineering Degree",
        edu_desc: "Bachelor's degree in Computer Engineering with strong foundation in computer science, system architecture, and software engineering.",
        cert_1_title: "Career Essentials in Sustainable Tech",
        cert_1_issuer: "Issued by Microsoft & LinkedIn",
        cert_1_desc: "Official certification focused on sustainable software engineering practices, cloud energy efficiency, and green tech.",
        cert_2_title: "Sustainability as an Innovation Opportunity",
        cert_2_issuer: "Issued by LinkedIn",
        cert_2_desc: "Strategies for developing tech solutions aligned with resource optimization and enterprise process sustainability.",
        tag_contact: "// Let's Talk",
        title_contact: "Let's Build Something Great Together",
        contact_heading: "Have an opportunity or a technical challenge?",
        contact_subheading: "I am available to lead AWS Serverless architectures, Full Stack projects, and infrastructure optimization consulting.",
        label_location: "Location",
        form_name: "Full Name",
        form_email: "Email Address",
        form_subject: "Subject",
        form_message: "Message",
        form_send_btn: "Send Message",
        footer_copy: "© 2026 José D'lucas. Senior Full Stack & AWS Serverless Architect."
    }
};

let currentLang = localStorage.getItem('jdl_lang') || 'es';

function initI18n() {
    const langToggleBtn = document.getElementById('lang-toggle');
    const langEsBtn = document.querySelector('.lang-es');
    const langEnBtn = document.querySelector('.lang-en');

    updateLanguage(currentLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            localStorage.setItem('jdl_lang', currentLang);
            updateLanguage(currentLang);
        });
    }

    function updateLanguage(lang) {
        document.documentElement.lang = lang;
        
        // Update active class on toggle button
        if (langEsBtn && langEnBtn) {
            if (lang === 'es') {
                langEsBtn.classList.add('active');
                langEnBtn.classList.remove('active');
            } else {
                langEnBtn.classList.add('active');
                langEsBtn.classList.remove('active');
            }
        }

        // Translate all data-i18n elements
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // Re-trigger typing animation with language role
        if (window.resetTypingEffect) {
            window.resetTypingEffect(lang);
        }
    }
}

/* ==========================================================================
   3. Typing Effect Component
   ========================================================================== */
function initTypingEffect() {
    const typingElement = document.getElementById('typing-element');
    if (!typingElement) return;

    const roles = {
        es: [
            "Senior Full Stack Developer",
            "Serverless Architect (AWS)",
            "Especialista en Laravel & Vue.js",
            "Experto en Microservicios & IoT"
        ],
        en: [
            "Senior Full Stack Developer",
            "Serverless Architect (AWS)",
            "Laravel & Vue.js Specialist",
            "Microservices & IoT Expert"
        ]
    };

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 90;
    let timerId = null;

    function type() {
        const currentRoles = roles[currentLang] || roles.es;
        const currentRole = currentRoles[roleIndex % currentRoles.length];

        if (isDeleting) {
            typingElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 40;
        } else {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 90;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex++;
            typingSpeed = 500;
        }

        timerId = setTimeout(type, typingSpeed);
    }

    type();

    window.resetTypingEffect = (lang) => {
        if (timerId) clearTimeout(timerId);
        roleIndex = 0;
        charIndex = 0;
        isDeleting = false;
        type();
    };
}

/* ==========================================================================
   4. Navbar Scroll & Active Link Observer
   ========================================================================== */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ==========================================================================
   5. Technical Skills Category Filter
   ========================================================================== */
function initSkillsFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 200);
                }
            });
        });
    });
}

/* ==========================================================================
   6. Animated Metrics Counter
   ========================================================================== */
function initCounterAnimation() {
    const metricCards = document.querySelectorAll('.metric-number');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                metricCards.forEach(card => {
                    const targetStr = card.getAttribute('data-target');
                    const targetNum = parseInt(targetStr);
                    if (isNaN(targetNum)) return;

                    let count = 0;
                    const duration = 1500;
                    const stepTime = Math.abs(Math.floor(duration / targetNum));
                    
                    const timer = setInterval(() => {
                        count += 1;
                        if (targetStr.startsWith('+')) {
                            card.textContent = `+${count}`;
                        } else if (targetStr.startsWith('-')) {
                            card.textContent = `-${count}%`;
                        } else if (targetStr.endsWith('%')) {
                            card.textContent = `${count}%`;
                        } else {
                            card.textContent = count;
                        }

                        if (count >= Math.abs(targetNum)) {
                            card.textContent = targetStr;
                            clearInterval(timer);
                        }
                    }, stepTime || 30);
                });
            }
        });
    }, { threshold: 0.5 });

    const heroMetricsGrid = document.querySelector('.hero-metrics-grid');
    if (heroMetricsGrid) observer.observe(heroMetricsGrid);
}

/* ==========================================================================
   7. Contact Form & Copy Email Logic
   ========================================================================== */
function initContactForm() {
    const copyBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    const contactForm = document.getElementById('contact-form');

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const email = "jsdlcs266@gmail.com";
            navigator.clipboard.writeText(email).then(() => {
                showToast(currentLang === 'es' ? 'Email copiado al portapapeles' : 'Email copied to clipboard');
            });
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('form-submit-btn');
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            showToast(currentLang === 'es' ? '¡Mensaje enviado con éxito! Gracias por contactarme.' : 'Message sent successfully! Thanks for reaching out.');

            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 1000);
        });
    }

    function showToast(message) {
        if (!toast) return;
        toastMsg.textContent = message;
        toast.classList.remove('hidden');
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3500);
    }
}

/* ==========================================================================
   8. Mobile Navigation Drawer
   ========================================================================== */
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
            });
        });
    }
}
