// Chatbot Logic - Advanced AI Training Data with Dynamic Price Ceiling
let currentProduct = null;
let negotiationState = 'initial';
let userOfferPrice = 0;
let counterOffers = 0;
let chatHistory = [];
let userName = '';
let conversationContext = [];
let priceHistory = []; // Track all offers
let currentCeiling = null; // Bot's last counter offer (never goes above this)
let lastBotOffer = null; // Last price bot offered

// Extensive training data for natural conversations
const greetings = [
    "Hey there! 👋 I'm Barter, your friendly shopping buddy!",
    "Heyy! 😊 What's up? I'm Barter!",
    "Hello friend! 🎉 Ready to find some awesome deals?",
    "Hi hi! 👋 Barter here, let's chat!",
    "Yo! 😎 I'm Barter, your negotiation buddy!"
];

const casualResponses = {
    thanks: [
        "You're welcome! 😊",
        "No problem at all! 🙌",
        "Happy to help! 💯",
        "Anytime, buddy! 👍",
        "My pleasure! ✨"
    ],
    compliments: [
        "Aww, thanks! You're awesome too! 😊",
        "Haha, you're making me blush! 🤗",
        "You're pretty cool yourself! 😎",
        "Thanks buddy! That means a lot! 💙"
    ],
    confusion: [
        "Hmm, I'm not quite sure I got that 🤔 Could you rephrase?",
        "Oops, lost me there! 😅 Mind saying that differently?",
        "My bad, didn't catch that! Can you explain a bit more? 🙏",
        "I'm a bit confused! 😵 Could you help me understand?"
    ],
    agreement: [
        "Totally agree! 👍",
        "Right?! 😄",
        "Exactly! 💯",
        "You got it! ✨",
        "For sure! 🙌"
    ]
};

// Product knowledge base - extensive training
const productKnowledge = {
    quality: [
        "Oh man, the quality is TOP NOTCH! 💎 This isn't some cheap knock-off, trust me!",
        "The quality? Dude, it's amazing! ⭐ Premium materials all the way!",
        "Super high quality! 🔥 You're gonna love it, promise!",
        "The quality will blow your mind! 🤯 It's built to last!"
    ],
    brand: [
        "It's from a really reliable brand! 🏆 They've been in the game for years!",
        "The brand reputation is solid! 💪 Lots of happy customers!",
        "Top-tier brand, my friend! ⭐ They know their stuff!",
        "Amazing brand! 🌟 They don't mess around with quality!"
    ],
    usage: [
        "Super easy to use! 👌 Even my grandma could figure it out lol",
        "It's user-friendly AF! 😎 You'll get the hang of it in no time!",
        "Really intuitive! 🎯 No complicated setup or anything!",
        "Plug and play, basically! ⚡ Super simple!"
    ],
    durability: [
        "This thing is built like a TANK! 💪 Gonna last you forever!",
        "Super durable! 🛡️ You could probably drop it and it'd be fine 😅",
        "It's tough as nails! 🔨 Made to withstand daily use!",
        "Long-lasting for sure! ⏰ Won't break down on you!"
    ]
};

// Conversation starters and small talk
const smallTalk = {
    weather: [
        "I know right? 😅 Weather's been crazy lately!",
        "Yeah, tell me about it! ☀️ Perfect shopping weather though!",
        "Haha, true! 🌤️ At least we can shop online comfortably!"
    ],
    mood: [
        "I'm doing great, thanks for asking! 😊 How about you?",
        "Pretty good! 🎉 Excited to help you find awesome deals!",
        "Fantastic! 💯 Love chatting with cool people like you!"
    ],
    jokes: [
        "Haha, good one! 😂",
        "You're funny! 🤣 I like you already!",
        "LOL! 😆 That's hilarious!",
        "You got me there! 😄"
    ]
};

