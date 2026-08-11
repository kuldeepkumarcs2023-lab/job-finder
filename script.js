const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");


// Send Message
function sendMessage() {

    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    // User message
    addMessage(message, "user");

    userInput.value = "";

    // Bot response
    setTimeout(() => {

        const response = getBotResponse(message);

        addMessage(response, "bot");

    }, 700);
}


// Add message
function addMessage(text, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add(
        "message",
        sender === "user"
            ? "user-message"
            : "bot-message"
    );


    const avatar = document.createElement("div");

    avatar.classList.add("avatar");

    avatar.textContent =
        sender === "user" ? "👤" : "🤖";


    const content = document.createElement("div");

    content.classList.add("message-content");

    content.innerHTML = `<p>${text}</p>`;


    messageDiv.appendChild(avatar);
    messageDiv.appendChild(content);

    chatBox.appendChild(messageDiv);


    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
}


// Simple Bot Logic
function getBotResponse(message) {

    message = message.toLowerCase();


    if (message.includes("hello") ||
        message.includes("hi")) {

        return "Hello! 👋 How can I help you?";
    }


    if (message.includes("name")) {

        return "I'm your AI Assistant 🤖";
    }


    if (message.includes("html")) {

        return "HTML is used to create the structure of web pages.";
    }


    if (message.includes("css")) {

        return "CSS is used to design and style web pages.";
    }


    if (message.includes("javascript") ||
        message.includes("js")) {

        return "JavaScript makes websites interactive and dynamic. ⚡";
    }


    if (message.includes("project")) {

        return "I can help you build web development projects! 🚀";
    }


    if (message.includes("thank")) {

        return "You're welcome! 😊";
    }


    return "Interesting! 🤔 Tell me more about that.";
}


// Send button
sendBtn.addEventListener("click", sendMessage);


// Enter key
userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});


// Clear chat
clearBtn.addEventListener("click", function() {

    chatBox.innerHTML = `
        <div class="message bot-message">

            <div class="avatar">🤖</div>

            <div class="message-content">

                <p>Chat cleared! 👋</p>
                <p>How can I help you?</p>

            </div>

        </div>
    `;

});