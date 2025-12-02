// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeInteractivity();
    initializeProgressBars();
    initializeLazyLoading();
    initializeTooltips();
});

// Inicializar animações
function initializeAnimations() {
    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);

    // Observar seções para animação
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // Animação de digitação para o título
    typewriterEffect();
}

// Efeito de digitação no título
function typewriterEffect() {
    const titleElement = document.querySelector('.title');
    if (!titleElement) return;
    
    const text = titleElement.textContent;
    titleElement.textContent = '';
    
    let i = 0;
    const timer = setInterval(() => {
        titleElement.textContent += text[i];
        i++;
        if (i >= text.length) {
            clearInterval(timer);
            titleElement.style.borderRight = 'none';
        }
    }, 100);
    
    titleElement.style.borderRight = '2px solid white';
}

// Inicializar interatividade
function initializeInteractivity() {
    // Efeito hover nos cards de projeto
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Efeito de clique nos tech items
    document.querySelectorAll('.tech-item').forEach(item => {
        item.addEventListener('click', function() {
            showTechDetails(this);
        });
    });

    // Smooth scroll para links âncora
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Adicionar efeitos sonoros (opcional)
    addSoundEffects();
}

// Mostrar detalhes da tecnologia
function showTechDetails(techItem) {
    const techName = techItem.textContent;
    const level = techItem.className.includes('advanced') ? 'Avançado' :
                  techItem.className.includes('intermediate') ? 'Intermediário' :
                  techItem.className.includes('learning') ? 'Aprendendo' : 'Básico';
    
    // Criar tooltip personalizado
    const tooltip = document.createElement('div');
    tooltip.className = 'tech-tooltip';
    tooltip.innerHTML = `
        <strong>${techName}</strong><br>
        <span>Nível: ${level}</span>
    `;
    
    // Adicionar estilos do tooltip
    Object.assign(tooltip.style, {
        position: 'absolute',
        background: 'rgba(0, 0, 0, 0.9)',
        color: 'white',
        padding: '8px 12px',
        borderRadius: '6px',
        fontSize: '12px',
        zIndex: '1000',
        pointerEvents: 'none',
        opacity: '0',
        transition: 'opacity 0.3s ease'
    });
    
    document.body.appendChild(tooltip);
    
    // Posicionar tooltip
    const rect = techItem.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
    
    // Mostrar tooltip
    requestAnimationFrame(() => {
        tooltip.style.opacity = '1';
    });
    
    // Remover após 3 segundos
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(tooltip);
        }, 300);
    }, 3000);
    
    // Efeito visual no item clicado
    techItem.style.transform = 'scale(1.1)';
    setTimeout(() => {
        techItem.style.transform = 'scale(1)';
    }, 150);
}

// Inicializar barras de progresso
function initializeProgressBars() {
    const progressBars = document.querySelectorAll('.progress-fill');
    
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const targetWidth = progressBar.style.width;
                
                // Animar a barra de progresso
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.width = targetWidth;
                }, 100);
                
                progressObserver.unobserve(progressBar);
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });
}

// Lazy loading para imagens
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Adicionar efeito de fade-in
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s ease';
                
                img.onload = () => {
                    img.style.opacity = '1';
                };
                
                // Se a imagem já estiver carregada
                if (img.complete) {
                    img.style.opacity = '1';
                }
                
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Inicializar tooltips
function initializeTooltips() {
    // Tooltip para links de certificação
    document.querySelectorAll('.certificate-link').forEach(link => {
        link.addEventListener('mouseenter', function() {
            showTooltip(this, 'Clique para ver o certificado');
        });
    });
    
    // Tooltip para status indicator
    const statusIndicator = document.querySelector('.status-indicator');
    if (statusIndicator) {
        statusIndicator.addEventListener('mouseenter', function() {
            showTooltip(this, 'Disponível para oportunidades');
        });
    }
}

// Função para mostrar tooltip
function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    
    Object.assign(tooltip.style, {
        position: 'absolute',
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        padding: '6px 10px',
        borderRadius: '4px',
        fontSize: '12px',
        zIndex: '1000',
        pointerEvents: 'none',
        whiteSpace: 'nowrap'
    });
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = (rect.bottom + 8) + 'px';
    
    element.addEventListener('mouseleave', function() {
        document.body.removeChild(tooltip);
    }, { once: true });
}

// Adicionar efeitos sonoros (opcional)
function addSoundEffects() {
    // Sons podem ser adicionados aqui se desejado
    // Por enquanto, apenas efeitos visuais
    
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function() {
            // Efeito de ripple
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            
            Object.assign(ripple.style, {
                position: 'absolute',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.6)',
                transform: 'scale(0)',
                animation: 'ripple 0.6s linear',
                pointerEvents: 'none'
            });
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Adicionar estilos CSS para animações via JavaScript
function addDynamicStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .tooltip {
            animation: tooltipFade 0.3s ease;
        }
        
        @keyframes tooltipFade {
            from { opacity: 0; transform: translateY(-5px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .tech-tooltip {
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            backdrop-filter: blur(10px);
        }
        
        .tech-item {
            cursor: pointer;
        }
        
        .tech-item:active {
            transform: scale(0.95);
        }
    `;
    
    document.head.appendChild(style);
}

// Função para detectar tema do sistema
function detectSystemTheme() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // Usuário prefere tema escuro
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Listener para mudanças de tema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    });
}

// Performance optimization
function optimizePerformance() {
    // Debounce scroll events
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(() => {
            // Scroll handling code here if needed
        }, 10);
    });
    
    // Preload critical images
    const criticalImages = [
        'img/perfil_linkedin.jpeg',
        'img/logo_canaaLeite.png',
        'img/logo_hassamBarbearia.png'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Inicializar tudo
addDynamicStyles();
detectSystemTheme();
optimizePerformance();

// Analytics (opcional)
function trackInteractions() {
    document.querySelectorAll('.social-link, .btn').forEach(element => {
        element.addEventListener('click', function() {
            const action = this.classList.contains('social-link') ? 'social_click' : 'button_click';
            const label = this.getAttribute('title') || this.textContent.trim();
            
            // Aqui você pode integrar com Google Analytics ou similar
            console.log('Interaction tracked:', { action, label });
        });
    });
}

// Inicializar tracking
trackInteractions();

// Otimização para impressão
function optimizePrint() {
    // Adicionar atributo data-progress para barras de progresso
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.style.width;
        bar.setAttribute('data-progress', width);
    });
    
    // Preparar elementos para impressão
    window.addEventListener('beforeprint', function() {
        document.body.classList.add('printing');
        
        // Temporariamente mostrar todos os elementos para impressão
        document.querySelectorAll('.tech-item, .btn, .project-status').forEach(el => {
            el.style.display = 'inline-block';
            el.style.visibility = 'visible';
        });
    });
    
    window.addEventListener('afterprint', function() {
        document.body.classList.remove('printing');
    });
}

// Chamar a função de otimização
optimizePrint();
