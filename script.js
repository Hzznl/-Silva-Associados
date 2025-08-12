// Navegação suave
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Funcionalidade das abas de projetos
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class de todos os botões e conteúdos
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Adiciona active class ao botão clicado
            this.classList.add('active');
            
            // Mostra o conteúdo correspondente
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Menu mobile
    const mobileMenu = document.querySelector('.mobile-menu');
    const nav = document.querySelector('nav ul');
    
    if (mobileMenu && nav) {
        mobileMenu.addEventListener('click', function() {
            nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
            nav.style.flexDirection = 'column';
            nav.style.position = 'absolute';
            nav.style.top = '100%';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.backgroundColor = '#1e3c72';
            nav.style.padding = '1rem';
            nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        });
    }

    // Formulários
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validação básica
            const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = '#dc3545';
                } else {
                    input.style.borderColor = '#28a745';
                }
            });
            
            if (isValid) {
                // Simula envio do formulário
                showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                this.reset();
                
                // Reset border colors
                inputs.forEach(input => {
                    input.style.borderColor = '#e9ecef';
                });
            } else {
                showNotification('Por favor, preencha todos os campos obrigatórios.', 'error');
            }
        });
    });

    // Animações ao scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observa elementos para animação
    const animatedElements = document.querySelectorAll('.service-card, .project-card, .stat, .job-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Contador animado para estatísticas
    const stats = document.querySelectorAll('.stat h3');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => {
        statsObserver.observe(stat);
    });
});

// Função para mostrar plantas dos empreendimentos
function showPlant(projectType) {
    const modal = document.getElementById('plantModal');
    const plantTitle = document.getElementById('plantTitle');
    const plantContent = document.getElementById('plantContent');
    
    const plants = {
        sunset: {
            title: 'Residencial Sunset Boulevard - Plantas',
            content: `
                <div style="text-align: center;">
                    <h4>Apartamentos Disponíveis</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Tipo 1 - 2 Dormitórios</h5>
                            <p><strong>Área:</strong> 65m²</p>
                            <p><strong>Quartos:</strong> 2</p>
                            <p><strong>Banheiros:</strong> 1</p>
                            <p><strong>Vagas:</strong> 1</p>
                            <p><strong>Preço:</strong> R$ 450.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-home" style="font-size: 3rem; color: #1e3c72;"></i>
                            </div>
                        </div>
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Tipo 2 - 3 Dormitórios</h5>
                            <p><strong>Área:</strong> 85m²</p>
                            <p><strong>Quartos:</strong> 3</p>
                            <p><strong>Banheiros:</strong> 2</p>
                            <p><strong>Vagas:</strong> 2</p>
                            <p><strong>Preço:</strong> R$ 620.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-home" style="font-size: 3rem; color: #1e3c72;"></i>
                            </div>
                        </div>
                    </div>
                    <p style="margin-top: 2rem; color: #666;">
                        <i class="fas fa-info-circle"></i> 
                        Entre em contato para agendar uma visita e conhecer o apartamento decorado!
                    </p>
                </div>
            `
        },
        torres: {
            title: 'Torres Empresariais Inovação - Plantas',
            content: `
                <div style="text-align: center;">
                    <h4>Salas Comerciais Disponíveis</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Sala Tipo A</h5>
                            <p><strong>Área:</strong> 45m²</p>
                            <p><strong>Layout:</strong> Sala ampla</p>
                            <p><strong>Banheiro:</strong> 1</p>
                            <p><strong>Vagas:</strong> 1</p>
                            <p><strong>Preço:</strong> R$ 380.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-building" style="font-size: 3rem; color: #1e3c72;"></i>
                            </div>
                        </div>
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Sala Tipo B</h5>
                            <p><strong>Área:</strong> 65m²</p>
                            <p><strong>Layout:</strong> 2 ambientes</p>
                            <p><strong>Banheiro:</strong> 1</p>
                            <p><strong>Vagas:</strong> 2</p>
                            <p><strong>Preço:</strong> R$ 520.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-building" style="font-size: 3rem; color: #1e3c72;"></i>
                            </div>
                        </div>
                    </div>
                    <p style="margin-top: 2rem; color: #666;">
                        <i class="fas fa-info-circle"></i> 
                        Localização privilegiada na Faria Lima com infraestrutura completa!
                    </p>
                </div>
            `
        },
        parque: {
            title: 'Residencial Parque das Águas - Plantas',
            content: `
                <div style="text-align: center;">
                    <h4>Apartamentos Disponíveis</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem; margin-top: 2rem;">
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Tipo Garden - 2 Dormitórios</h5>
                            <p><strong>Área:</strong> 75m² + 30m² jardim</p>
                            <p><strong>Quartos:</strong> 2</p>
                            <p><strong>Banheiros:</strong> 2</p>
                            <p><strong>Vagas:</strong> 2</p>
                            <p><strong>Preço:</strong> R$ 580.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-seedling" style="font-size: 3rem; color: #28a745;"></i>
                            </div>
                        </div>
                        <div style="border: 2px solid #1e3c72; border-radius: 10px; padding: 1.5rem;">
                            <h5>Tipo Duplex - 3 Dormitórios</h5>
                            <p><strong>Área:</strong> 120m²</p>
                            <p><strong>Quartos:</strong> 3 (1 suíte)</p>
                            <p><strong>Banheiros:</strong> 3</p>
                            <p><strong>Vagas:</strong> 2</p>
                            <p><strong>Preço:</strong> R$ 750.000</p>
                            <div style="width: 100%; height: 200px; background: #f0f0f0; border-radius: 5px; margin: 1rem 0; display: flex; align-items: center; justify-content: center;">
                                <i class="fas fa-home" style="font-size: 3rem; color: #1e3c72;"></i>
                            </div>
                        </div>
                    </div>
                    <p style="margin-top: 2rem; color: #666;">
                        <i class="fas fa-info-circle"></i> 
                        Últimas unidades disponíveis! Área de lazer completa com piscina e quadra.
                    </p>
                </div>
            `
        }
    };
    
    if (plants[projectType]) {
        plantTitle.textContent = plants[projectType].title;
        plantContent.innerHTML = plants[projectType].content;
        modal.style.display = 'block';
    }
}

// Fechar modal
document.addEventListener('click', function(e) {
    const modal = document.getElementById('plantModal');
    const closeBtn = document.querySelector('.close');
    
    if (e.target === modal || e.target === closeBtn) {
        modal.style.display = 'none';
    }
});

// Função para animar contadores
function animateCounter(element) {
    const target = parseInt(element.textContent.replace(/\D/g, ''));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        const suffix = element.textContent.includes('+') ? '+' : 
                      element.textContent.includes('%') ? '%' : '';
        element.textContent = Math.floor(current) + suffix;
    }, 16);
}

// Função para mostrar notificações
function showNotification(message, type) {
    // Remove notificação existente
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Anima entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Efeito parallax suave no hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Destacar link ativo na navegação
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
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