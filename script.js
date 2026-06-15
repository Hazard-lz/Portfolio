document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // EFEITO DE DIGITAÇÃO DINÂMICA (TYPING EFFECT)
    // ==========================================================================
    const textElement = document.querySelector('.typing-text');
    const words = [
        'Análise e Desenv. Sistemas', 
        'ADS na FATEC', 
        'Java & Programação OO', 
        'PHP & Bancos de Dados', 
        'Desenvolvimento Full Stack'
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
            setTimeout(typeEffect, isDeleting ? 2500 : 800); // Pausa maior ao terminar de digitar a palavra
        }
    }

    typeEffect();

    // ==========================================================================
    // MENU RESPONSIVO MOBILE
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navbar) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navbar.classList.toggle('active');
        });

        // Fechar menu mobile ao clicar em qualquer link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navbar.classList.remove('active');
            });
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
        threshold: 0.1 // Ativa quando 10% da seção estiver na tela
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Mantém o observer ativo para o efeito re-animar ou unobserve para rodar uma única vez
                // revealObserver.unobserve(entry.target); 
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Revela a seção home imediatamente ao carregar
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
        rootMargin: '-30% 0px -40% 0px', // Foco no centro do viewport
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
    // FORMULÁRIO DE CONTATO (SIMULAÇÃO E POPUP TOAST)
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const toast = document.getElementById('toast');
    const toastClose = document.getElementById('toast-close');
    let toastTimeout;

    if (contactForm && submitBtn && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Ativa o estado loading no botão
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;

            // Simula envio para um servidor (tempo de 1.5s)
            setTimeout(() => {
                // Desativa o loading
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;

                // Mostra a notificação (Toast)
                toast.classList.add('show');

                // Limpa os campos do formulário
                contactForm.reset();

                // Limpa timer anterior se houver
                clearTimeout(toastTimeout);

                // Oculta o Toast após 5 segundos
                toastTimeout = setTimeout(() => {
                    toast.classList.remove('show');
                }, 5000);

            }, 1500);
        });

        // Fechar Toast manualmente
        if (toastClose) {
            toastClose.addEventListener('click', () => {
                toast.classList.remove('show');
                clearTimeout(toastTimeout);
            });
        }

        // ==========================================================================
        // COPIAR E-MAIL AO CLICAR E MOSTRAR NOTIFICAÇÃO (TOAST)
        // ==========================================================================
        const emailCopyLinks = document.querySelectorAll('.email-copy');
        const toastIcon = toast.querySelector('.toast-icon');
        const toastTitle = toast.querySelector('.toast-message h4');
        const toastDesc = toast.querySelector('.toast-message p');

        emailCopyLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault(); // Impede o cliente de email de abrir automaticamente

                const emailAddress = 'leogb1200@gmail.com';
                navigator.clipboard.writeText(emailAddress).then(() => {
                    // Configura o Toast para o estado de "Copiado"
                    toastIcon.className = 'fas fa-copy toast-icon';
                    toastIcon.style.color = '#6366f1'; // Cor azul/índigo de destaque
                    toastTitle.textContent = 'E-mail Copiado!';
                    toastDesc.textContent = `O endereço ${emailAddress} foi copiado para a área de transferência.`;

                    // Mostra o Toast
                    toast.classList.add('show');

                    // Reseta timers ativos
                    clearTimeout(toastTimeout);

                    // Oculta após 4 segundos e reseta o Toast para a configuração padrão (contato)
                    toastTimeout = setTimeout(() => {
                        toast.classList.remove('show');

                        setTimeout(() => {
                            toastIcon.className = 'fas fa-check-circle toast-icon';
                            toastIcon.style.color = '';
                            toastTitle.textContent = 'Mensagem Enviada!';
                            toastDesc.textContent = 'Obrigado pelo contato. Retornarei o mais breve possível.';
                        }, 400); // Aguarda fechar a transição CSS
                    }, 4000);
                }).catch(err => {
                    console.error('Erro ao copiar e-mail:', err);
                });
            });
        });
    }
});