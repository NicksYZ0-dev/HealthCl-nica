// Seleção dos elementos do DOM
const images = document.querySelectorAll('.carousel-img');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;
let autoFlip; // Variável para controlar o cronômetro automático

/**
 * Função principal para exibir a imagem baseada no índice
 */
function showImage(index) {
    // Remove as classes de ativação atuais (iniciando o fade-out)
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Lógica para loop infinito
    if (index >= images.length) {
        currentIndex = 0;
    } else if (index < 0) {
        currentIndex = images.length - 1;
    } else {
        currentIndex = index;
    }

    // Adiciona a classe 'active', o que dispara a transição CSS
    images[currentIndex].classList.add('active');
    
    // Atualiza a bolinha indicadora correspondente
    if (dots[currentIndex]) {
        dots[currentIndex].classList.add('active');
    }
}

/**
 * Função para iniciar ou reiniciar o cronômetro automático
 */
function startAutoFlip() {
    // Para qualquer cronômetro anterior para evitar conflitos
    if (autoFlip) {
        clearInterval(autoFlip);
    }
    
    // Define um novo cronômetro de 6 segundos
    autoFlip = setInterval(() => {
        showImage(currentIndex + 1);
    }, 4000); // 4000ms = 4 segundos
}

// --- EVENTOS DE INTERAÇÃO DO USUÁRIO ---

// Clique no botão PRÓXIMO
nextBtn.addEventListener('click', () => {
    showImage(currentIndex + 1);
    startAutoFlip(); // Reinicia o tempo se o usuário interagir
});

// Clique no botão ANTERIOR
prevBtn.addEventListener('click', () => {
    showImage(currentIndex - 1);
    startAutoFlip(); // Reinicia o tempo se o usuário interagir
});

// Clique nas Bolinhas (se estiverem implementadas)
dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        showImage(idx);
        startAutoFlip(); // Reinicia o tempo se o usuário interagir
    });
});

// INICIA O CARROSSEL PELA PRIMEIRA VEZ
// Mostra a primeira imagem e começa o tempo automático
showImage(currentIndex);
startAutoFlip();