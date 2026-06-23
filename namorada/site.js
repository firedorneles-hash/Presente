document.addEventListener('DOMContentLoaded', () => {
    // Datas base (no formato: YYYY, MM (0-index), DD)
    // 18/08/2025 -> 2025, 7, 18
    const meetDate = new Date(2025, 7, 18);
    // 28/10/2025 -> 2025, 9, 28
    const datingDate = new Date(2025, 9, 28);

    function updateCounter(targetId, startDate) {
        const now = new Date();
        
        let years = now.getFullYear() - startDate.getFullYear();
        let months = now.getMonth() - startDate.getMonth();
        let days = now.getDate() - startDate.getDate();

        if (days < 0) {
            months--;
            // Pega o número de dias do mês anterior
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }
        
        // Tratar o caso de datas futuras
        // Se a data atual for menor que a data de início, os contadores ficam zerados.
        if (now < startDate) {
            years = 0;
            months = 0;
            days = 0;
        }

        const container = document.getElementById(targetId);
        if (container) {
            container.querySelector('.years').textContent = years;
            container.querySelector('.months').textContent = months;
            container.querySelector('.days').textContent = days;
            
            // Pluralização simples
            container.querySelector('.years-label').textContent = years === 1 ? 'ano' : 'anos';
            container.querySelector('.months-label').textContent = months === 1 ? 'mês' : 'meses';
            container.querySelector('.days-label').textContent = days === 1 ? 'dia' : 'dias';
        }
    }

    function updateAll() {
        updateCounter('counter-meet', meetDate);
        updateCounter('counter-dating', datingDate);
    }

    updateAll();
    
    // Atualiza diariamente (e a cada hora para garantir que a virada da meia-noite seja capturada)
    setInterval(updateAll, 1000 * 60 * 60);

    // Modal de Qualidades
    const qualitiesData = {
        "Sorriso": "Seu sorriso é uma das coisas mais lindas que eu já vi. Ele tem o poder de iluminar meus dias, trazer paz para o meu coração e me fazer lembrar o quanto sou feliz por ter você na minha vida.",
        "Olhar": "Nos seus olhos eu encontro algo que não consigo explicar. Existe carinho, sinceridade e uma paz que faz meu coração se sentir em casa toda vez que olho para você.",
        "Cabelo": "Seu cabelo é lindo, mas o que mais me encanta é como tudo em você parece combinar perfeitamente. Cada detalhe seu consegue chamar minha atenção de um jeito especial.",
        "Risada": "Sua risada é uma das minhas coisas favoritas. Ela é contagiante, sincera e tem o poder de transformar qualquer momento simples em uma lembrança que vale a pena guardar.",
        "Voz": "Quando você fala comigo, parece que o resto do mundo desaparece por alguns instantes. Sua voz tem algo especial que prende minha atenção, acalma meu coração e faz qualquer conversa com você ser o melhor momento do meu dia.",
        "Companheirismo": "Uma das coisas que mais admiro em você é o seu companheirismo. Você permanece ao meu lado não apenas nos momentos felizes, mas também nos dias difíceis, mostrando que posso sempre contar com você.",
        "Coração": "Seu coração é uma das coisas mais bonitas que eu conheço. A forma como você cuida das pessoas, demonstra carinho e espalha amor faz eu me apaixonar ainda mais por quem você é.",
        "Respeito": "Seu respeito demonstra a pessoa incrível que você é. A maneira como você me trata, me ouve e me valoriza faz eu admirar você cada vez mais.",
        "Ela é de Deus": "Eu amo o fato de você ser uma mulher de fé. Ver o quanto Deus faz parte da sua vida, dos seus valores e do seu coração me faz admirar ainda mais a pessoa maravilhosa que você é."
    };

    const modal = document.getElementById('quality-modal');
    if (modal) {
        const modalImg = document.getElementById('quality-modal-img');
        const modalTitle = document.getElementById('quality-modal-title');
        const modalDesc = document.getElementById('quality-modal-desc');
        const closeBtn = document.querySelector('.quality-modal-close');
        
        const prevBtn = document.querySelector('.quality-modal .prev-nav');
        const nextBtn = document.querySelector('.quality-modal .next-nav');

        const qualityCards = Array.from(document.querySelectorAll('.quality-card'));
        let currentIndex = 0;

        const updateModalContent = (index) => {
            const card = qualityCards[index];
            const img = card.querySelector('img');
            const titleElement = card.querySelector('.quality-title');
            
            if (img && titleElement) {
                let titleText = titleElement.textContent.trim();
                let key = Object.keys(qualitiesData).find(k => titleText.includes(k));
                
                if (key) {
                    // Transição suave para trocar as fotos
                    modalImg.style.transition = 'opacity 0.2s ease';
                    modalTitle.style.transition = 'opacity 0.2s ease';
                    modalDesc.style.transition = 'opacity 0.2s ease';
                    
                    modalImg.style.opacity = 0;
                    modalTitle.style.opacity = 0;
                    modalDesc.style.opacity = 0;
                    
                    setTimeout(() => {
                        modalImg.src = img.src;
                        modalTitle.textContent = titleText;
                        modalDesc.textContent = qualitiesData[key];
                        
                        modalImg.style.opacity = 1;
                        modalTitle.style.opacity = 1;
                        modalDesc.style.opacity = 1;
                    }, 200);
                }
            }
        };

        qualityCards.forEach((card, index) => {
            card.addEventListener('click', (e) => {
                e.preventDefault(); // Previne qualquer comportamento padrão indesejado
                if (modal.classList.contains('show')) return; // Garante que o modal só abra uma vez por vez
                
                currentIndex = index; // Salva o índice da foto clicada

                const img = card.querySelector('img');
                const titleElement = card.querySelector('.quality-title');
                
                if (img && titleElement) {
                    let titleText = titleElement.textContent.trim();
                    let key = Object.keys(qualitiesData).find(k => titleText.includes(k));
                    
                    if (key) {
                        modalImg.src = img.src;
                        modalTitle.textContent = titleText;
                        modalDesc.textContent = qualitiesData[key];
                        
                        // Reset de opacidade
                        modalImg.style.opacity = 1;
                        modalTitle.style.opacity = 1;
                        modalDesc.style.opacity = 1;
                        
                        document.body.style.overflow = 'hidden'; // Impede o scroll da página de fundo
                        document.body.classList.add('modal-active'); // Classe para travar eventos
                        modal.classList.add('show');
                    }
                }
            });
        });

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % qualityCards.length;
            updateModalContent(currentIndex);
        };
        
        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + qualityCards.length) % qualityCards.length;
            updateModalContent(currentIndex);
        };

        if(nextBtn) nextBtn.addEventListener('click', nextSlide);
        if(prevBtn) prevBtn.addEventListener('click', prevSlide);

        const closeModal = () => {
            modal.classList.remove('show');
            setTimeout(() => {
                document.body.style.overflow = ''; // Restaura o scroll após a animação
                document.body.classList.remove('modal-active'); // Remove a trava
            }, 400);
        };

        closeBtn.addEventListener('click', closeModal);

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });

        // Teclado: Navegação e Fechamento
        document.addEventListener('keydown', (e) => {
            if (modal.classList.contains('show')) {
                if (e.key === 'Escape') closeModal();
                if (e.key === 'ArrowRight') nextSlide();
                if (e.key === 'ArrowLeft') prevSlide();
            }
        });
    }

    // Modal de Imagem Simples (Filhos)
    const imgModal = document.getElementById('image-modal');
    if (imgModal) {
        const modalImgElem = document.getElementById('image-modal-img');
        const imgCloseBtn = document.querySelector('.image-modal-close');
        const childCards = document.querySelectorAll('.child-card');

        childCards.forEach(card => {
            card.addEventListener('click', (e) => {
                e.preventDefault();
                if (imgModal.classList.contains('show')) return; // Garante que abra uma vez

                const img = card.querySelector('img');
                if (img) {
                    modalImgElem.src = img.src;
                    
                    document.body.style.overflow = 'hidden'; // Impede o scroll
                    document.body.classList.add('modal-active'); // Trava de eventos (usa as mesmas regras de CSS para evitar piscadas)
                    imgModal.classList.add('show');
                }
            });
        });

        const closeImgModal = () => {
            imgModal.classList.remove('show');
            setTimeout(() => {
                document.body.style.overflow = '';
                document.body.classList.remove('modal-active');
            }, 400); // Aguarda o fim da animação css
        };

        imgCloseBtn.addEventListener('click', closeImgModal);

        imgModal.addEventListener('click', (e) => {
            if (e.target === imgModal) { // Fecha ao clicar fora
                closeImgModal();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && imgModal.classList.contains('show')) { // Fecha ao pressionar ESC
                closeImgModal();
            }
        });
    }

    // History Section Music Player
    const historyAudio = document.getElementById('history-audio');
    const historyPlayBtn = document.getElementById('history-play-btn');
    const historyProgressBar = document.getElementById('history-progress-bar');
    const historyProgressContainer = document.getElementById('history-progress-container');
    const historyEmojiContainer = document.getElementById('history-emoji-container');
    
    if (historyAudio && historyPlayBtn) {
        const playIcon = historyPlayBtn.querySelector('.play-icon');
        const emojis = ['🥰', '😍', '😘', '💕', '💖', '💗', '💝', '💞', '❤️', '🌹', '✨'];
        let emojiInterval;

        const createRomanticEmoji = () => {
            if (!historyEmojiContainer) return;
            const emoji = document.createElement('div');
            emoji.classList.add('romantic-emoji');
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            
            // Random horizontal position within the container width
            emoji.style.left = Math.random() * 90 + 5 + '%';
            
            // Random animation duration between 4s and 7s for smoother rise
            const duration = Math.random() * 3 + 4;
            emoji.style.animationDuration = duration + 's';
            
            // Random font size
            const size = Math.random() * 15 + 15; // 15px to 30px
            emoji.style.fontSize = size + 'px';

            historyEmojiContainer.appendChild(emoji);
            
            // Remove after animation completes
            setTimeout(() => {
                emoji.remove();
            }, duration * 1000);
        };

        const startContinuousEmojis = () => {
            if (!emojiInterval) {
                // Generate an emoji every 400ms to keep it continuous but not cluttered
                emojiInterval = setInterval(createRomanticEmoji, 400);
            }
        };

        const stopContinuousEmojis = () => {
            if (emojiInterval) {
                clearInterval(emojiInterval);
                emojiInterval = null;
            }
        };

        historyPlayBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (historyAudio.paused) {
                historyAudio.play();
                if (playIcon) playIcon.textContent = '⏸️';
                historyPlayBtn.classList.add('playing');
                startContinuousEmojis();
            } else {
                historyAudio.pause();
                if (playIcon) playIcon.textContent = '▶️';
                historyPlayBtn.classList.remove('playing');
                stopContinuousEmojis();
            }
        });

        if (historyProgressContainer && historyProgressBar) {
            historyAudio.addEventListener('timeupdate', () => {
                if (historyAudio.duration) {
                    const progressPercent = (historyAudio.currentTime / historyAudio.duration) * 100;
                    historyProgressBar.style.width = progressPercent + '%';
                }
            });

            // Click to seek
            historyProgressContainer.addEventListener('click', (e) => {
                if (historyAudio.duration) {
                    const rect = historyProgressContainer.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    const percent = clickX / rect.width;
                    historyAudio.currentTime = percent * historyAudio.duration;
                }
            });

            // Drag to seek
            let isDragging = false;
            historyProgressContainer.addEventListener('mousedown', () => isDragging = true);
            window.addEventListener('mouseup', () => isDragging = false);
            
            // Support touch devices (basic)
            historyProgressContainer.addEventListener('touchstart', () => isDragging = true);
            window.addEventListener('touchend', () => isDragging = false);

            const updateProgress = (clientX) => {
                if (isDragging && historyAudio.duration) {
                    const rect = historyProgressContainer.getBoundingClientRect();
                    let clickX = clientX - rect.left;
                    if(clickX < 0) clickX = 0;
                    if(clickX > rect.width) clickX = rect.width;
                    const percent = clickX / rect.width;
                    historyAudio.currentTime = percent * historyAudio.duration;
                }
            };

            historyProgressContainer.addEventListener('mousemove', (e) => updateProgress(e.clientX));
            historyProgressContainer.addEventListener('touchmove', (e) => {
                if(e.touches.length > 0) updateProgress(e.touches[0].clientX);
            }, {passive: true});
        }

        historyAudio.addEventListener('ended', () => {
            if (!historyAudio.loop) {
                if (playIcon) playIcon.textContent = '▶️';
                historyPlayBtn.classList.remove('playing');
                if (historyProgressBar) historyProgressBar.style.width = '0%';
            }
        });
    }

    // --- Rating System Logic ---
    const ratingBtns = document.querySelectorAll('.rating-btn');
    const ratingFeedback = document.getElementById('rating-feedback');

    if (ratingBtns.length > 0 && ratingFeedback) {
        ratingBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove selected class from all buttons
                ratingBtns.forEach(b => b.classList.remove('selected'));
                
                // Add selected class to clicked button
                this.classList.add('selected');
                
                const ratingValue = parseInt(this.getAttribute('data-value'));
                let feedbackText = '';
                
                if (ratingValue >= 0 && ratingValue <= 4) {
                    feedbackText = "Eu vou fingir que não vi essa nota. 😭";
                } else if (ratingValue >= 5 && ratingValue <= 7) {
                    feedbackText = "Pelo menos você não odiou. 😂❤️";
                } else if (ratingValue >= 8 && ratingValue <= 9) {
                    feedbackText = "Sabia que você tinha bom gosto. 😎❤️";
                } else if (ratingValue === 10) {
                    feedbackText = "Eu sabia que você era perfeita. 🥰❤️";
                }
                
                // Animate feedback update
                ratingFeedback.classList.remove('show');
                
                setTimeout(() => {
                    ratingFeedback.textContent = feedbackText;
                    ratingFeedback.classList.add('show');
                }, 200); // Quick fade transition
            });
        });
    }
});
