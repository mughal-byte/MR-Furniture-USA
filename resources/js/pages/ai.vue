<template>
    <div class="container">
        <div>
            <div v-if="!showChatResponse" class="home-page">
                <header class="header">
                    <nav class="navbar navbar-light ">
                        <div class="container-fluid">
                            <a href="#" class="chat-history text-light" data-bs-toggle="offcanvas"
                                data-bs-target="#offcanvasChatHistory" aria-controls="offcanvasChatHistory">
                                <img src="/assets/images/sidebar.png" width="25px" alt="Sidebar"
                                    class="chat-history-icon" style="margin-top: -5px;" />
                                Chat History
                            </a>
                        </div>
                    </nav>
                    <div class="offcanvas offcanvas-start" tabindex="-1" id="offcanvasChatHistory"
                        aria-labelledby="offcanvasChatHistoryLabel">
                        <div class="offcanvas-header">
                            <button type="button" class="btn-close bg-light" data-bs-dismiss="offcanvas"
                                aria-label="Close"></button>
                        </div>
                        <div class="offcanvas-body">
                            <button class="btn new-chat-btn">+ New Chat</button>
                            <h6 style="margin-left: -190px;">Recent</h6>
                            <ul class="list-group">
                                <li class="list-group-item">What's your name?</li>
                                <li class="list-group-item">What's your mind?</li>
                                <li class="list-group-item">Who are you?</li>
                                <li class="list-group-item">What are you doing?</li>
                                <li class="list-group-item">How are you?</li>
                                <li class="list-group-item">I hope you are doing well.</li>
                            </ul>
                        </div>
                    </div>
                    <button class="sales-button">
                        <img width="25px" src="/assets/images/rebort.png" alt="Icon" class="button-icon" />
                        Talk to our Sales
                    </button>
                </header>
                <main class="main-section">
                    <img src="/assets/images/main.png" alt="Finley the Robot" class="robot-image" />
                    <h2>Welcome! I'm Finley, ready to assist you in finding the perfect pieces.</h2>
                    <div class="cards">
                        <div class="card" v-for="card in cards" :key="card.id">
                            <div style="background-color: #c64864; width: 60px; height: 60px; border-radius: 50%;">
                                <img :src="card.icon" alt="Icon" class="card-icon" />
                            </div>
                            <p>{{ card.text }}</p>
                        </div>
                    </div>
                </main>
            </div>
            <div v-if="showChatResponse" class="chat-page">
                <header class="header">
                    <a href="#" class="chat-history">
                        <img src="/assets/images/sidebar.png" width="25px" alt="Sidebar" class="chat-history-icon"
                            style="margin-top: -5px;" />
                        Chat History
                    </a>
                    <button class="sales-button">
                        <img width="25px" src="/assets/images/rebort.png" alt="Icon" class="button-icon" />
                        Talk to our Sales
                    </button>
                </header>
                <main class="chat-container">
                    <div class="chat-response" v-for="(chat, index) in chatHistory" :key="index">
                        <div v-if="chat.sender === 'user'" class="user-message">
                            <img :src="userImage" alt="User Image" class="user-image" />
                            <span class="user-text ms-3">{{ chat.message }}</span>
                        </div>
                        <div v-else class="ai-message">
                            <img :src="aiImage" alt="AI Image" class="ai-image" />
                            <span class="ai-text ms-2">{{ chat.message }}</span>
                        </div>
                    </div>

                    <button @click="clearChat" class="clear-chat-button mb-5 mt-3">Clear Chat</button>
                </main>
            </div>
            <div class="input-container mt-5">
                <div class="input-inner-container mb-5">
                    <input type="text" placeholder="Ask your question here" class="styled-input" v-model="userInput" />
                    <img src="/assets/images/mic.png" alt="Microphone" class="input-icon" />
                </div>
                <button @click="submitQuery" class=" mb-5 styled-button">
                    <img src="/assets/images/Vector.png" alt="Button Icon" />
                </button>
            </div>
        </div>
    </div>
</template>

