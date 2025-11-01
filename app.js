// JavaScript para GitHub Pages

// Sistema de Modais
class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);
        this.init();
    }
    
    init() {
        if (!this.modal) return;
        
        // Fechar no X
        const closeBtn = this.modal.querySelector('.close-modal');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.close());
        }
        
        // Fechar ao clicar fora
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
        
        // Fechar no ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.style.display === 'flex') {
                this.close();
            }
        });
    }
    
    open() {
        this.modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar modais
    const loginModal = new Modal('loginModal');
    const registerModal = new Modal('registerModal');
    
    // Smooth scroll para âncoras
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Adicionar classe active na navegação durante o scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) { // CORREÇÃO AQUI
                link.classList.add('active');
            }
        });
    });
});

// Funções globais
function showLoginModal() {
    const modal = new Modal('loginModal');
    modal.open();
}

function showRegisterModal() {
    const modal = new Modal('registerModal');
    modal.open();
}

function handleDemoLogin() {
    alert(' Esta é uma demonstração!\n\nA aplicação completa com backend Django está disponível no repositório do GitHub.\n\n📁 GitHub: github.com/seuusuario/esbocos-biblicos');
    
    // Fechar modal
    const modal = new Modal('loginModal');
    modal.close();
}

function handleDemoRegister() {
    alert(' Bem-vindo à demonstração!\n\nEsta é uma versão estática para GitHub Pages.\n\nA aplicação completa com todas as funcionalidades está em desenvolvimento.\n\n📂 Confira o código fonte no GitHub!');
    
    // Fechar modal
    const modal = new Modal('registerModal');
    modal.close();
}

// Efeitos de animação
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .stat-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Iniciar animações quando a página carregar
window.addEventListener('load', animateOnScroll);