// Get profile ID from URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// DOM elements
const messages = document.getElementById("messages");
const input = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const chatName = document.getElementById("chat-name");

let profile = null;

// Load profile from JSON
fetch("profiles.json")
  .then(res => res.json())
  .then(data => {
    profile = data.profiles.find(p => p.id == id);
    if (!profile) return;
    if (chatName) chatName.textContent = profile.name;
    if (document.getElementById("chat-avatar")) {
      document.getElementById("chat-avatar").src = `images/${profile.photos[0]}`;
    }
    document.title = profile.name;
    if (chatName) chatName.textContent = profile.name;

    startConversation();
  });

// Start with some fake messages
function startConversation() {
//   addMessage("","match");
  setTimeout(() => addMessage("hows ur day", "match"), 700);
}

// Send button
sendBtn.addEventListener("click", sendMessage);

// Press Enter
input.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});

// Send a message
function sendMessage() {
  const text = input.value.trim();
  if (!text) return;

  addMessage(text, "user");
  input.value = "";

//   fakeReply();
}

// Add a message bubble
function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `msg ${type}`;
  msg.innerText = text;
  messages.appendChild(msg);

  // Auto-scroll to bottom
  messages.scrollTop = messages.scrollHeight;
}

// Fake reply system
function fakeReply() {
  const replies = [
    "Haha fair.",
    "Tell me more.",
    "That's funny.",
    "I like that.",
    "Wait seriously?",
    "You're trouble 😄",
    "Ok that made me laugh."
  ];

  const delay = 900 + Math.random() * 1200;

  setTimeout(() => {
    const reply = replies[Math.floor(Math.random() * replies.length)];
    addMessage(reply, "match");
  }, delay);
}