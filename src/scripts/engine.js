// O QUE SE REPETE NO JOGO: 8 pares de cartas
const cardPairs = [
    '🍎', '🍊', '🍋', '🍉',
    '🍇', '🍓', '🥑', '🍍'
];

// O tabuleiro final terá 16 cartas (8 pares)
let cards = [...cardPairs, ...cardPairs]; // Duplica para formar os pares

const gameBoard = document.getElementById('memory-game');
const resetButton = document.getElementById('reset-button');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchesFound = 0; // Contador de pares encontrados

// 1. Funções de Início e Embaralhamento
function shuffle(array) {
    // Algoritmo de Fisher-Yates (para embaralhar o array de forma eficiente)
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function createBoard() {
    shuffle(cards); // Embaralha as cartas a cada novo jogo
    gameBoard.innerHTML = ''; // Limpa o tabuleiro antes de criar

    cards.forEach((symbol, index) => {
        const cardElement = document.createElement('div');
        cardElement.classList.add('card');
        cardElement.dataset.card = symbol; // Armazena o par para checagem

        // Cria a parte de trás (o quadrado preto)
        const cardFront = document.createElement('div');
        cardFront.classList.add('card-face', 'card-front');

        // Cria a parte da frente (o símbolo/imagem)
        const cardBack = document.createElement('div');
        cardBack.classList.add('card-face', 'card-back');
        cardBack.textContent = symbol; // Coloca o símbolo na parte de trás

        cardElement.appendChild(cardFront);
        cardElement.appendChild(cardBack);

        cardElement.addEventListener('click', flipCard); // Adiciona o evento de clique
        gameBoard.appendChild(cardElement);
    });
}

// 2. Lógica do Jogo
function flipCard() {
    // Se o tabuleiro está trancado ou a carta já está virada, ignora
    if (lockBoard) return;
    if (this === firstCard) return; // Se clicou na mesma carta

    this.classList.add('flip'); // Adiciona a classe CSS para virar

    if (!hasFlippedCard) {
        // Primeiro clique
        hasFlippedCard = true;
        firstCard = this;
        return;
    }

    // Segundo clique
    secondCard = this;
    checkForMatch();
}

function checkForMatch() {
    // Checa se os símbolos (datasets) das cartas são iguais
    let isMatch = firstCard.dataset.card === secondCard.dataset.card;

    isMatch ? disableCards() : unflipCards();
}

function disableCards() {
    // As cartas casaram, remove o evento de clique e aumenta o contador
    firstCard.removeEventListener('click', flipCard);
    secondCard.removeEventListener('click', flipCard);
    
    matchesFound++;

    if (matchesFound === cardPairs.length) {
        // O jogo acabou! (Você pode adicionar uma mensagem de vitória aqui)
        console.log("Parabéns! Você encontrou todos os pares.");
    }

    resetBoard();
}

function unflipCards() {
    lockBoard = true; // Tranca o tabuleiro enquanto as cartas viram de volta

    setTimeout(() => {
        firstCard.classList.remove('flip');
        secondCard.classList.remove('flip');

        resetBoard();
    }, 1000); // Espera 1 segundo antes de desvirar
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// 3. Reiniciar o Jogo
function resetGame() {
    matchesFound = 0;
    resetBoard();
    createBoard(); // Recria e embaralha o tabuleiro
}

// 4. Inicialização
resetButton.addEventListener('click', resetGame);
createBoard(); // Chama a função para iniciar o jogo quando a página carrega