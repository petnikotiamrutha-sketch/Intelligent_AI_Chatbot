
const chatBody = document.getElementById("chatBody");
const userInput = document.getElementById("userInput");

// Add a message to the chat
function addMessage(message, sender) {
    const div = document.createElement("div");

    div.className = "message " +
        (sender === "user" ? "user-message" : "bot-message");

    div.textContent = message;
    chatBody.appendChild(div);

    chatBody.scrollTop = chatBody.scrollHeight;
}

// Send user message
function sendMessage() {
    const message = userInput.value.trim();

    if (message === "") {
        return;
    }

    addMessage(message, "user");

    userInput.value = "";

    setTimeout(() => {
        const reply = getBotResponse(message);
        addMessage(reply, "bot");
    }, 500);
}

// Quick suggestion buttons
function quickMessage(message) {
    userInput.value = message;
    sendMessage();
}

// Chatbot response system
function getBotResponse(message) {

    const text = message.toLowerCase();

    if (text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey")) {
        return "Hello! Welcome. How can I help you?";
    }

    else if (text.includes("your name")) {
        return "I am your Intelligent AI Chatbot.";
    }

    else if (text.includes("how are you")) {
        return "I am doing great! Thank you for asking.";
    }

    else if (text.includes("ai") ||
             text.includes("artificial intelligence")) {
        return "Artificial Intelligence is a technology that enables machines to perform tasks that normally require human intelligence.";
    }

    else if (text.includes("java")) {
        return "Java is an object-oriented programming language used to develop software, web applications and mobile applications.";
    }

    else if (text.includes("python")) {
        return "Python is a simple and powerful programming language used in AI, machine learning and data science.";
    }

    else if (text.includes("html")) {
        return "HTML stands for HyperText Markup Language. It is used to create the structure of web pages.";
    }

    else if (text.includes("css")) {
        return "CSS stands for Cascading Style Sheets. It is used to design and style web pages.";
    }

    else if (text.includes("javascript")) {
        return "JavaScript is a programming language used to make websites interactive.";
    }

    else if (text.includes("time")) {
        return "Current time is " +
            new Date().toLocaleTimeString();
    }

    else if (text.includes("date")) {
        return "Today's date is " +
            new Date().toLocaleDateString();
    }

    else if (text.includes("thank")) {
        return "You're welcome! Happy to help you.";
    }

    else if (text.includes("bye")) {
        return "Goodbye! Have a wonderful day.";
    }

    else if (text.includes("help")) {
        return "I can answer basic questions about AI, Java, Python, HTML, CSS and JavaScript. Try asking me!";
    }

    else {
        return "Sorry, I don't know that answer yet. Please ask me about AI, Java, Python, HTML or CSS.";
    }
}

// Clear chat history
function clearChat() {
    chatBody.innerHTML = "";

    addMessage(
        "Hello! Welcome to AI Chatbot. How can I help you today?",
        "bot"
    );
}
