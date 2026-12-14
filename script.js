document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initRevealAnimations();
    initProjectFilters();
    initProjectModal();
    initContactForm();
    initRiddle();
});

function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.main-nav');
    const links = [...document.querySelectorAll('.main-nav a')];

    if (!header || !toggle || !nav) return;

    toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
        });
    });

    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });

    const sections = links
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            links.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
            });
        });
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });

    sections.forEach(section => observer.observe(section));
}

function initScrollEffects() {
    const progress = document.querySelector('.scroll-progress span');
    if (!progress) return;

    window.addEventListener('scroll', () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
        progress.style.width = `${Math.min(100, ratio * 100)}%`;
    }, { passive: true });
}

function initRevealAnimations() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
        elements.forEach(element => element.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });

    elements.forEach(element => observer.observe(element));
}

function initProjectFilters() {
    const buttons = [...document.querySelectorAll('.filter-button')];
    const cards = [...document.querySelectorAll('.project-card')];
    if (!buttons.length || !cards.length) return;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            buttons.forEach(item => item.classList.toggle('active', item === button));
            cards.forEach(card => {
                card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
            });
        });
    });
}

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    const closeButton = modal?.querySelector('.project-modal-close');
    if (!modal || !closeButton) return;

    const projectDetails = {
        escape: {
            index: '01',
            summary: "Une application web ludique qui transforme une histoire d'escape game en expérience interactive.",
            objective: "Permettre aux joueurs de manipuler des cartes, résoudre des énigmes et débloquer des indices pour avancer.",
            context: "Projet réalisé en cours de formation avec HTML, CSS et JavaScript. L'accent est mis sur la logique de jeu, les interactions utilisateur et la progression narrative.",
            skills: ['C4', 'C6'],
            gallery: [
                {
                    src: 'Escape Game - Jeu.png',
                    alt: "Interface de jeu de l'application escape game"
                },
                {
                    src: 'Escape Game - Salle.png',
                    alt: "Salle de l'escape game avec les trois portes"
                }
            ]
        },
        calculatrice: {
            index: '02',
            summary: "Une calculatrice de bureau développée pour découvrir la programmation en C#.",
            objective: "Réaliser une interface claire permettant d'effectuer les opérations mathématiques de base.",
            context: "Projet d'apprentissage construit avec C# et Windows Forms. Il met en pratique la logique de programmation, les événements et la programmation orientée objet.",
            skills: ['C2', 'C4', 'C6']
        },
        colhoot: {
            index: '03',
            summary: "Une application de quiz inspirée de Kahoot pour créer et lancer des parties interactives.",
            objective: "Permettre à un animateur de proposer des questions et aux joueurs de répondre tout en suivant les scores.",
            context: "Application C# avec Windows Forms qui met en œuvre la gestion des quiz, des réponses, des participants et des résultats.",
            skills: ['C2', 'C4', 'C6']
        },
        gsb: {
            index: '04',
            summary: "Un gestionnaire d'ordonnances destiné à organiser les prescriptions et les suivis de patients.",
            objective: "Centraliser les informations médicales utiles et faciliter la gestion des ordonnances.",
            context: "Application C# avec Windows Forms réalisée autour de données médicales, d'interfaces simples et d'une gestion structurée des informations.",
            skills: ['C1', 'C4', 'C5', 'C6'],
            gallery: [
                {
                    src: 'GSB Ordonnances - Inscription.png',
                    alt: "Formulaire d'inscription de l'application GSB Ordonnances"
                }
            ]
        },
        'tier-list': {
            index: '06',
            summary: "Un site web permettant de créer, partager et jouer à des tier lists.",
            objective: "Offrir une interface ludique pour classer des éléments et comparer les choix des utilisateurs.",
            context: "Projet front-end réalisé en HTML, CSS et JavaScript, avec une attention particulière aux interactions, à la présentation des données et à l'expérience utilisateur.",
            skills: ['C2', 'C4', 'C5', 'C6']
        },
        qcm: {
            index: '05',
            summary: "Une plateforme de QCM en ligne pour créer, modifier et passer des questionnaires.",
            objective: "Permettre la gestion des quiz, des questions et des résultats en temps réel.",
            context: "Projet réalisé avec Django et Next.js afin de découvrir les technologies utilisées dans l'entreprise et relier une interface moderne à une logique applicative.",
            skills: ['C2', 'C3', 'C4']
        },
        applifrais: {
            index: '07',
            summary: "Une application web de gestion des notes de frais pour les visiteurs médicaux et les comptables.",
            objective: "Permettre aux visiteurs de créer et suivre leurs notes de frais, puis aux comptables de consulter et traiter les fiches.",
            context: "Projet web réalisé avec des interfaces distinctes selon les rôles. Les visiteurs peuvent saisir leurs frais, tandis que les comptables disposent d'une vue globale pour suivre les états, les montants et les fiches.",
            skills: ['C1', 'C2', 'C4', 'C5', 'C6'],
            gallery: [
                {
                    src: 'GSB AppliFrais - Comptable.png',
                    alt: "Vue comptable de GSB AppliFrais avec toutes les fiches"
                },
                {
                    src: 'GSB AppliFrais - Visiteur.png',
                    alt: "Vue visiteur de GSB AppliFrais avec les notes de frais"
                }
            ]
        }
    };

    const skillNames = {
        C1: 'Gérer le patrimoine informatique',
        C2: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
        C3: "Développer la présence en ligne de l'organisation",
        C4: 'Travailler en mode projet',
        C5: 'Mettre à disposition des utilisateurs un service informatique',
        C6: 'Organiser son développement professionnel'
    };

    let previousFocus = null;

    function openModal(card) {
        const details = projectDetails[card.dataset.projectId];
        if (!details) return;

        previousFocus = document.activeElement;
        document.getElementById('project-modal-index').textContent = `PROJET / ${details.index}`;
        document.getElementById('project-modal-title').textContent =
            card.querySelector('h3').innerText.replace(/\s+/g, ' ').trim();
        document.getElementById('project-modal-summary').textContent = details.summary;
        document.getElementById('project-modal-objective').textContent = details.objective;
        document.getElementById('project-modal-context').textContent = details.context;

        const gallery = document.getElementById('project-modal-gallery');
        const galleryImages = document.getElementById('project-modal-gallery-images');
        galleryImages.replaceChildren();
        const coverImage = card.querySelector('.project-visual img');
        const additionalImages = [...(details.gallery || [])];
        if (coverImage && !additionalImages.some(image => image.src === coverImage.getAttribute('src'))) {
            additionalImages.unshift({
                src: coverImage.getAttribute('src'),
                alt: coverImage.alt
            });
        }
        additionalImages.forEach(imageData => {
            const image = document.createElement('img');
            image.src = imageData.src;
            image.alt = imageData.alt;
            image.loading = 'lazy';
            galleryImages.appendChild(image);
        });
        gallery.hidden = !additionalImages.length;

        const techContainer = document.getElementById('project-modal-techs');
        techContainer.replaceChildren();
        card.querySelector('.project-overline').textContent.split('·').forEach(item => {
            const tech = document.createElement('span');
            tech.className = 'modal-tech';
            tech.textContent = item.trim();
            techContainer.appendChild(tech);
        });

        const skillsContainer = document.getElementById('project-modal-skills');
        skillsContainer.replaceChildren();
        details.skills.forEach(code => {
            const skill = document.createElement('div');
            skill.className = 'modal-skill';
            const codeElement = document.createElement('strong');
            codeElement.textContent = code;
            const nameElement = document.createElement('span');
            nameElement.textContent = skillNames[code];
            skill.append(codeElement, nameElement);
            skillsContainer.appendChild(skill);
        });

        const linksContainer = document.getElementById('project-modal-links');
        linksContainer.replaceChildren();
        const links = {
            escape: [
                ['Voir le code', 'https://github.com/axelbuiron-jpg/Unlock'],
                ['Voir la démo', 'https://unlock-umber.vercel.app/']
            ],
            calculatrice: [
                ['Voir le code', 'https://github.com/axelbuiron-jpg/Calculatrice']
            ],
            colhoot: [
                ['Voir le code', 'https://github.com/axelbuiron-jpg/Colhoot']
            ],
            gsb: [
                ['Voir le code', 'https://github.com/axelbuiron-jpg/GSB']
            ],
            'tier-list': [
                ['Voir le code', 'https://github.com/axelbuiron-jpg/Tier_list'],
                ['Voir la démo', 'https://tier-list-rosy.vercel.app/']
            ],
            qcm: [],
            applifrais: [
                ['Voir la démo', 'https://gsb-applifrais.vercel.app/login']
            ]
        };

        links[card.dataset.projectId].forEach(([label, href]) => {
            const link = document.createElement('a');
            link.href = href;
            link.target = '_blank';
            link.rel = 'noopener';
            link.innerHTML = `${label} <span>↗</span>`;
            linksContainer.appendChild(link);
        });
        linksContainer.hidden = linksContainer.children.length === 0;

        modal.showModal();
        document.body.classList.add('modal-open');
    }

    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => openModal(card));
        card.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openModal(card);
            }
        });
    });

    closeButton.addEventListener('click', () => modal.close());
    modal.addEventListener('click', event => {
        if (event.target === modal) modal.close();
    });
    modal.addEventListener('close', () => {
        document.body.classList.remove('modal-open');
        previousFocus?.focus();
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(form);
        const name = String(data.get('name')).trim();
        const email = String(data.get('email')).trim();
        const message = String(data.get('message')).trim();

        if (!name || !email || !message) return;

        const subject = encodeURIComponent(`Portfolio — message de ${name}`);
        const body = encodeURIComponent(`Nom : ${name}\nE-mail : ${email}\n\n${message}`);
        window.location.href = `mailto:axel.buiron@gmail.com?subject=${subject}&body=${body}`;
    });
}

