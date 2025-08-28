class SlidePresentation {
    constructor() {
        this.currentSlide = 1;
        this.totalSlides = 10;
        this.slides = document.querySelectorAll('.slide');
        this.indicators = document.querySelectorAll('.indicator');
        this.prevBtn = document.getElementById('prev-btn');
        this.nextBtn = document.getElementById('next-btn');
        this.slideCounter = document.getElementById('slide-counter');
        
        this.init();
    }
    
    init() {
        this.updateSlideDisplay();
        this.bindEvents();
        this.updateNavigationButtons();
    }
    
    bindEvents() {
        // Botões de navegação
        this.prevBtn.addEventListener('click', () => this.previousSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());
        
        // Indicadores de slide
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index + 1));
        });
        
        // Navegação por teclado
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                case ' ': // Espaço
                    e.preventDefault();
                    this.nextSlide();
                    break;
                case 'Home':
                    e.preventDefault();
                    this.goToSlide(1);
                    break;
                case 'End':
                    e.preventDefault();
                    this.goToSlide(this.totalSlides);
                    break;
                case 'Escape':
                    e.preventDefault();
                    this.toggleFullscreen();
                    break;
            }
        });
        
        // Navegação por gestos (touch)
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Verificar se é um swipe horizontal
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe para esquerda - próximo slide
                    this.nextSlide();
                } else {
                    // Swipe para direita - slide anterior
                    this.previousSlide();
                }
            }
            
            startX = 0;
            startY = 0;
        });
        
        // Animações de hover para opções
        this.addOptionHoverEffects();
    }
    
    addOptionHoverEffects() {
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.addEventListener('mouseenter', () => {
                if (!option.classList.contains('correct-option')) {
                    option.style.transform = 'translateX(10px)';
                    option.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.2)';
                }
            });
            
            option.addEventListener('mouseleave', () => {
                if (!option.classList.contains('correct-option')) {
                    option.style.transform = 'translateX(0)';
                    option.style.boxShadow = 'none';
                }
            });
        });
    }
    
    nextSlide() {
        if (this.currentSlide < this.totalSlides) {
            this.currentSlide++;
            this.updateSlideDisplay();
            this.updateNavigationButtons();
            this.playSlideTransition();
        }
    }
    
    previousSlide() {
        if (this.currentSlide > 1) {
            this.currentSlide--;
            this.updateSlideDisplay();
            this.updateNavigationButtons();
            this.playSlideTransition();
        }
    }
    
    goToSlide(slideNumber) {
        if (slideNumber >= 1 && slideNumber <= this.totalSlides && slideNumber !== this.currentSlide) {
            this.currentSlide = slideNumber;
            this.updateSlideDisplay();
            this.updateNavigationButtons();
            this.playSlideTransition();
        }
    }
    
    updateSlideDisplay() {
        // Remover classe active de todos os slides
        this.slides.forEach(slide => slide.classList.remove('active'));
        
        // Adicionar classe active ao slide atual
        const currentSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.classList.add('active');
        }
        
        // Atualizar indicadores
        this.indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index + 1 === this.currentSlide);
        });
        
        // Atualizar contador
        this.slideCounter.textContent = `${this.currentSlide} / ${this.totalSlides}`;
    }
    
    updateNavigationButtons() {
        this.prevBtn.disabled = this.currentSlide === 1;
        this.nextBtn.disabled = this.currentSlide === this.totalSlides;
    }
    
    playSlideTransition() {
        // Adicionar efeito de transição suave
        const currentSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.style.animation = 'none';
            setTimeout(() => {
                currentSlideElement.style.animation = 'slideIn 0.6s ease-out';
            }, 10);
        }
    }
    
    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log('Erro ao entrar em tela cheia:', err);
            });
        } else {
            document.exitFullscreen();
        }
    }
    
    // Método para auto-play (opcional)
    startAutoPlay(interval = 10000) {
        this.autoPlayInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides) {
                this.nextSlide();
            } else {
                this.stopAutoPlay();
            }
        }, interval);
    }
    
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }
}

// Inicializar a apresentação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    const presentation = new SlidePresentation();
    
    // Adicionar indicador de carregamento
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 100);
    
    // Adicionar efeitos de partículas (opcional)
    createParticleEffect();
    
    // Mostrar dicas de navegação
    showNavigationTips();
});

// Função para criar efeito de partículas decorativo
function createParticleEffect() {
    const particleContainer = document.createElement('div');
    particleContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;
    document.body.appendChild(particleContainer);
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(102, 126, 234, 0.3);
            border-radius: 50%;
            animation: float ${5 + Math.random() * 10}s infinite linear;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
        `;
        particleContainer.appendChild(particle);
    }
    
    // Adicionar animação CSS para as partículas
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Função para mostrar dicas de navegação
function showNavigationTips() {
    const tips = document.createElement('div');
    tips.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px;
        border-radius: 10px;
        font-size: 0.9rem;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    tips.innerHTML = `
        <strong>Dicas de Navegação:</strong><br>
        • Use as setas ← → para navegar<br>
        • Pressione ESC para tela cheia<br>
        • Clique nos pontos para ir direto ao slide
    `;
    document.body.appendChild(tips);
    
    // Mostrar dicas por 5 segundos
    setTimeout(() => {
        tips.style.opacity = '1';
    }, 1000);
    
    setTimeout(() => {
        tips.style.opacity = '0';
        setTimeout(() => tips.remove(), 300);
    }, 6000);
}

// Adicionar suporte para impressão
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.slide').forEach(slide => {
        slide.style.position = 'relative';
        slide.style.opacity = '1';
        slide.style.transform = 'none';
        slide.style.pageBreakAfter = 'always';
        slide.style.height = 'auto';
        slide.style.minHeight = '90vh';
    });
});

// Adicionar analytics simples (opcional)
function trackSlideView(slideNumber) {
    // Aqui você pode adicionar código para rastrear visualizações
    console.log(`Slide ${slideNumber} visualizado`);
}