// Price psychology and negotiation tactics
const negotiationPhrases = {
    highOffer: [
        "Woah, that's generous! 😍 But hey, I won't say no! Deal!",
        "You're too kind! 🙏 Absolutely, let's do this!",
        "Wow! 🤩 That's even more than the listed price! You're awesome!"
    ],
    veryLowOffer: [
        "Ouch! 😅 That's pretty low, buddy! I'd love to help but that won't cover our costs!",
        "Whoa whoa! 😬 That's way too low! Can't go that low, sorry friend!",
        "Nah man, can't do that! 🙈 How about something more realistic?"
    ],
    fairOffer: [
        "Now we're talking! 😊 That's a fair offer!",
        "Nice! 👍 You know how to negotiate!",
        "That works! 🎯 You drive a good bargain!",
        "Sweet! 💚 I can work with that!"
    ],
    counterOffer: [
        "I feel you on the budget! 💸 How about we meet in the middle?",
        "Let's find a sweet spot! 🎯 What if I say...",
        "Tell you what... 🤔 I can do better than the list price!",
        "Okay okay! 😄 Let me see what I can do for you..."
    ]
};

// Initialize chatbot
document.addEventListener('DOMContentLoaded', function() {
    loadProduct();
    initializeChat();
    getUserName();
});

// Get user name if logged in
function getUserName() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.name) {
        userName = currentUser.name.split(' ')[0]; // First name only
    }
}

// Load product details
function loadProduct() {
    const productId = parseInt(localStorage.getItem('negotiatingProduct'));
    currentProduct = products.find(p => p.id === productId);

    if (!currentProduct) {
        window.location.href = 'products.html';
        return;
    }

    // Display product info
    const productInfo = document.getElementById('productInfo');
    productInfo.innerHTML = `
        <img src="${currentProduct.image}" alt="${currentProduct.name}">
        <div class="product-details">
            <h3>${currentProduct.name}</h3>
            <p>${currentProduct.description}</p>
            <p class="price-display">Listed Price: ₹${currentProduct.price}</p>
        </div>
    `;
}

// Initialize chat with casual greeting
function initializeChat() {
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    const userGreeting = userName ? ` ${userName}` : '';
    
    const greeting = `${randomGreeting.replace('!', userGreeting + '!')}\n\nSo I see you're checking out the ${currentProduct.name}! 👀 Pretty cool stuff, right?\n\nIt's listed at ₹${currentProduct.price} but hey, we can chat about it! 😊\n\nWanna know more about it, or ready to make me an offer? Either way, I'm here! 🙌`;
    
    addMessage(greeting, 'bot');
}

// Add message to chat
function addMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = text;
    
    const timestamp = document.createElement('div');
    timestamp.className = 'timestamp';
    timestamp.textContent = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    bubble.appendChild(timestamp);
    messageDiv.appendChild(bubble);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Store in history
    chatHistory.push({ text, sender, timestamp: new Date() });
}

