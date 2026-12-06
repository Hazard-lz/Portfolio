document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // EFEITO DE DIGITAÇÃO DINÂMICA (TYPING EFFECT)
    // ==========================================================================
    const textElement = document.querySelector('.typing-text');
    const words = [
        'Desenvolvimento Full Stack',
        'Python & Automação',
        'PHP, MVC & Bancos de Dados',
        'Iniciação Tecnológica FAPESP',
        'Análise e Desenv. Sistemas'
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        if (!textElement) return;

        const currentWord = words[wordIndex];
        const currentText = currentWord.substring(0, charIndex);
        textElement.textContent = currentText;

        if (!isDeleting && charIndex < currentWord.length) {
            charIndex++;
            setTimeout(typeEffect, 80);
        } else if (isDeleting && charIndex > 0) {
            charIndex--;
            setTimeout(typeEffect, 40);
        } else {
            isDeleting = !isDeleting;
            if (!isDeleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
            setTimeout(typeEffect, isDeleting ? 2500 : 800);
        }
    }

    typeEffect();

    // ==========================================================================
    // MENU RESPONSIVO MOBILE (COM ACESSIBILIDADE)
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    function setMenuState(isOpen) {
        if (!menuToggle || !navbar) return;
        menuToggle.classList.toggle('active', isOpen);
        navbar.classList.toggle('active', isOpen);
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    }

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            const isOpen = !navbar.classList.contains('active');
            setMenuState(isOpen);
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                setMenuState(false);
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navbar.classList.contains('active')) {
                setMenuState(false);
                menuToggle.focus();
            }
        });
    }

    // ==========================================================================
    // CABEÇALHO FIXO COM COMPACTAÇÃO (STICKY HEADER)
    // ==========================================================================
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('sticky');
            } else {
                header.classList.remove('sticky');
            }
        }
    });

    // ==========================================================================
    // ANIMAR ELEMENTOS CONFORME O SCROLL (SCROLL REVEAL)
    // ==========================================================================
    const revealElements = document.querySelectorAll('.section-reveal');

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.classList.add('active');
    }

    // ==========================================================================
    // DESTAQUE AUTOMÁTICO DE LINKS DA NAVBAR (ACTIVE NAV LINK)
    // ==========================================================================
    const sections = document.querySelectorAll('section');

    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -40% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    const href = link.getAttribute('href').replace('#', '');
                    if (href === sectionId) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => {
        navObserver.observe(section);
    });

    // ==========================================================================
    // FILTROS DA SEÇÃO DE PROJETOS
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.portfolio-card');

    if (filterButtons.length > 0 && projectCards.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const selectedFilter = btn.dataset.filter;

                filterButtons.forEach(otherBtn => {
                    const isActive = otherBtn === btn;
                    otherBtn.classList.toggle('active', isActive);
                    otherBtn.setAttribute('aria-pressed', String(isActive));
                });

                projectCards.forEach(card => {
                    const matches = selectedFilter === 'all' || card.dataset.category === selectedFilter;
                    card.classList.toggle('is-hidden', !matches);
                });
            });
        });
    }

    // ==========================================================================
    // HELPER CENTRALIZADO DE TOAST
    // ==========================================================================
    const toast = document.getElementById('toast');
    const toastClose = document.getElementById('toast-close');
    const toastIcon = toast ? toast.querySelector('.toast-icon') : null;
    const toastTitle = toast ? toast.querySelector('.toast-message h4') : null;
    const toastDesc = toast ? toast.querySelector('.toast-message p') : null;
    let toastTimeout;

    function showToast({ type = 'success', icon = 'fas fa-check-circle', title, message, duration = 5000 }) {
        if (!toast || !toastIcon || !toastTitle || !toastDesc) return;

        clearTimeout(toastTimeout);
        toast.classList.remove('toast-success', 'toast-info', 'toast-error');
        toast.classList.add(`toast-${type}`);

        toastIcon.className = `${icon} toast-icon`;
        toastTitle.textContent = title;
        toastDesc.textContent = message;

        toast.classList.add('show');

        toastTimeout = setTimeout(() => {
            toast.classList.remove('show');
        }, duration);
    }

    if (toast && toastClose) {
        toastClose.addEventListener('click', () => {
            toast.classList.remove('show');
            clearTimeout(toastTimeout);
        });
    }

    // ==========================================================================
    // FORMULÁRIO DE CONTATO FUNCIONAL (EMAILJS)
    // ==========================================================================
    const EMAILJS_PUBLIC_KEY = 'zTahZC9jxWvLfIaaj';
    const EMAILJS_SERVICE_ID = 'service_ilji7rx';
    const EMAILJS_TEMPLATE_ID = 'template_dl17ocy';

    if (typeof emailjs !== 'undefined') {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY,
            blockHeadless: true,
            limitRate: {
                id: 'portfolio-contact',
                throttle: 10000
            }
        });
    }

    function formatBrasiliaDateTime(date = new Date()) {
        const parts = new Intl.DateTimeFormat('pt-BR', {
            timeZone: 'America/Sao_Paulo',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        }).formatToParts(date);

        const getPart = (type) => {
            const found = parts.find(p => p.type === type);
            return found ? found.value : '';
        };

        return `${getPart('day')}/${getPart('month')}/${getPart('year')} às ${getPart('hour')}:${getPart('minute')}`;
    }

    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && submitBtn) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const honeyInput = contactForm.querySelector('input[name="_honey"]');
            if (honeyInput && honeyInput.value.trim() !== '') {
                return;
            }

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            try {
                if (typeof emailjs === 'undefined') {
                    throw new Error('SDK do EmailJS não carregado.');
                }

                await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                    name,
                    email,
                    phone: phone || 'Não informado',
                    subject,
                    message,
                    sent_at: formatBrasiliaDateTime()
                });

                showToast({
                    type: 'success',
                    icon: 'fas fa-check-circle',
                    title: 'Mensagem Enviada!',
                    message: 'Obrigado pelo contato. Retornarei o mais breve possível.'
                });
                contactForm.reset();
            } catch (err) {
                console.error('Erro ao enviar formulário:', err);
                const isRateLimited = err && err.status === 429;
                showToast({
                    type: 'error',
                    icon: 'fas fa-exclamation-circle',
                    title: 'Erro ao Enviar',
                    message: isRateLimited
                        ? 'Aguarde alguns segundos antes de enviar outra mensagem.'
                        : 'Não foi possível enviar agora. Tente pelo e-mail leogb1200@gmail.com ou WhatsApp.',
                    duration: 6000
                });
            } finally {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        });
    }

    // ==========================================================================
    // COPIAR E-MAIL AO CLICAR E MOSTRAR NOTIFICAÇÃO (TOAST)
    // ==========================================================================
    const emailCopyLinks = document.querySelectorAll('.email-copy');
    const emailAddress = 'leogb1200@gmail.com';

    emailCopyLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            if (!navigator.clipboard || !navigator.clipboard.writeText) {
                showToast({
                    type: 'info',
                    icon: 'fas fa-envelope',
                    title: 'E-mail de Contato',
                    message: `Envie sua mensagem para ${emailAddress}.`,
                    duration: 5000
                });
                return;
            }

            navigator.clipboard.writeText(emailAddress).then(() => {
                showToast({
                    type: 'info',
                    icon: 'fas fa-copy',
                    title: 'E-mail Copiado!',
                    message: `O endereço ${emailAddress} foi copiado para a área de transferência.`,
                    duration: 4000
                });
            }).catch(err => {
                console.error('Erro ao copiar e-mail:', err);
                showToast({
                    type: 'info',
                    icon: 'fas fa-envelope',
                    title: 'E-mail de Contato',
                    message: `Copie manualmente: ${emailAddress}.`,
                    duration: 5000
                });
            });
        });
    });
});
