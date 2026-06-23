document.addEventListener('DOMContentLoaded', () => {
    // Geração de corações flutuantes (Animação de fundo)
    const container = document.querySelector('.hearts-container');
    const heartCount = 25; // Quantidade de corações

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        
        // Posição, atraso, duração e escala aleatórias para ficar natural
        const left = Math.random() * 100;
        const delay = Math.random() * 15;
        const duration = 8 + Math.random() * 10;
        const scale = 0.5 + Math.random() * 0.8;
        
        heart.style.setProperty('--left', `${left}%`);
        heart.style.setProperty('--delay', `${delay}s`);
        heart.style.setProperty('--duration', `${duration}s`);
        heart.style.setProperty('--scale', scale);
        
        container.appendChild(heart);
    }

    // Lógica de Login
    const loginForm = document.getElementById('login-form');
    const successView = document.getElementById('success-view');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const loginBtn = document.getElementById('login-btn');
    const errorMessage = document.getElementById('error-message');
    const card = document.querySelector('.login-card');

    function attemptLogin() {
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();

        // Verificação restrita
        if (username === "meu amor" && password === "28/10/2025") {
            // Sucesso
            loginForm.classList.add('hidden');
            successView.classList.remove('hidden');
        } else {
            // Erro
            errorMessage.textContent = "Essa surpresa foi feita para uma pessoa muito especial ❤️";
            errorMessage.classList.add('show');
            
            // Refaz a animação de shake no card
            card.classList.remove('shake');
            void card.offsetWidth; // trigger reflow
            card.classList.add('shake');
            
            setTimeout(() => {
                card.classList.remove('shake');
            }, 400);
        }
    }

    // Eventos de clique e enter
    loginBtn.addEventListener('click', attemptLogin);

    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            attemptLogin();
        }
    });
    
    usernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            passwordInput.focus(); // Vai pro próximo campo
        }
    });
    
    // Limpa a mensagem de erro ao digitar novamente
    usernameInput.addEventListener('input', () => {
        errorMessage.classList.remove('show');
    });
    passwordInput.addEventListener('input', () => {
        errorMessage.classList.remove('show');
    });

    // Lógica do botão de abrir o presente
    const openGiftBtn = document.getElementById('open-gift-btn');
    if (openGiftBtn) {
        openGiftBtn.addEventListener('click', () => {
            // 1. A caixa de login deve desaparecer suavemente.
            card.classList.add('fade-out-card');

            // 2. A foto de fundo (já existente) continuará preenchendo 100% da tela.
            // Aceleração suave nos corações
            document.body.classList.add('hearts-fast');

            // Carregar fonte romântica preventivamente (sem duplicar)
            if (!document.getElementById('romantic-font')) {
                const fontLink = document.createElement('link');
                fontLink.id = 'romantic-font';
                fontLink.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&display=swap';
                fontLink.rel = 'stylesheet';
                document.head.appendChild(fontLink);
            }

            // 3. A foto de fundo permanece visível por ~2 segundos.
            setTimeout(() => {
                // 4. A tela escurece lentamente até ficar preta
                const blackScreen = document.createElement('div');
                blackScreen.style.position = 'fixed';
                blackScreen.style.top = '0';
                blackScreen.style.left = '0';
                blackScreen.style.width = '100vw';
                blackScreen.style.height = '100vh';
                blackScreen.style.backgroundColor = '#000';
                blackScreen.style.zIndex = '9998';
                blackScreen.style.opacity = '0';
                blackScreen.style.transition = 'opacity 2.5s ease-in-out';
                document.body.appendChild(blackScreen);

                // Força renderização para iniciar transição
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        blackScreen.style.opacity = '1';
                    });
                });

                // 5. Quando a tela estiver totalmente preta (após os 2.5s do fade)
                setTimeout(() => {
                    // Remover o card de login para não atrapalhar
                    card.style.display = 'none';

                    // Exibir nova tela ocupando toda a viewport
                    const envelopeScreen = document.createElement('div');
                    envelopeScreen.style.position = 'fixed';
                    envelopeScreen.style.top = '0';
                    envelopeScreen.style.left = '0';
                    envelopeScreen.style.width = '100vw';
                    envelopeScreen.style.height = '100vh';
                    envelopeScreen.style.zIndex = '9997'; // Abaixo do blackScreen
                    envelopeScreen.style.display = 'flex';
                    envelopeScreen.style.flexDirection = 'column';
                    envelopeScreen.style.alignItems = 'center';
                    envelopeScreen.style.justifyContent = 'center';
                    // Fundo coração com overlay escuro suave
                    envelopeScreen.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url('coração.png')";
                    envelopeScreen.style.backgroundSize = 'cover';
                    envelopeScreen.style.backgroundPosition = 'center';
                    envelopeScreen.style.backgroundRepeat = 'no-repeat';
                    
                    const envelopeContainer = document.createElement('div');
                    envelopeContainer.style.position = 'relative';
                    envelopeContainer.style.display = 'flex';
                    envelopeContainer.style.justifyContent = 'center';
                    envelopeContainer.style.alignItems = 'center';
                    envelopeContainer.style.cursor = 'pointer';
                    envelopeContainer.style.animation = 'floatEnvelope 3s ease-in-out infinite';
                    envelopeContainer.style.transition = 'filter 0.4s ease'; // transform removido daqui para focar no tamanho da imagem
                    
                    if (!document.getElementById('envelope-style')) {
                        const style = document.createElement('style');
                        style.id = 'envelope-style';
                        style.innerHTML = `
                            @keyframes floatEnvelope {
                                0% { transform: translateY(0px); }
                                50% { transform: translateY(-12px); }
                                100% { transform: translateY(0px); }
                            }
                            .envelope-hover:hover {
                                filter: drop-shadow(0 0 25px rgba(255, 150, 180, 0.5));
                            }
                            .envelope-hover:hover img {
                                transform: scale(1.03);
                            }
                        `;
                        document.head.appendChild(style);
                    }
                    envelopeContainer.classList.add('envelope-hover');

                    const envelopeImg = document.createElement('img');
                    envelopeImg.src = 'fechado.png';
                    envelopeImg.style.maxWidth = '380px'; // Tamanho inicial fechada
                    envelopeImg.style.width = '85vw';
                    envelopeImg.style.objectFit = 'contain';
                    envelopeImg.style.transition = 'max-width 1.2s cubic-bezier(0.25, 1, 0.5, 1), transform 0.4s ease';
                    
                    const textContainer = document.createElement('div');
                    textContainer.style.textAlign = 'center';
                    textContainer.style.marginTop = '40px';
                    textContainer.style.color = '#fff';
                    textContainer.style.fontFamily = "'Outfit', sans-serif";
                    textContainer.style.opacity = '1';
                    textContainer.style.transition = 'opacity 1.5s ease';
                    
                    const p1 = document.createElement('p');
                    p1.textContent = 'Você recebeu uma carta ❤️';
                    p1.style.fontSize = '24px';
                    p1.style.fontWeight = '300';
                    p1.style.marginBottom = '12px';
                    p1.style.letterSpacing = '1px';
                    p1.style.textShadow = '0 2px 10px rgba(0,0,0,0.5)';
                    
                    const p2 = document.createElement('p');
                    p2.textContent = 'Clique para abrir';
                    p2.style.fontSize = '15px';
                    p2.style.fontWeight = '300';
                    p2.style.opacity = '0.8';
                    p2.style.animation = 'pulseHeart 2s infinite';
                    
                    textContainer.appendChild(p1);
                    textContainer.appendChild(p2);
                    
                    // Container rigorosamente confinado para a mensagem tipografada
                    const messageContainer = document.createElement('div');
                    messageContainer.style.position = 'absolute';
                    // Posicionamento ajustado levemente para cima (metade superior da área útil da carta)
                    messageContainer.style.top = '52%';
                    messageContainer.style.left = '50%';
                    messageContainer.style.transform = 'translate(-50%, -50%)';
                    messageContainer.style.width = '75%';
                    messageContainer.style.height = '45%';
                    messageContainer.style.display = 'flex';
                    messageContainer.style.flexDirection = 'column';
                    messageContainer.style.justifyContent = 'center'; // Centralizado verticalmente
                    messageContainer.style.alignItems = 'center';     // Centralizado horizontalmente
                    messageContainer.style.textAlign = 'center';
                    
                    // Gradiente romântico e sofisticado
                    messageContainer.style.background = 'linear-gradient(135deg, #ff8fb1 0%, #ff6fa5 50%, #ff4d6d 100%)';
                    messageContainer.style.webkitBackgroundClip = 'text';
                    messageContainer.style.webkitTextFillColor = 'transparent';
                    
                    messageContainer.style.fontFamily = "'Cormorant Garamond', serif"; // Fonte mantida
                    messageContainer.style.fontStyle = 'italic';
                    messageContainer.style.fontWeight = '500';
                    // Font-size ajustado automaticamente, reduzido para parecer mensagem e não título
                    messageContainer.style.fontSize = "clamp(15px, 3vw, 26px)"; 
                    messageContainer.style.lineHeight = '1.2';
                    messageContainer.style.letterSpacing = '0.5px';
                    messageContainer.style.opacity = '0';
                    messageContainer.style.transition = 'opacity 1.5s ease';
                    // Sombra leve para leitura + brilho muito discreto romântico
                    messageContainer.style.filter = 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.4)) drop-shadow(0px 0px 4px rgba(255, 77, 109, 0.3))';
                    messageContainer.style.overflow = 'hidden'; // NUNCA ultrapassar as bordas
                    
                    // P interno para evitar problemas com flexbox e quebra de linha do innerHTML
                    const textContentP = document.createElement('div');
                    textContentP.style.width = '100%';
                    textContentP.style.display = 'flex';
                    textContentP.style.flexDirection = 'column';
                    textContentP.style.gap = '22px'; // Espaçamento vertical aumentado entre as linhas
                    messageContainer.appendChild(textContentP);

                    envelopeContainer.appendChild(envelopeImg);
                    envelopeContainer.appendChild(messageContainer);
                    
                    envelopeScreen.appendChild(envelopeContainer);
                    envelopeScreen.appendChild(textContainer);
                    document.body.appendChild(envelopeScreen);
                    
                    // Fazer o fade do blackScreen para revelar o envelope suavemente
                    requestAnimationFrame(() => {
                        blackScreen.style.opacity = '0';
                    });
                    
                    setTimeout(() => {
                        blackScreen.remove();
                    }, 2500);

                    // Lógica do clique na carta
                    envelopeContainer.addEventListener('click', function handleEnvelopeClick() {
                        envelopeContainer.removeEventListener('click', handleEnvelopeClick);
                        
                        // Trocar imagem
                        envelopeImg.src = 'aberto.png';
                        
                        // Animação suave para aumentar significativamente o tamanho da carta
                        envelopeImg.style.maxWidth = '850px'; // Aproximadamente o dobro
                        envelopeImg.style.width = '95vw';
                        envelopeContainer.style.animation = 'none'; // Para de flutuar
                        envelopeContainer.classList.remove('envelope-hover');
                        
                        // Sumir os textos externos
                        textContainer.style.opacity = '0';
                        setTimeout(() => {
                            textContainer.remove();
                        }, 1500);
                        
                        // Iniciar a máquina de escrever
                        setTimeout(() => {
                            messageContainer.style.opacity = '1';
                            
                            const phrases = [
                                "Se você está vendo isso...",
                                "é porque conseguiu encontrar...",
                                "a chave do meu coração ❤️"
                            ];
                            
                            let currentPhrase = 0;
                            let currentChar = 0;
                            let currentLineElement = null;
                            
                            function typeWriter() {
                                if (currentPhrase < phrases.length) {
                                    if (currentChar === 0) {
                                        currentLineElement = document.createElement('div');
                                        textContentP.appendChild(currentLineElement);
                                    }
                                    if (currentChar < phrases[currentPhrase].length) {
                                        currentLineElement.innerHTML += phrases[currentPhrase].charAt(currentChar);
                                        currentChar++;
                                        setTimeout(typeWriter, 50); // Velocidade de digitação
                                    } else {
                                        currentPhrase++;
                                        currentChar = 0;
                                        setTimeout(typeWriter, 800); // Pausa entre frases
                                    }
                                } else {
                                    // Aguarda 3 segundos após finalizar antes de fazer o fade para preto
                                    setTimeout(() => {
                                        const finalFade = document.createElement('div');
                                        finalFade.style.position = 'fixed';
                                        finalFade.style.top = '0';
                                        finalFade.style.left = '0';
                                        finalFade.style.width = '100vw';
                                        finalFade.style.height = '100vh';
                                        finalFade.style.backgroundColor = '#000';
                                        finalFade.style.zIndex = '9999';
                                        finalFade.style.opacity = '0';
                                        finalFade.style.transition = 'opacity 2.5s ease-in-out'; // Transição cinematográfica
                                        document.body.appendChild(finalFade);
                                        
                                        requestAnimationFrame(() => {
                                            finalFade.style.opacity = '1';
                                        });
                                        
                                        setTimeout(() => {
                                            window.location.href = 'site.html';
                                        }, 2500);
                                    }, 3000); // Reduzido para 3 segundos conforme solicitado
                                }
                            }
                            
                            typeWriter();
                        }, 1200); // Espera a carta abrir completamente e crescer para começar
                    });

                }, 2500); // Aguarda o primeiro fade para preto terminar
            }, 2000); // Aguarda 2 segundos contemplando a foto de fundo inicial
        });
    }
});
