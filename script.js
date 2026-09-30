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
        hero_status: "Disponible para roles Senior, Cloud Architect & AI Solutions",
        hero_greeting: "Hola, soy",
        hero_role_prefix: "Especialista en",
        hero_bio: "Cloud & AI Solutions Architect y Desarrollador Full Stack Senior con más de 12 años de trayectoria construyendo plataformas de alto rendimiento. Especializado en orquestación de AI Agents, RAG, arquitecturas Event-Driven en AWS Serverless (Lambda, API Gateway, SQS, Step Functions) y desarrollo robusto con Laravel, Node.js y Vue.js, optimizando la operatividad empresarial hasta en un 35%.",
        btn_view_work: "Ver Trayectoria",
        btn_contact_me: "Contactar Ahora",
        metric_years: "Años de Experiencia",
        metric_backlog: "Reducción Backlog",
        metric_efficiency: "Eficiencia en Respuestas",
        metric_ops: "Optimización Operativa",
        tag_about: "// Perfil Profesional",
        title_about: "Arquitectura Resiliente, Cloud & AI",
        about_heading: "Extracto & Visión Técnica",
        about_p1: "Mi enfoque combina el desarrollo de software de vanguardia con la arquitectura de infraestructura eficiente y la inteligencia artificial aplicada. Me especializo en la construcción de ecosistemas Cloud-Native y Serverless utilizando AWS (Lambda, API Gateway, SQS, Step Functions, Cognito, SES, S3) y la orquestación de AI Agents y arquitecturas RAG para crear aplicaciones robustas que escalan automáticamente según la demanda del negocio.",
        about_p2: "Más allá del código, me apasiona liderar equipos multidisciplinarios bajo una cultura de proactividad, metodologías ágiles (Scrum) e innovación continua. Mi objetivo es transformar desafíos técnicos complejos y procesos no estructurados en ventajas competitivas medibles que impulsen el crecimiento de la organización.",
        about_languages: "Español (Nativo o Bilingüe) | Inglés (Competencia Profesional Limitada)",
        pillar_cloud_title: "Arquitectura Cloud & AI",
        pillar_cloud_desc: "Diseño serverless, orquestación de AI Agents y pipelines RAG con Lambda, SQS, S3, Step Functions y Cognito.",
        pillar_back_title: "Backend Robustness",
        pillar_back_desc: "Dominio experto en Laravel (Reverb / Sanctum), Node.js, Python, SQL Server (T-SQL) y FastAPI para APIs y flujos transaccionales de alta concurrencia.",
        pillar_front_title: "Frontend & Mobile Dinámico",
        pillar_front_desc: "Creación de interfaces web y móviles reactivas de alto rendimiento con Vue 3, React, Astro, Ionic, Capacitor y Flutter.",
        pillar_iot_title: "IoT & Event-Driven",
        pillar_iot_desc: "Implementación de protocolos en tiempo real (MQTT), flujos dirigidos por eventos e integración con hardware médico e industrial.",
        tag_skills: "// Dominios Técnicos",
        title_skills: "Stack Tecnológico & Herramientas",
        filter_all: "Todos",
        filter_ai: "AI Agents & RAG",
        filter_cloud: "AWS & Cloud",
        filter_backend: "Backend",
        filter_frontend: "Frontend & Mobile",
        filter_devops: "DevOps & IoT",
        level_expert: "Experto",
        level_advanced: "Avanzado",
        level_intermediate: "Intermedio",
        tag_impact: "// Casos de Éxito",
        title_impact: "Logros Destacados de Alto Impacto",
        case_badge_ai: "AI Agents & Cloud Architecture",
        case_ai_title: "Orquestación de AI Agents y Pipelines RAG en Cloud",
        case_ai_desc: "Diseño de infraestructura serverless (Lambda, SQS, S3) para agentes autónomos y pipelines de conocimiento enriquecido (RAG) que analizan contratos, normativas y manuales técnicos, transformando requerimientos no estructurados en reglas automatizadas para la nube.",
        case_ai_stat1: "Flujos de negocio autónomos",
        case_ai_stat2: "Extracción y reglas en nube",
        case_badge_1: "Arquitectura Serverless AWS",
        case_1_title: "Transformación Serverless de Gestión de Soporte",
        case_1_desc: "Diseño y despliegue de un ecosistema serverless event-driven en AWS para optimización del sistema de tickets de soporte al cliente.",
        case_1_stat1: "Backlog de tickets en 1 mes",
        case_1_stat2: "Eficiencia en respuesta",
        case_badge_2: "Plataforma Fintech & IA",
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
        exp1_b1: "Orquestación de AI Agents y Arquitecturas Event-Driven en Cloud: Diseñé la arquitectura de soporte para agentes autónomos combinando servicios serverless de AWS (Lambda, SQS, S3) con frameworks modernos de orquestación, logrando pipelines asíncronos y resilientes que reaccionan a eventos del sistema y ejecutan flujos de negocio sin fricción humana.",
        exp1_b2: "Procesamiento Inteligente de Documentos y Contexto Empresarial (RAG): Implementé arquitecturas de conocimiento enriquecido donde los agentes de IA analizan, clasifican y extraen parámetros operativos desde contratos, manuales técnicos y normativas regulatorias, traduciendo requerimientos no estructurados en reglas automatizadas para la nube.",
        exp1_b3: "Diseño e Implementación de Arquitecturas Cloud: Diseñé e implementé arquitecturas Serverless escalables y de alta disponibilidad siguiendo los mejores patrones de la industria (AWS Well-Architected Framework), asegurando sistemas robustos preparados para el crecimiento.",
        exp1_b4: "Integración y Ecosistemas de Datos: Integré con éxito funciones serverless con diversas fuentes de datos y aplicaciones externas, optimizando el flujo de información y mejorando la experiencia digital tanto de usuarios profesionales como de pacientes.",
        exp1_b5: "Despliegue y Ciclo de Vida (CI/CD): Gestioné el despliegue y las pruebas de aplicaciones serverless utilizando el stack de herramientas de AWS, garantizando ciclos de entrega rápidos, seguros y con mínima fricción en entornos de producción.",
        exp1_b6: "Optimización de Rendimiento y Costos: Lideré la optimización técnica de las aplicaciones serverless, logrando un equilibrio entre alto rendimiento y reducción de costos operativos, impactando directamente en la rentabilidad y eficiencia de la infraestructura.",
        exp_techno_laravel_b1: "Desarrollo de Software de Alto Impacto: Apliqué habilidades técnicas para crear soluciones innovadoras utilizando un stack robusto: Laravel, Vue.js, JavaScript, Node.js y Serverless Framework. Diseñé y desplegué arquitecturas basadas en AWS API Gateway y Lambda functions.",
        exp_techno_laravel_b2: "Integración y Despliegue Continuo (CI/CD): Lideré y participé en la implementación de flujos de CI/CD utilizando Bitbucket hacia instancias Amazon EC2, agilizando los ciclos de lanzamiento y reduciendo incidencias en producción.",
        exp_techno_laravel_b3: "Colaboración Estratégica, Liderazgo y Adaptabilidad: Trabajo en entornos de alto rendimiento bajo metodologías ágiles (Scrum), comunicación técnica efectiva y rápida resolución de bloqueos técnicos complejos para garantizar la continuidad del negocio.",
        exp2_b1: "Liderazgo en el desarrollo de aplicaciones personalizadas de alta calidad con stack Laravel, JavaScript, Flutter y Dart, creando soluciones híbridas (web y móvil) robustas.",
        exp2_b2: "Implementación de mejores prácticas de ingeniería de software (pruebas unitarias, CI/CD) e infraestructura con servidores Amazon EC2.",
        exp2_b3: "Diseño de integraciones estratégicas y automatizadas con Google Calendar y Gmail API.",
        exp3_b1: "Desarrollo en Laravel y PHP de plataforma web fintech para gestión de préstamos, optimizada para manejar flujos críticos y seguros de datos financieros.",
        exp3_b2: "Integración de AWS Rekognition para verificación de identidad y procesamiento de imágenes, y automatización de flujos con Google Sheets API bajo marco Scrum.",
        exp4_b1: "Papel clave en sistema integral de gestión de citas y servicios sanitarios (PHP, JavaScript, CSS3). Reducción del 40% en tiempo de respuesta del sistema con caché y optimización SQL.",
        exp4_b2: "Integración exitosa de equipos médicos de diagnóstico (Rayos X, resonancia magnética y ultrasonidos) con el sistema a través de API REST y JSON.",
        exp5_b1: "Desarrollador web principal en plataforma 'Job Finder' (CakePHP, JavaScript, CSS3, REST APIs): reducción de 30% en tiempos de carga y aumento de 25% en registros.",
        exp5_b2: "Desarrollo y optimización en Gubernatti Marketing Group de e-commerce y reservas (+40% tráfico SEO, +25% conversión móvil) y reducción de tiempos de respuesta en Laravel en 35%.",
        exp6_b1: "Diseño y desarrollo de sistemas ERP a medida (+30% eficiencia operativa), migración legacy a Laravel/Vue.js y soporte a SaaS de +10,000 usuarios en SibciGuarico.",
        exp6_b2: "Scripts automatizados en Python y Bash (-40% tiempo de resolución de incidencias), monitoreo en tiempo real con Nagios y Zabbix y soporte de servidores en el Ministerio de Educación.",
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
        contact_subheading: "Estoy disponible para liderar arquitecturas Serverless en AWS, proyectos de IA / AI Agents y plataformas Full Stack de alto impacto.",
        label_location: "Ubicación",
        form_name: "Nombre Completo",
        form_email: "Correo Electrónico",
        form_subject: "Asunto",
        form_message: "Mensaje",
        form_send_btn: "Enviar Mensaje",
        footer_copy: "© 2026 José D'lucas. Cloud & AI Solutions Architect | Senior Full Stack Engineer."
    },
    en: {
        nav_home: "Home",
        nav_about: "About Me",
        nav_skills: "Skills",
        nav_exp: "Experience",
        nav_impact: "Impact",
        nav_contact: "Contact",
        btn_hire: "Hire Me",
        hero_status: "Available for Senior, Cloud Architect & AI Solutions Roles",
        hero_greeting: "Hello, I am",
        hero_role_prefix: "Specializing in",
        hero_bio: "Cloud & AI Solutions Architect & Senior Full Stack Engineer with 12+ years of track record building high-performance platforms. Specialized in AI Agents orchestration, RAG, Event-Driven AWS Serverless architectures (Lambda, API Gateway, SQS, Step Functions), and robust development with Laravel, Node.js, and Vue.js, optimizing business operations up to 35%.",
        btn_view_work: "View Work",
        btn_contact_me: "Get in Touch",
        metric_years: "Years of Experience",
        metric_backlog: "Backlog Reduction",
        metric_efficiency: "Response Efficiency",
        metric_ops: "Operational Efficiency",
        tag_about: "// Professional Profile",
        title_about: "Resilient Architecture, Cloud & AI",
        about_heading: "Summary & Technical Vision",
        about_p1: "My approach combines cutting-edge software development with efficient infrastructure architecture and applied AI. I specialize in building Cloud-Native and Serverless ecosystems using AWS (Lambda, API Gateway, SQS, Step Functions, Cognito, SES, S3) alongside AI Agents orchestration and RAG architectures to create robust applications that scale automatically with business demand.",
        about_p2: "Beyond code, I am passionate about leading multidisciplinary teams under a culture of proactivity, agile methodologies (Scrum), and continuous innovation. My goal is to transform complex technical challenges and unstructured processes into measurable competitive advantages that drive organization growth.",
        about_languages: "Spanish (Native or Bilingual) | English (Limited Working Proficiency)",
        pillar_cloud_title: "AWS Cloud & AI Architecture",
        pillar_cloud_desc: "Serverless solutions design, AI Agents orchestration, and RAG pipelines with Lambda, SQS, S3, Step Functions, and Cognito.",
        pillar_back_title: "Backend Robustness",
        pillar_back_desc: "Expert mastery of Laravel (Reverb / Sanctum), Node.js, Python, SQL Server (T-SQL), and FastAPI for high-concurrency transactional APIs.",
        pillar_front_title: "Dynamic Frontend & Mobile",
        pillar_front_desc: "Creating high-performance, reactive web and mobile UIs with Vue 3, React, Astro, Ionic, Capacitor, and Flutter.",
        pillar_iot_title: "IoT & Event-Driven",
        pillar_iot_desc: "Implementation of real-time communication protocols (MQTT), event-driven architectures, and medical/industrial hardware synchronization.",
        tag_skills: "// Technical Domains",
        title_skills: "Tech Stack & Tooling",
        filter_all: "All",
        filter_ai: "AI Agents & RAG",
        filter_cloud: "AWS & Cloud",
        filter_backend: "Backend",
        filter_frontend: "Frontend & Mobile",
        filter_devops: "DevOps & IoT",
        level_expert: "Expert",
        level_advanced: "Advanced",
        level_intermediate: "Intermediate",
        tag_impact: "// Success Stories",
        title_impact: "High Impact Achievements",
        case_badge_ai: "AI Agents & Cloud Architecture",
        case_ai_title: "AI Agents Orchestration & Cloud RAG Pipelines",
        case_ai_desc: "Designed serverless infrastructure (Lambda, SQS, S3) for autonomous agents and enriched knowledge retrieval pipelines (RAG) that analyze contracts, technical manuals, and regulatory policies into automated cloud rules.",
        case_ai_stat1: "Autonomous business workflows",
        case_ai_stat2: "Cloud rules from unstr. data",
        case_badge_1: "AWS Serverless Architecture",
        case_1_title: "Serverless Support Management Transformation",
        case_1_desc: "Design and deployment of an event-driven serverless ecosystem on AWS to optimize customer support ticketing.",
        case_1_stat1: "Ticket backlog in 1 month",
        case_1_stat2: "Response efficiency boost",
        case_badge_2: "Fintech Platform & AI",
        case_2_title: "Financial Loan Platform & AI Verification",
        case_2_desc: "Built a highly secure web platform for loan management at CrediMinuto, integrating AWS Rekognition for facial verification and automated workflows.",
        case_2_stat1: "KYC Automation",
        case_2_stat2: "Workflows via Google Sheets API",
        case_badge_3: "HealthTech & IoT",
        case_3_title: "Medical Management & IoT Connectivity",
        case_3_desc: "Real-time appointment and medical device sync (X-Ray, MRI, Ultrasound) via REST APIs and JSON protocols.",
        case_3_stat1: "SQL Response time cut",
        case_3_stat2: "Device sync speed",
        tag_exp: "// Work History",
        title_exp: "Professional Experience",
        exp1_b1: "AI Agents Orchestration & Event-Driven Cloud Architectures: Architected support pipelines for autonomous agents combining AWS serverless services (Lambda, SQS, S3) with modern orchestration frameworks, achieving asynchronous, resilient workflows without human friction.",
        exp1_b2: "Intelligent Document Processing & Enterprise Context (RAG): Implemented enriched retrieval architectures where AI agents analyze, classify, and extract operational parameters from contracts, manuals, and regulations into automated cloud rules.",
        exp1_b3: "Cloud Architecture Design & Implementation: Designed and deployed scalable, high-availability Serverless architectures following the AWS Well-Architected Framework, ensuring robust systems ready for growth.",
        exp1_b4: "Data Ecosystems & Integration: Successfully integrated serverless functions with diverse data sources and external applications, optimizing data flow and enhancing digital experience for both users and patients.",
        exp1_b5: "CI/CD & Lifecycle Management: Managed automated testing and deployment pipelines using the AWS toolchain, ensuring rapid, secure delivery cycles with minimal friction in production.",
        exp1_b6: "Performance & Cost Optimization: Led technical optimization of serverless applications, striking the balance between high performance and cloud cost reduction, directly impacting company profitability.",
        exp_techno_laravel_b1: "High-Impact Software Development: Built innovative solutions leveraging a robust stack (Laravel, Vue.js, JavaScript, Node.js, Serverless Framework) with AWS API Gateway and Lambda functions.",
        exp_techno_laravel_b2: "Continuous Integration & Deployment (CI/CD): Spearheaded Bitbucket CI/CD pipelines targeting Amazon EC2 instances, streamlining releases and reducing production errors.",
        exp_techno_laravel_b3: "Strategic Collaboration & Leadership: Worked in high-performance agile environments (Scrum), communicating technical vision and solving complex blockers to guarantee business continuity.",
        exp2_b1: "Led development of custom high-quality hybrid applications (web and mobile) using Laravel, JavaScript, Flutter, and Dart.",
        exp2_b2: "Implemented software engineering best practices including unit testing and continuous integration/deployment (CI/CD) to Amazon EC2 instances.",
        exp2_b3: "Designed strategic automation integrations with Google Calendar API and Gmail API.",
        exp3_b1: "Developed fintech web loan management platform in Laravel and PHP, architected for high security and mission-critical financial data.",
        exp3_b2: "Successfully integrated AWS Rekognition for identity verification and image processing, plus workflow automation via Google Sheets API under Scrum.",
        exp4_b1: "Key role in healthcare appointment system development (PHP, JavaScript, CSS3). Reduced system SQL query response time by 40% using caching and query optimization.",
        exp4_b2: "Integrated diagnostic medical equipment (X-Ray, MRI, Ultrasound) with the system via REST APIs and JSON protocols.",
        exp5_b1: "Principal web developer for 'Job Finder' platform (CakePHP, JavaScript, CSS3, REST APIs): achieved 30% page load reduction and 25% increase in user signups.",
        exp5_b2: "Developed and maintained custom e-commerce and booking platforms at Gubernatti Marketing Group (+40% SEO traffic, +25% mobile conversion), reducing Laravel response times by 35%.",
        exp6_b1: "Engineered custom ERP systems (+30% operational efficiency), migrated legacy apps to Laravel/Vue.js, and supported SaaS network with 10,000+ monthly users at SibciGuarico.",
        exp6_b2: "Engineered Python/Bash automation scripts (-40% incident resolution time), implemented real-time monitoring with Nagios & Zabbix, and managed server infrastructure at the Ministry of Education.",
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
        contact_subheading: "I am available to lead AWS Serverless architectures, AI / AI Agents projects, and high-impact Full Stack platforms.",
        label_location: "Location",
        form_name: "Full Name",
        form_email: "Email Address",
        form_subject: "Subject",
        form_message: "Message",
        form_send_btn: "Send Message",
        footer_copy: "© 2026 José D'lucas. Cloud & AI Solutions Architect | Senior Full Stack Engineer."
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
            "Cloud & AI Solutions Architect",
            "Senior Full Stack Engineer",
            "Especialista en AI Agents & RAG",
            "Serverless Architect (AWS)",
            "Especialista en Laravel & Vue.js"
        ],
        en: [
            "Cloud & AI Solutions Architect",
            "Senior Full Stack Engineer",
            "AI Agents & RAG Specialist",
            "Serverless Architect (AWS)",
            "Laravel & Vue.js Specialist"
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
                const categories = (card.getAttribute('data-category') || '').split(' ');
                if (filter === 'all' || categories.includes(filter)) {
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
