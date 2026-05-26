// --- SEU CÓDIGO DO CARROSSEL EXISTENTE ---
const images = document.querySelectorAll('.carousel-img');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let autoFlip;

function showImage(index) {
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    if (index >= images.length) { currentIndex = 0; } 
    else if (index < 0) { currentIndex = images.length - 1; } 
    else { currentIndex = index; }
    if(images[currentIndex]) images[currentIndex].classList.add('active');
    if (dots[currentIndex]) { dots[currentIndex].classList.add('active'); }
}

function startAutoFlip() {
    if (autoFlip) { clearInterval(autoFlip); }
    autoFlip = setInterval(() => { showImage(currentIndex + 1); }, 4000);
}

if(nextBtn) nextBtn.addEventListener('click', () => { showImage(currentIndex + 1); startAutoFlip(); });
if(prevBtn) prevBtn.addEventListener('click', () => { showImage(currentIndex - 1); startAutoFlip(); });

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => { showImage(idx); startAutoFlip(); });
});

showImage(currentIndex);
startAutoFlip();

// --- NOVO CÉREBRO DA NAVBAR (ADICIONE ISSO) ---
document.addEventListener('DOMContentLoaded', () => {
    const nome = localStorage.getItem('usuarioNome');
    const guestBox = document.getElementById('guest-content');
    const userBox = document.getElementById('user-content');
    const nameLabel = document.getElementById('user-name') || document.getElementById('user-name-nav');
    const btnSair = document.getElementById('btn-sair') || document.getElementById('btn-sair-nav');

    if (nome) {
        if(guestBox) guestBox.style.display = 'none';
        if(userBox) {
            userBox.style.display = 'flex';
            nameLabel.innerText = "Olá, " + nome.split(' ')[0];
        }
    }

    if (btnSair) {
        btnSair.onclick = (e) => {
            e.preventDefault();
            localStorage.removeItem('usuarioNome');
            window.location.href = '/';
        };
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const bellContainer = document.querySelector('.notification-container');
    const badge = document.getElementById('notification-badge');
    const dropdown = document.getElementById('notification-dropdown');
    const listContainer = document.getElementById('notification-list');

    // 1. Abre/Fecha o menu ao clicar no sino
    bellContainer.addEventListener('click', async (e) => {
        e.stopPropagation(); // Evita fechar imediatamente
        const isVisible = dropdown.style.display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';

        // Se abriu o painel e havia mensagens, marca tudo como lido no banco
        if (!isVisible && parseInt(badge.innerText) > 0) {
            badge.style.display = 'none';
            badge.innerText = '0';
            await fetch('/api/notificacoes/ler', { method: 'POST' });
        }
    });

    // Fecha a caixinha se clicar em qualquer outro lugar da tela
    document.addEventListener('click', () => {
        dropdown.style.display = 'none';
    });

    // 2. Função de busca automática (Polling de 10 segundos)
    async function buscarNotificacoes() {
        try {
            const response = await fetch('/api/notificacoes');
            const data = await response.json();

            if (data.success && data.notificacoes.length > 0) {
                // Atualiza a contagem na bolinha vermelha
                badge.innerText = data.notificacoes.length;
                badge.style.display = 'block';

                // Limpa e reconstrói a lista com o estilo do seu site
                listContainer.innerHTML = '';
                data.notificacoes.forEach(notif => {
                    const item = document.createElement('div');
                    item.style.padding = '10px 8px';
                    item.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
                    item.style.wordBreak = 'break-word';
                    item.innerText = notif.mensagem;
                    listContainer.appendChild(item);
                });
            } else if (data.success && data.notificacoes.length === 0) {
                badge.style.display = 'none';
                listContainer.innerHTML = '<p style="padding: 15px 10px; margin: 0; color: rgba(255,255,255,0.5); text-align: center;">Nenhuma nova mensagem.</p>';
            }
        } catch (err) {
            console.error("Erro ao atualizar o mural de notificações:", err);
        }
    }

    // Executa a busca assim que entra na página e repete a cada 10 segundos
    buscarNotificacoes();
    setInterval(buscarNotificacoes, 10000);
});