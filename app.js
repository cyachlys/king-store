// Ambil elemen DOM
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Fungsi untuk menambah chat ke UI
function addMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.innerHTML = `
        <div class="message-content">
            <strong>${sender === 'bot' ? 'KING Store AI' : 'You'}:</strong>
            ${text}
        </div>
    `;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll ke bawah
}

// Fungsi utama pengiriman pesan
function handleSendMessage() {
    const text = userInput.value.trim();
    if (text === "") return;

    addMessage(text, 'user');
    userInput.value = '';
    
    // Panggil fungsi proses (logika yang kamu buat tadi)
    processUserRequest(text);
}

// Logika Process User Request (Kode Milikmu)
function processUserRequest(request) {
    addMessage("👑 KING Store AI is searching the best price for you...", 'bot');

    fetch(`./data.php?action=fetch&q=${encodeURIComponent(request)}`)
        .then(response => response.json())
        .then(data => {
            const currentOffers = document.getElementById('currentOffers');
            currentOffers.innerHTML = ''; 
            
            if (data.length === 0) {
                currentOffers.innerHTML = '<p class="no-offers">No sellers found. Try "nasi padang" or "sweet".</p>';
                return;
            }

            data.forEach((offer, index) => {
                setTimeout(() => {
                    const isBest = (index === 0); 
                    const card = `
                        <div class="offer-card ${isBest ? 'best' : ''}">
                            ${isBest ? '<div class="best-badge">🔥 CHEAPEST (AI RECOMMENDED)</div>' : ''}
                            <div class="offer-header">
                                <span class="seller-name">${offer.seller_name}</span>
                                <span class="price">Rp ${parseInt(offer.price).toLocaleString()}</span>
                            </div>
                            <div class="offer-details">
                                <h4>${offer.item_name}</h4>
                                <p>🚚 ${offer.delivery_time} | ⭐ ${offer.rating}</p>
                            </div>
                            <button class="select-btn" onclick="alert('Order Successful! You are the KING!')">👑 SELECT</button>
                        </div>`;
                    currentOffers.innerHTML += card;
                }, index * 500);
            });
        })
        .catch(err => {
            console.error("Error fetching data:", err);
            addMessage("❌ Error connecting to PHP backend. Make sure XAMPP is ON.", 'bot');
        });
}

// Event Listeners
sendBtn.addEventListener('click', handleSendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSendMessage();
});