function initRiddle() {
    const title = document.querySelector('.hero-title');
    const modal = document.getElementById('riddle-modal');
    const input = document.getElementById('riddle-answer');
    const submit = document.getElementById('riddle-submit');
    const close = document.getElementById('riddle-close');
    const feedback = document.getElementById('riddle-feedback');
    if (!title || !modal || !input || !submit || !close || !feedback) return;

    let clicks = 0;
    let timer;

    title.style.cursor = 'pointer';
    title.addEventListener('click', () => {
        clicks++;
        clearTimeout(timer);
        timer = setTimeout(() => { clicks = 0; }, 1800);
        if (clicks === 5) {
            clicks = 0;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            setTimeout(() => input.focus(), 100);
        }
    });

    function closeModal() {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        feedback.textContent = '';
        input.value = '';
    }

    function checkAnswer() {
        const answer = input.value.toLowerCase().trim();
        const valid = ['pratique', "l'entraînement", 'entrainement', 'discipline', 'régularité', 'regularite'];
        if (valid.some(word => answer.includes(word))) {
            feedback.textContent = 'Bravo — la pratique est la clé.';
            setTimeout(closeModal, 900);
        } else {
            feedback.textContent = 'Pas tout à fait. Pense à ce qui rend un codeur meilleur.';
        }
    }

    submit.addEventListener('click', checkAnswer);
    close.addEventListener('click', closeModal);
    input.addEventListener('keydown', event => {
        if (event.key === 'Enter') checkAnswer();
        if (event.key === 'Escape') closeModal();
    });
    modal.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });
}
