// Função para alternar a visibilidade das seções
function toggleSection(sectionId) {
    const sectionHeader = document.querySelector(`[onclick="toggleSection('${sectionId}')"]`);
    const sectionContent = document.getElementById(`${sectionId}-content`);
    const icon = document.getElementById(`${sectionId}-icon`);
    
    if (sectionContent.classList.contains('collapsed')) {
        // Expandir seção
        sectionContent.classList.remove('collapsed');
        sectionHeader.classList.remove('collapsed');
        icon.style.transform = 'rotate(0deg)';
    } else {
        // Colapsar seção
        sectionContent.classList.add('collapsed');
        sectionHeader.classList.add('collapsed');
        icon.style.transform = 'rotate(-90deg)';
    }
}

// Função para inicializar a aplicação
function initApp() {
    // Adicionar event listeners para os cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Adicionar efeito de clique
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Aqui você pode adicionar navegação para a página da equipe
            console.log('Card clicado:', this.querySelector('.card-title').textContent);
        });
    });

    // Adicionar event listeners para os menus dos cards
    const cardMenus = document.querySelectorAll('.card-menu');
    cardMenus.forEach(menu => {
        menu.addEventListener('click', function(e) {
            e.stopPropagation(); // Evitar que o clique propague para o card
            console.log('Menu do card clicado');
            // Aqui você pode adicionar um dropdown menu
        });
    });

    // Adicionar event listeners para os ícones do footer dos cards
    const cardFooterIcons = document.querySelectorAll('.card-footer i');
    cardFooterIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.stopPropagation(); // Evitar que o clique propague para o card
            const action = this.className.includes('comments') ? 'chat' : 
                          this.className.includes('file') ? 'files' : 'projects';
            console.log(`Ação ${action} clicada`);
        });
    });

    // Adicionar event listener para o botão de criar equipe
    const createTeamBtn = document.querySelector('.create-team-btn');
    if (createTeamBtn) {
        createTeamBtn.addEventListener('click', function() {
            console.log('Botão criar equipe clicado');
            // Aqui você pode adicionar a lógica para criar/ingressar em equipe
        });
    }

    // Adicionar event listener para o menu de reticências
    const ellipsisMenu = document.querySelector('.ellipsis-menu');
    if (ellipsisMenu) {
        ellipsisMenu.addEventListener('click', function() {
            console.log('Menu de reticências clicado');
            // Aqui você pode adicionar um dropdown menu com opções
        });
    }

    // Adicionar event listeners para a navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover classe active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Adicionar classe active ao link clicado
            this.classList.add('active');
            
            console.log('Navegação:', this.querySelector('span').textContent);
        });
    });

    // Adicionar event listener para a barra de pesquisa
    const searchInput = document.querySelector('.search-bar input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            console.log('Pesquisando:', searchTerm);
            
            // Aqui você pode adicionar lógica de filtro dos cards
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                const title = card.querySelector('.card-title').textContent.toLowerCase();
                if (title.includes(searchTerm) || searchTerm === '') {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Adicionar event listeners para os controles da janela
    const windowBtns = document.querySelectorAll('.window-btn');
    windowBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.className.includes('minimize') ? 'minimize' :
                          this.className.includes('maximize') ? 'maximize' : 'close';
            console.log(`Controle da janela: ${action}`);
            
            // Efeito visual para o botão close
            if (action === 'close') {
                this.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });

    // Adicionar event listener para o avatar do perfil
    const profileAvatar = document.querySelector('.profile-avatar');
    if (profileAvatar) {
        profileAvatar.addEventListener('click', function() {
            console.log('Perfil clicado');
            // Aqui você pode adicionar um dropdown do perfil
        });
    }

    // Simular carregamento inicial
    console.log('Aplicação inicializada com sucesso!');
}

// Função para adicionar efeitos de hover suaves
function addHoverEffects() {
    // Efeito de hover para os cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
}

// Função para verificar se a aplicação está em modo mobile
function checkMobileMode() {
    const isMobile = window.innerWidth <= 768;
    const container = document.querySelector('.container');
    
    if (isMobile) {
        container.classList.add('mobile-mode');
    } else {
        container.classList.remove('mobile-mode');
    }
}

// Event listeners para responsividade
window.addEventListener('resize', checkMobileMode);

// Inicializar a aplicação quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    addHoverEffects();
    checkMobileMode();
    
    // Adicionar loading inicial
    const content = document.querySelector('.content');
    if (content) {
        content.style.opacity = '0';
        setTimeout(() => {
            content.style.transition = 'opacity 0.5s ease';
            content.style.opacity = '1';
        }, 100);
    }
});

// Função utilitária para debounce
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar debounce na função de redimensionamento
window.addEventListener('resize', debounce(checkMobileMode, 250)); 