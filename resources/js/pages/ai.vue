<template>
    <div class="container">
        <div>

            <!-- Home Page -->
            <div v-if="!showChatResponse" class="home-page">
                <header class="header">
                    <nav class="navbar navbar-light">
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

                                <li v-for="(query, index) in queries" :key="index" class="list-group-item">{{ query }}
                                </li>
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

            <!-- Chat Page -->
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

                    <div v-if="showProducts" class="products-list row">
                        <div v-for="product in productDetails" :key="product.product_id" class="col-12 col-md-4 mb-4">
                            <div class="product-card card">
                                <!-- Discount badge -->
                                <div v-if="product.salePrice" class="discount-badge">
                                    {{ Math.round((1 - product.salePrice / product.price) * 100) }}% OFF
                                </div>

                                <!-- Product image -->
                                <img :src="product.image" class="card-img-top product-image" alt="Product image">

                                <div class="card-body">
                                    <!-- Product title -->
                                    <p class="card-title">{{ product.title }}</p>

                                    <!-- Star ratings -->
                                    <div class="star-rating">
                                        <span v-for="n in 5" :key="n" class="star">★</span>
                                    </div>

                                    <!-- Price section -->
                                    <div class="price-section">
                                        <span v-if="product.salePrice" class="original-price">{{ product.price |
                                            currency }}</span>
                                        <span v-if="product.salePrice" class="sale-price">{{ product.salePrice |
                                            currency }}</span>
                                    </div>

                                    <!-- View Product button -->
                                    <a :href="product.link" target="_blank">
                                        <button class="btn btn-primary">View Product</button>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <button @click="clearChat" class="clear-chat-button">Clear Chat</button>
                </main>
            </div>

            <!-- Input Section -->
            <div class="input-container mt-5">
                <div class="input-inner-container mb-5">
                    <input type="text" placeholder="Ask your question here" class="styled-input" v-model="userInput" />

                    <div v-if="isListening" class="speech-line-container">
                        <div class="speech-line-segment"></div>
                        <div class="speech-line-segment"></div>
                        <div class="speech-line-segment"></div>
                        <div class="speech-line-segment"></div>
                        <div class="speech-line-segment"></div>
                    </div>


                    <img v-if="!isListening" src="/assets/images/mic.png" alt="Microphone" class="input-icon"
                        @click="startVoiceSearch" />
                </div>
                <button @click="submitQuery" class="mb-5 styled-button">
                    <img src="/assets/images/Vector.png" alt="Button Icon" />
                </button>
            </div>

        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            cards: [
    { id: 1, icon: '/assets/images/sofa.png', text: 'Explore our wide range of stylish and comfortable sofas.' },
    { id: 2, icon: '/assets/images/321.png', text: 'Transform your living room with elegant furniture pieces.' },
    { id: 3, icon: '/assets/images/123.png', text: 'Create a relaxing ambiance with our premium recliners.' },
],

            userInput: '',
            userQuery: '',
            aiResponse: '',
            showChatResponse: false,
            chatHistory: [],
            userImage: '/assets/images/admin.png',
            aiImage: '/assets/images/rebort.png',
            showProducts: false,
            productDetails: [],
            isListening: false,
            queries: [],
        };
    },
    methods: {
        async submitQuery() {
    this.userQuery = this.userInput.trim();
    if (this.userQuery) {
        this.chatHistory.push({ sender: 'user', message: this.userQuery });
        this.userInput = '';
        this.showChatResponse = true;

        try {

           

            const response = await axios.post('http://127.0.0.1:8000/api/get-answer', {
                client_id: "mrf_products_io_v1",
                query: this.userQuery,
            });

            console.log('API Response:', response.data);
            if (response.data && response.data.results) {

                const parsedResults = response.data.results.map(result => JSON.parse(result));


                this.productDetails = parsedResults.map(product => ({
                    title: product.product_title,
                    price: product.product_price,
                    salePrice: product.product_sale_price,
                    image: product.product_image,
                    link: product.product_link,
                }));

                console.log('Mapped Product Details:', this.productDetails);


                this.showProducts = this.productDetails.length > 0;

                if (this.showProducts) {
                    this.aiResponse = 'Here are some products related to your query:';
                    this.chatHistory.push({ sender: 'ai', message: this.aiResponse });
                } else {
                    this.aiResponse = 'No products found for your query.';
                    this.chatHistory.push({ sender: 'ai', message: this.aiResponse });
                }

                await this.storeJobQuery(this.userQuery, this.productDetails);
            } else {
                this.aiResponse = 'No results found for your query.';
                this.chatHistory.push({ sender: 'ai', message: this.aiResponse });
            }
        } catch (error) {
            console.error('Error:', error);
            this.aiResponse = 'Sorry, there was an error processing your request.';
            this.chatHistory.push({ sender: 'ai', message: this.aiResponse });
        }
    }
},
        async storeJobQuery(question, results) {
            try {
                const response = await axios.post("https://admin.mrfurnitureusa.com/api/store-query", {
                    question,
                    answer: JSON.stringify(results),
                }, {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                    },
                });

                if (response.data.status === 200) {
                    console.log("Query and results stored successfully.");
                    await this.fetchQueries(); // Update sidebar with the latest queries
                }
            } catch (error) {
                console.error("Error storing query and results:", error);
            }
        },
        async fetchQueries() {
            try {
                const response = await axios.get("https://admin.mrfurnitureusa.com/api/show-query", {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('authToken')}`,
                    },
                });

                if (response.data.status === 200) {
                    this.queries = response.data.data.map(query => query.question);
                } else {
                    console.log('No queries found.');
                }
            } catch (error) {
                console.error("Error fetching queries:", error);
            }
        },
        startVoiceSearch() {
            if (!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
                alert('Your browser does not support voice search.');
                return;
            }

            const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
            recognition.lang = 'en-US';
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            this.isListening = true;  // Activate listening mode

            recognition.start();

            recognition.onresult = (event) => {
                this.userInput = event.results[0][0].transcript;
            };

            recognition.onend = () => {
                this.isListening = false; // Stop the line animation once mic stops
            };

            recognition.onerror = (event) => {
                console.error('Voice search error:', event.error);
                this.isListening = false; // Stop the line animation on error
            };
        },
        clearChat() {
            this.chatHistory = [];
            this.showChatResponse = false;
        },
        isGreeting(query) {
            const greetings = ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'];
            return greetings.some(greeting => query.toLowerCase().includes(greeting));
        },
    }
};
</script>


<style scoped>
.speech-line-container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    /* Space between segments */
}

.speech-line-segment {
    width: 4px;
    /* Each segment width */
    height: 5px;
    /* Default height */
    background-color: #c64864;
    animation: pulse 1s infinite alternate;
}

/* Create a staggered effect with different animation delays */
.speech-line-segment:nth-child(1) {
    animation-delay: 0s;
}

.speech-line-segment:nth-child(2) {
    animation-delay: 0.1s;
}

.speech-line-segment:nth-child(3) {
    animation-delay: 0.2s;
}

.speech-line-segment:nth-child(4) {
    animation-delay: 0.3s;
}

.speech-line-segment:nth-child(5) {
    animation-delay: 0.4s;
}

/* Pulse effect to move segments up and down */
@keyframes pulse {
    0% {
        height: 20px;
        /* Normal height */
    }

    100% {
        height: 40px;
        /* Increased height */
    }
}




.products-list {
    display: flex;
    flex-wrap: wrap;
}

.product-card {
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
}

.discount-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: #8b1538;
    color: white;
    padding: 5px 10px;
    font-size: 0.9rem;
    border-radius: 5px;
    font-weight: bold;
}

.product-image {
    height: 200px;
    object-fit: cover;
    border-radius: 10px 10px 0 0;
}

.card-title {
    font-size: 1.2rem;
}

.star-rating {
    color: #ffc107;
    font-size: 1rem;

}

.price-section {
    margin-top: -10px;
    display: flex;
    align-items: center;
    gap: 90px;
    font-size: 1.1rem;
}

.sale-price {
    color: #8b1538;
    font-weight: bold;
}

.original-price {
    text-decoration: line-through;
    color: #a5a5a5;
}

.btn-primary {
    background-color: #8b1538;
    border: none;
    margin-top: 10px;
    width: 100%;
}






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

    padding: 0.5rem 1rem;
    cursor: pointer;
    border-radius: 4px;

    width: 15%;   background-color: #c64864;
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