<script>
document.addEventListener('DOMContentLoaded', () => {
    const chatList = document.querySelector('.offcanvas-body .list-group');
    recentChats.forEach(chat => {
        const chatItem = document.createElement('li');
        chatItem.classList.add('list-group-item');

        const chatIcon = document.createElement('img');
        chatIcon.src = "/assets/images/chat-icon.png";
        chatIcon.width = 20;

        chatItem.appendChild(chatIcon);
        chatItem.appendChild(document.createTextNode(chat.title));
        chatList.appendChild(chatItem);
    });
});
export default {

    data() {
        return {
            cards: [
                { id: 1, icon: '/assets/images/sofa.png', text: 'Sorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero.' },
                { id: 2, icon: '/assets/images/321.png', text: 'Sorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero.' },
                { id: 3, icon: '/assets/images/123.png', text: 'Sorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero.' },
            ],
            products: [],
            userInput: '',
            userQuery: '',

            showChatResponse: false,
            chatHistory: [],
            userImage: '/assets/images/admin.png',
            aiImage: '/assets/images/rebort.png',
            showProducts: false
        };
    },
    methods: {
        async submitQuery() {
            this.userQuery = this.userInput.trim();
            if (this.userQuery) {
                // Update chat history with user query
                this.chatHistory.push({ sender: 'user', message: this.userQuery });
                this.userInput = ''; // Clear the input field
                this.showChatResponse = true; // Show the chat response
                this.showProducts = false; // Hide products until fetched

                if (this.isGreeting(this.userQuery)) {
                    this.aiResponse = 'Hi there! Thanks for contacting us. How can I help you today?';
                    this.chatHistory.push({ sender: 'ai', message: this.aiResponse });
                } else {

                    this.chatHistory.push({ sender: 'ai', message: this.aiResponse });

                }
            }
        },
        isGreeting(message) {
            const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
            return greetings.includes(message.toLowerCase());
        },

        clearChat() {
            this.showChatResponse = false;
            this.userQuery = '';
            this.aiResponse = '';
            this.chatHistory = [];
            this.showProducts = false;
        }
    }
};
</script>
<style scoped>
.offcanvas {
    width: 280px;
    background-color: #000080;
    color: white;
}
.offcanvas-header {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.offcanvas-title {
    font-size: 1.25rem;
}
.btn-close {
    color: white;

}
.new-chat-btn {
    background-color: #c64864;
    color: white;
    width: 100%;
    border-radius: 8px;
    margin-bottom: 1rem;
}

.new-chat-btn:hover {
    background-color: #a03d4d;
}

.list-group-item {
    background-color: #003366;
    color: white;
    border: none;
    border-radius: 8px;
    margin-bottom: 10px;
    padding: 10px 15px;
    display: flex;
    align-items: center;
}

.list-group-item:hover {
    background-color: #000080;
}

.list-group-item img {
    margin-right: 10px;
}

.header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    padding: 1rem;
    background-color: #000080;
}

.chat-history {

    text-decoration: none;
    color: white;
}

.sales-button {
    background-color: #c64864;
    color: #fff;
    border: none;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;
}

.sales-button:hover {
    background-color: #a03d4d;
}

.input-container {
    display: flex;
    align-items: center;
    max-width: 500px;
    margin: 0 auto;
}

.input-inner-container {
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    padding: 0px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    background-color: #fff;
    flex: 1;
}

.styled-input {
    border: none;
    outline: none;
    flex: 1;
    padding: 9px;
    font-size: 15px;
}

.input-icon {
    width: 20px;
    height: 20px;
    margin-right: 5px;
}

.styled-button {
    background-color: #c64864;
    border: none;
    outline: none;
    cursor: pointer;
    margin-left: 0px;
    height: 42px;
    width: 40px;
}

.styled-button img {
    width: 20px;
    height: 24px;
}

.home-page,
.chat-page {
    text-align: center;
    color: #fff;
    background-color: #000080;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.main-section {
    padding: 2rem;
}

.robot-image {
    width: 250px;
    margin-bottom: 1rem;
}

.cards {
    display: flex;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
}

.card {
    background-color: #fff;
    color: #000;
    padding: 1rem;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    width: 250px;
    text-align: center;
}

.card1 {
    background-color: #fff;
    color: #000;

}

.card-icon {
    width: 40px;
    margin-top: 10px;
    margin-bottom: 1rem;
}


.chat-container {
    width: 100%;
    max-width: 1500px;
    margin: 0 auto;
    padding: 1rem;
    background-color: #000080;
}

.chat-response {
    display: flex;
    flex-direction: column;
}

.user-message,
.ai-message {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.user-message {
    justify-content: flex-end;
}

.ai-message {
    justify-content: flex-start;
}

.user-image,
.ai-image {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-left: 10px;
}

.user-text {
    background-color: #c64864;
    color: #fff;
    padding: 10px;
    border-radius: 8px;
}

.ai-text {
    background-color: #fff;
    color: #000;
    padding: 10px;
    border-radius: 8px;
}

/* Product Cards */
.product-cards {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
    margin-top: 2rem;
}


.product-card img {
    width: 100%;
    height: auto;

}

/* Clear Chat Button */
.clear-chat-button {
    background-color: #c64864;
    color: #fff;
    border: none;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;
    margin: 1rem;
}

.clear-chat-button:hover {
    background-color: #a03d4d;
}

.offcanvas-body {
    overflow-y: auto;
    /* Enable vertical scrolling */
    max-height: calc(100vh - 100px);
    /* Adjust the height to create space for the header */
    padding-bottom: 10px;
    /* Space for padding */
}

.clear-chat-button {
    background-color: #c64864;
    color: #fff;
    border: none;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;

    width: 25%;
    /* Button width */
    background-color: #c64864;
    color: #fff;
    border: none;
    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;
    margin: 1rem;
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
}

.clear-chat-button:hover {
    background-color: #a03d4d;
}

/* Adjust the chat container to make sure the button stays at the bottom */
.chat-container {
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 150px);
    /* Ensures the chat section doesn't overflow the screen */
    overflow-y: auto;
    padding-bottom: 50px;
    /* Ensure space for the button */
}
</style>
