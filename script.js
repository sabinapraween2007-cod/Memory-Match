const grid = document.getElementById('game-grid');
    const emojis = ['🚀', '🚀', '🤖', '🤖', '👻', '👻', '🍕', '🍕', '🌈', '🌈', '💎', '💎', '🐱', '🐱', '🔥', '🔥'];
    let flippedCards = [];
    let matchedCount = 0;

    function shuffle(array) {
        return array.sort(() => Math.random() - 0.5);
    }

    function createBoard() {
        grid.innerHTML = '';
        const shuffled = shuffle([...emojis]);
        shuffled.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.value = emoji;
            card.innerHTML = `<span>${emoji}</span>`;
            card.addEventListener('click', flipCard);
            grid.appendChild(card);
        });
    }

    function flipCard() {
        if (flippedCards.length < 2 && !this.classList.contains('flipped') && !this.classList.contains('matched')) {
            this.classList.add('flipped');
            flippedCards.push(this);

            if (flippedCards.length === 2) {
                checkMatch();
            }
        }
    }

    function checkMatch() {
        const [card1, card2] = flippedCards;
        
        if (card1.dataset.value === card2.dataset.value) {
            // Match found
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedCount += 2;
            flippedCards = [];
            
            if (matchedCount === emojis.length) {
                document.getElementById('msg').textContent = "You Won! 🎉";
            }
        } else {
            // No match - flip back after 1 second
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
            }, 1000);
        }
    }

    function resetGame() {
        matchedCount = 0;
        flippedCards = [];
        document.getElementById('msg').textContent = "Find all the pairs!";
        createBoard();
    }

    createBoard();