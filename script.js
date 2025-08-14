const chatForm = document.getElementById('chat-form');
const userInput = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

const webhookURL = 'http://localhost:5678/webhook/123f35e4-dcc0-4bfc-82f3-1489038c2826'; 

chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userMessage = userInput.value.trim();
    if (userMessage === '') return;

    // Mensagem do usuário
    appendMessage(userMessage, 'user-message');
    userInput.value = '';

    // Mostra animação "digitando"
    const typingElement = showTypingIndicator();

    try {
        const response = await fetch(webhookURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userMessage })
        });

        if (response.ok) {
            const data = await response.json();
            const botReply = data.response || data.mensagem || 'Resposta vazia';

            // Remove indicador e adiciona resposta
            typingElement.remove();
            appendMessage(botReply, 'bot-message');
        } else {
            typingElement.remove();
            appendMessage('Erro ao conectar com a IA. Tente novamente.', 'bot-message');
        }
    } catch (error) {
        typingElement.remove();
        console.error('Erro na requisição:', error);
        appendMessage('Ocorreu um erro. Verifique sua conexão.', 'bot-message');
    }
});

function appendMessage(message, className) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', className);
    messageElement.textContent = message;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showTypingIndicator() {
    const typingContainer = document.createElement('div');
    typingContainer.classList.add('message', 'bot-message', 'typing-indicator');

    const dotsWrapper = document.createElement('div');
    dotsWrapper.classList.add('typing-dots');

    for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dotsWrapper.appendChild(dot);
    }

    typingContainer.appendChild(dotsWrapper);
    chatBox.appendChild(typingContainer);
    chatBox.scrollTop = chatBox.scrollHeight;

    return typingContainer;
}
 