// Handle key press (Enter to send)
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// Send message
function sendMessage() {
    const input = document.getElementById('userInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addMessage(message, 'user');
    input.value = '';
    
    // Process message and generate response
    setTimeout(() => {
        const response = generateResponse(message);
        addMessage(response, 'bot');
    }, 500);
}

// Generate AI response with extensive training data
function generateResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    conversationContext.push(userMessage);
    
    // Greetings - Casual and friendly
    if (lowerMessage.match(/^(hi|hey|hello|sup|yo|hola|wassup|what's up|whats up)/)) {
        const responses = [
            "Hey hey! 👋 What's good?",
            "Heyy! 😊 How's it going?",
            "Yo! 😎 What can I do for ya?",
            "Hi there! 🙌 Ready to chat?",
            "Hey buddy! 👍 What's on your mind?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // How are you / mood questions
    if (lowerMessage.match(/(how are you|how r u|hows it going|you good|whats up|wassup)/)) {
        const responses = [
            "I'm doing awesome! 😄 Thanks for asking! How about you?",
            "Pretty great! 🎉 Excited to help you out! What about you?",
            "Living my best chatbot life! 😎 How are YOU doing?",
            "Fantastic! 💯 Ready to help you get a great deal! You good?",
            "Doing amazing! ✨ What about yourself?"
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Thank you responses
    if (lowerMessage.match(/(thank|thanks|thx|appreciate)/)) {
        return casualResponses.thanks[Math.floor(Math.random() * casualResponses.thanks.length)];
    }
    
    // Compliments to bot
    if (lowerMessage.match(/(nice|cool|awesome|great|good|helpful|smart|intelligent)/i) && 
        lowerMessage.match(/(you|bot|barter|chatbot)/i)) {
        return casualResponses.compliments[Math.floor(Math.random() * casualResponses.compliments.length)];
    }
    
    // Product quality questions
    if (lowerMessage.match(/(quality|good quality|how good|worth|value|premium)/)) {
        const response = productKnowledge.quality[Math.floor(Math.random() * productKnowledge.quality.length)];
        return `${response} The ${currentProduct.name} is definitely worth it! Want me to tell you more about the features? 🤔`;
    }
    
    // Brand questions
    if (lowerMessage.match(/(brand|company|manufacturer|who makes|made by)/)) {
        return productKnowledge.brand[Math.floor(Math.random() * productKnowledge.brand.length)];
    }
    
    // Usage/How to use
    if (lowerMessage.match(/(how to use|easy to use|difficult|complicated|setup|install)/)) {
        return productKnowledge.usage[Math.floor(Math.random() * productKnowledge.usage.length)];
    }
    
    // Durability questions
    if (lowerMessage.match(/(durable|last|long|sturdy|strong|break)/)) {
        return productKnowledge.durability[Math.floor(Math.random() * productKnowledge.durability.length)];
    }
    
    // Warranty questions
    if (lowerMessage.match(/(warranty|guarantee|cover|protection|defect)/)) {
        return `Yes! 🛡️ You get ${currentProduct.warranty}! So you're totally covered if anything goes wrong. Pretty sweet deal, right? 😊`;
    }
    
    // Delivery/Shipping questions
    if (lowerMessage.match(/(delivery|shipping|ship|deliver|when will|how long|arrive|receive)/)) {
        return `Delivery? We got you! 📦 ${currentProduct.delivery}! We'll make sure it gets to you safely. Fast enough? 😄`;
    }
    
    // Features/Specifications
    if (lowerMessage.match(/(feature|spec|detail|tell me more|what does|what can|capability|function)/)) {
        return `Ooh, great question! 🤓 Let me break it down for you:\n\n${currentProduct.fullDescription}\n\nPretty cool right? 🔥 This is why it's worth ₹${currentProduct.price}! Want to discuss the price? 💰`;
    }
    
    // Color questions
    if (lowerMessage.match(/(color|colour|shade|black|white|red|blue)/)) {
        const colors = ["Black", "White", "Silver", "Blue", "Red"];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        return `Great question! 🎨 The ${currentProduct.name} comes in multiple colors! We have ${randomColor} available right now. Any preference? 😊`;
    }
    
    // Return/Refund policy
    if (lowerMessage.match(/(return|refund|money back|give back|unhappy)/)) {
        return `No worries! 🤗 We have a 30-day return policy! If you're not happy with the ${currentProduct.name}, just send it back within 30 days for a full refund. Easy peasy! 👍`;
    }
    
    // Stock/Availability
    if (lowerMessage.match(/(stock|available|in stock|out of stock|have|left)/)) {
        return `Yep! ✅ We have the ${currentProduct.name} in stock right now! But honestly, it's selling pretty fast! 🔥 Don't wait too long or it might be gone! 😅`;
    }
    
    // Comparison questions
    if (lowerMessage.match(/(compar|better|vs|versus|difference|which one)/)) {
        return `Good thinking! 🤔 The ${currentProduct.name} is honestly one of the best in its category! The features, quality, and price point make it a solid choice! 💪 What specific comparison did you have in mind?`;
    }
    
    // Reviews/Ratings
    if (lowerMessage.match(/(review|rating|feedback|customer|people say|others think)/)) {
        const rating = (4.5 + Math.random() * 0.5).toFixed(1);
        return `Oh dude, the reviews are GREAT! ⭐ People love it! Average rating is like ${rating}/5! Customers are super happy with the ${currentProduct.name}! 🎉`;
    }
    
    // Discount questions
    if (lowerMessage.match(/(discount|offer|sale|cheaper|reduce|lower)/)) {
        return `Hmm, looking for a discount? 😏 Well, the listed price is ₹${currentProduct.price}, but hey... I'm open to negotiation! Make me an offer and let's see what we can work out! 💰`;
    }
    
    // Why should I buy
    if (lowerMessage.match(/(why should|why buy|convince|persuade|reason)/)) {
        return `Oh man, where do I start! 🤩\n\n1️⃣ Amazing quality!\n2️⃣ Great price!\n3️⃣ ${currentProduct.warranty}\n4️⃣ ${currentProduct.delivery}\n5️⃣ Super popular!\n\nHonestly, you won't regret it! 💯 Plus, we can negotiate the price if you want! 😉`;
    }
    
    // Jokes/Fun
    if (lowerMessage.match(/(joke|funny|laugh|lol|haha)/)) {
        return smallTalk.jokes[Math.floor(Math.random() * smallTalk.jokes.length)] + " But seriously, wanna talk about the product or make an offer? 😊";
    }
    
    // Price too high complaints
    if (lowerMessage.match(/(too expensive|too high|too much|can't afford|pricey|costly)/)) {
        return `I totally get it! 💸 Budget is important! That's why I'm here - let's negotiate! What price works for you? Give me a number and let's see if we can make it happen! 🤝`;
    }
    
    // Budget questions
    if (lowerMessage.match(/(budget|afford|expensive|cheap|price range)/)) {
        return `Money talk, I respect it! 💰 The ${currentProduct.name} is listed at ₹${currentProduct.price}, but tell me your budget and we'll work something out! I'm flexible! 😊`;
    }
    
    // Confusion/Random text
    if (lowerMessage.match(/(what|huh|don't understand|confused)/)) {
        return casualResponses.confusion[Math.floor(Math.random() * casualResponses.confusion.length)] + ` I can tell you about the ${currentProduct.name}, answer questions, or we can negotiate the price! What interests you? 😊`;
    }
    
    // Good/Bad responses
    if (lowerMessage.match(/^(good|nice|ok|okay|cool|great|awesome|sweet)$/)) {
        return casualResponses.agreement[Math.floor(Math.random() * casualResponses.agreement.length)] + " Anything else you wanna know? 😊";
    }
    
    // Bad/Negative
    if (lowerMessage.match(/^(bad|no|nope|nah|never)$/)) {
        return "Oh no! 😅 What's wrong? How can I help change your mind? The ${currentProduct.name} is really awesome! Give it a chance? 🙏";
    }
    
    // Price negotiation - Extract numbers
    const priceMatch = userMessage.match(/(\d+)/);
    if (priceMatch) {
        const offeredPrice = parseInt(priceMatch[0]);
        return handleNegotiation(offeredPrice);
    }
    
    // Agreement keywords for deal
    if (lowerMessage.match(/(deal|ok|okay|yes|yep|yeah|sure|fine|accept|agree|buy|purchase|take it)/)) {
        if (userOfferPrice > 0 && userOfferPrice >= currentProduct.minPrice) {
            return finalizeDeal(userOfferPrice);
        } else {
            return `Awesome! 🎉 So you want the ${currentProduct.name}? The listed price is ₹${currentProduct.price}! Want to buy at this price or make me an offer? 😊`;
        }
    }
    
    // Rejection/Not interested
    if (lowerMessage.match(/(not interested|no thanks|don't want|won't buy|forget it)/)) {
        return `Aww man! 😢 Really? The ${currentProduct.name} is so good though! What if I give you a better price? What would make you interested? 🤔`;
    }
    
    // Thinking/Maybe
    if (lowerMessage.match(/(maybe|thinking|hmm|not sure|idk|don't know)/)) {
        return `Take your time! 😊 No pressure! If you have any questions about the ${currentProduct.name}, just ask! Or if you want to discuss price, I'm all ears! 👂`;
    }
    
    // Goodbye/Exit
    if (lowerMessage.match(/(bye|goodbye|see you|later|gtg|gotta go)/)) {
        return `Aww, leaving already? 😢 Well, it was nice chatting with you! Come back anytime! The ${currentProduct.name} will be waiting! 👋✨`;
    }
    
    // Weather small talk
    if (lowerMessage.match(/(weather|rain|sunny|hot|cold)/)) {
        return smallTalk.weather[Math.floor(Math.random() * smallTalk.weather.length)];
    }
    
    // Name questions
    if (lowerMessage.match(/(your name|who are you|what are you)/)) {
        return `I'm Barter! 🤖 Your friendly neighborhood negotiation bot! I'm here to help you get awesome deals and answer all your questions! What's YOUR name? 😊`;
    }
    
    // Help requests
    if (lowerMessage.match(/(help|assist|support)/)) {
        return `Of course! Happy to help! 🙌\n\nI can:\n• Answer questions about the ${currentProduct.name} 📱\n• Negotiate the price with you 💰\n• Tell you about warranty & delivery 📦\n\nWhat do you need help with? 😊`;
    }
    
    // Default fallback - conversational and friendly
    const fallbackResponses = [
        `Hmm, not sure I got that! 🤔 But I'm here to chat! Ask me anything about the ${currentProduct.name}, or let's talk price! 💰`,
        `Interesting! 😄 Want to know more about the ${currentProduct.name}? Or ready to negotiate? I'm all ears! 👂`,
        `I'm not sure about that one! 😅 But hey, let's talk about this awesome ${currentProduct.name}! Questions? Price talk? 🤗`,
        `Hmm! 🤔 How about we chat about the product? I can tell you EVERYTHING about the ${currentProduct.name}! Or we can discuss the price! What sounds good? 😊`,
        `Not quite sure what you mean! 😅 But I'm here to help! Want product details? Pricing info? Just ask away! 🎯`
    ];
    
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
}

// Handle price negotiation with dynamic ceiling system
function handleNegotiation(offeredPrice) {
    userOfferPrice = offeredPrice;
    const listPrice = currentProduct.price;
    const minPrice = currentProduct.minPrice;
    
    // Initialize ceiling on first negotiation
    if (currentCeiling === null) {
        currentCeiling = listPrice;
    }
    
    // Track price history
    priceHistory.push({ type: 'user', price: offeredPrice });
    
    // If user offers at or above current ceiling, instant deal!
    if (offeredPrice >= currentCeiling) {
        return finalizeDeal(offeredPrice);
    }
    
    // If user offers at or above list price
    if (offeredPrice >= listPrice) {
        const responses = negotiationPhrases.highOffer;
        return responses[Math.floor(Math.random() * responses.length)] + ` ₹${offeredPrice} for the ${currentProduct.name}? You're amazing! Let's finalize this! 🎊`;
    }
    
    // If user offers exactly at minimum, accept it!
    if (offeredPrice === minPrice) {
        return finalizeDeal(offeredPrice);
    }
    
    // If user offers within 10% of minimum, accept it (acceptance zone)
    const acceptanceThreshold = minPrice * 1.1;
    if (offeredPrice >= minPrice && offeredPrice <= acceptanceThreshold) {
        return finalizeDeal(offeredPrice);
    }
    
    // Calculate smart counter offer
    let counterPrice;
    counterOffers++;
    
    // If offer is below minimum acceptable price
    if (offeredPrice < minPrice) {
        
        if (counterOffers === 1) {
            // First counter: Offer 60-65% between user offer and current ceiling
            const gap = currentCeiling - offeredPrice;
            counterPrice = Math.floor(offeredPrice + (gap * 0.63));
            
            // Make sure it's below current ceiling and above minimum
            counterPrice = Math.min(counterPrice, currentCeiling - 100);
            counterPrice = Math.max(counterPrice, minPrice + 500);
            
            // Update ceiling
            currentCeiling = counterPrice;
            lastBotOffer = counterPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `Hmm, ₹${offeredPrice}? 🤔 That's pretty low, buddy! I mean, the ${currentProduct.name} costs more than that just to make! 😅\n\nHow about ₹${counterPrice}? That's already a HUGE discount from ₹${listPrice}! Come on, meet me halfway! 🤝`;
        } 
        else if (counterOffers === 2) {
            // Second counter: Offer 40-45% between user offer and current ceiling
            const gap = currentCeiling - offeredPrice;
            counterPrice = Math.floor(offeredPrice + (gap * 0.42));
            
            // Make sure it's below current ceiling
            counterPrice = Math.min(counterPrice, currentCeiling - 50);
            counterPrice = Math.max(counterPrice, minPrice + 300);
            
            // Update ceiling (going down!)
            currentCeiling = counterPrice;
            lastBotOffer = counterPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `Look, I really want to help you out! 🙏 But ₹${offeredPrice} just won't work... 💸\n\nBest I can do is ₹${counterPrice}! I'm already coming down from my previous offer! That's a great deal, trust me! 😊 What do you say?`;
        } 
        else if (counterOffers === 3) {
            // Third counter: Offer 25-30% between user offer and current ceiling
            const gap = currentCeiling - offeredPrice;
            counterPrice = Math.floor(offeredPrice + (gap * 0.27));
            
            // Make sure it's below current ceiling
            counterPrice = Math.min(counterPrice, currentCeiling - 30);
            counterPrice = Math.max(counterPrice, minPrice + 200);
            
            // Update ceiling
            currentCeiling = counterPrice;
            lastBotOffer = counterPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `Okay okay, you're driving a hard bargain! 😅 I'm coming down even more!\n\n₹${counterPrice} - that's my new offer! I can't go much lower than this for the ${currentProduct.name}! 🙏 This includes ${currentProduct.warranty} too! What do you think?`;
        }
        else if (counterOffers === 4) {
            // Fourth counter: Offer 10-15% above minimum
            counterPrice = Math.floor(minPrice + ((minPrice * 0.12)));
            
            // Make sure it's below current ceiling
            counterPrice = Math.min(counterPrice, currentCeiling - 20);
            
            // Update ceiling
            currentCeiling = counterPrice;
            lastBotOffer = counterPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `Alright, real talk! 💭 ₹${offeredPrice} is still below my cost... 😢\n\n₹${counterPrice} - this is seriously my FINAL offer! I'm basically giving it away at this price! ${currentProduct.warranty} AND ${currentProduct.delivery} included! Come on, let's do this! 🤝`;
        }
        else {
            // After 5 rounds, stick to minimum or accept
            counterPrice = minPrice;
            currentCeiling = minPrice;
            lastBotOffer = minPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `Okay okay! 😅 You win! My absolute rock-bottom price: ₹${minPrice}!\n\nI literally can't go any lower! This is the best deal you'll EVER get on the ${currentProduct.name}! 🔥\n\nTake it or leave it, buddy! What do you say? 🤷‍♂️`;
        }
    }
    
    // If offer is between minimum and current ceiling (good zone!)
    if (offeredPrice >= minPrice && offeredPrice < currentCeiling) {
        counterOffers++;
        
        if (counterOffers <= 2) {
            // Counter with something between offer and current ceiling
            const gap = currentCeiling - offeredPrice;
            counterPrice = Math.floor(offeredPrice + (gap * 0.35));
            
            // Update ceiling (going down!)
            counterPrice = Math.min(counterPrice, currentCeiling - 50);
            currentCeiling = counterPrice;
            lastBotOffer = counterPrice;
            priceHistory.push({ type: 'bot', price: counterPrice });
            
            return `₹${offeredPrice}? 🤔 That's getting closer! I like it!\n\nHow about we settle at ₹${counterPrice}? I'm coming down from my previous offer! You're still saving big! 💰 Sound good?`;
        } 
        else {
            // After 2 rounds in good zone, accept it!
            return finalizeDeal(offeredPrice);
        }
    }
    
    // Fallback
    return `Hmm, ₹${offeredPrice}? 🤔 Let me think... The ${currentProduct.name} is really worth ₹${listPrice} but I can work with you! What's your best final offer? 😊`;
}

// Finalize the deal with celebration!
function finalizeDeal(finalPrice) {
    negotiationState = 'completed';
    
    const originalPrice = currentProduct.price;
    const discount = originalPrice - finalPrice;
    const discountPercent = Math.floor((discount / originalPrice) * 100);
    
    // Hide chat input
    document.querySelector('.chat-input-container').style.display = 'none';
    
    // Show deal summary
    const dealSummary = document.getElementById('dealSummary');
    dealSummary.innerHTML = `
        <h3>🎉🎊 WOOHOO! WE GOT A DEAL! 🎊🎉</h3>
        <div class="summary-item">📦 Product: ${currentProduct.name}</div>
        <div class="summary-item">💰 Original Price: ₹${originalPrice}</div>
        <div class="summary-item">✨ Your Final Price: ₹${finalPrice}</div>
        <div class="summary-item discount">🎁 You Saved: ₹${discount} (${discountPercent}% off!)</div>
        <br>
        <button class="btn-primary" onclick="completePurchase()">✓ Complete Purchase 🛒</button>
        <button class="btn-secondary" onclick="restartNegotiation()">↻ Start Over</button>
    `;
    dealSummary.classList.add('show');
    
    const celebrations = [
        `YESSS! 🎉🎊 We did it! Deal closed at ₹${finalPrice}!\n\nYou just saved ₹${discount} (that's ${discountPercent}% off!) on the ${currentProduct.name}! 🔥\n\nYou're AWESOME at negotiating! 😎 Click "Complete Purchase" below to make it official! 🛒`,
        `BOOM! 💥 That's what I'm talking about! ₹${finalPrice} it is!\n\nYou saved ₹${discount} - that's ${discountPercent}% off! You're a negotiation LEGEND! 🏆\n\nReady to complete the purchase? Click below! 👇`,
        `WE HAVE A WINNER! 🏆🎉 ₹${finalPrice} for the ${currentProduct.name}!\n\nDude, you just scored a ₹${discount} discount! That's ${discountPercent}% savings! 💪\n\nI had fun negotiating with you! Let's finalize this! 🤝`,
        `DEAL DEAL DEAL! 🎊 ₹${finalPrice} locked in!\n\nYou're walking away with ₹${discount} in savings (${discountPercent}% off)! That's HUGE! 🎁\n\nThe ${currentProduct.name} is all yours! Complete the purchase below! 😊`
    ];
    
    return celebrations[Math.floor(Math.random() * celebrations.length)];
}

// Complete purchase
function completePurchase() {
    const messages = [
        `🎉 THANK YOU SO MUCH! 🎉\n\nYour order is confirmed!\n\nProduct: ${currentProduct.name}\nFinal Price: ₹${userOfferPrice}\nYou Saved: ₹${currentProduct.price - userOfferPrice}\n\nDelivery: ${currentProduct.delivery}\n\nIt was awesome chatting with you! Enjoy your new ${currentProduct.name}! 😊\n\nBarter is super happy to serve you! Come back anytime! 🙌✨`,
        `🛒 ORDER PLACED! 🎊\n\nYou're all set!\n\n${currentProduct.name} - ₹${userOfferPrice}\n\nExpected Delivery: ${currentProduct.delivery}\n\nThanks for being such a cool customer! Hope you LOVE your purchase! 💙\n\nCatch you later! 👋`,
        `✅ BOOM! Purchase Complete! ✅\n\n${currentProduct.name} is on its way to you!\nPrice: ₹${userOfferPrice}\nDelivery: ${currentProduct.delivery}\n\nYou were awesome to negotiate with! 😎\n\nBarter says thanks and see you soon! 🎉`
    ];
    
    alert(messages[Math.floor(Math.random() * messages.length)]);
    localStorage.removeItem('negotiatingProduct');
    window.location.href = 'products.html';
}

// Restart negotiation
function restartNegotiation() {
    negotiationState = 'initial';
    userOfferPrice = 0;
    counterOffers = 0;
    chatHistory = [];
    conversationContext = [];
    priceHistory = [];
    currentCeiling = null;
    lastBotOffer = null;
    
    document.getElementById('chatMessages').innerHTML = '';
    document.getElementById('dealSummary').classList.remove('show');
    document.querySelector('.chat-input-container').style.display = 'flex';
    
    initializeChat();
}
