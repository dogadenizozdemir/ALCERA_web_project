// Messages page: shows the messages sent from the Contact page.
const messageList = document.getElementById('message-list');
const messageCount = document.getElementById('message-count');
const searchInput = document.getElementById('search');
let allMessages = []; // every message from the server
// Turns the date from the server into an easy-to-read text, e.g. "8 Dec 2026, 14:30"
function formatDate(value) {
  
const date = new Date(value);
  
return date.toLocaleString('en-GB', {
    
day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
  
});
}
// Creates an element with a class and text. textContent is used (not innerHTML)
// so that text typed by visitors can never run as code on the admin page.
function createElement(tag, className, text) {
  
const element = document.createElement(tag);
  
element.className = className;
  
element.textContent = text;
  
return element;
}
// Builds one message card
function createMessage(message) {
  
const card = document.createElement('article');
  
card.className = 'message';
  
const top = createElement('div', 'message__top', '');
  
top.appendChild(createElement('h3', 'message__subject', message.subject));
  
top.appendChild(createElement('span', 'message__date', formatDate(message.created_at)));
  
card.appendChild(top);
  
// "From: name · email" (the email is a link that opens the mail app)
  
const from = createElement('p', 'message__from', `From: ${message.customer_name} · `);
  
const emailLink = document.createElement('a');
  
emailLink.href = `mailto:${message.email}`;
  
emailLink.textContent = message.email;
  
from.appendChild(emailLink);
  
card.appendChild(from);
  
card.appendChild(createElement('p', 'message__content', message.content));
  
return card;
}
// Shows the messages that match the search box
function renderMessages() {
  
const search = searchInput.value.trim().toLowerCase();
  
const visible = allMessages.filter((m) =>
    
`${m.customer_name} ${m.email} ${m.subject}`.toLowerCase().includes(search)
  
);
  
messageList.innerHTML = '';
  
messageCount.textContent = `${visible.length} of ${allMessages.length} messages`;
  
if (visible.length === 0) {
    
messageList.innerHTML = '<p class="admin-table__empty">No messages here.</p>';
    
return;
  
}
  
visible.forEach((message) => messageList.appendChild(createMessage(message)));
}
// Gets the messages from the server (Aleyna's API), newest first
async function loadMessages() {
  
try {
    
const response = await fetch('/api/admin/messages');
    
if (response.status === 401) {
      
window.location.href = 'login.html';
      
return;
    
}
    
if (!response.ok) throw new Error();
    
allMessages = await response.json();
    
renderMessages();
  
} catch (error) {
    
messageList.innerHTML = '<p class="admin-table__empty">Messages could not be loaded.</p>';
  
}
}
searchInput.addEventListener('input', renderMessages);
loadMessages();
