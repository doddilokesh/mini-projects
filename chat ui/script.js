const contacts = [
    { id: 1, name: 'Alice Johnson', status: 'online', about: 'Hey there! I am using Chat App', phone: '+1 234 567 8900', avatar: 'A', lastMsg: 'See you tomorrow!', time: '10:30 AM', unread: 2 },
    { id: 2, name: 'Bob Smith', status: 'offline', about: 'Busy', phone: '+1 234 567 8901', avatar: 'B', lastMsg: 'Thanks for the help', time: 'Yesterday', unread: 0 },
    { id: 3, name: 'Carol White', status: 'online', about: 'Available', phone: '+1 234 567 8902', avatar: 'C', lastMsg: 'That sounds great!', time: '9:15 AM', unread: 5 },
    { id: 4, name: 'David Brown', status: 'offline', about: 'At work', phone: '+1 234 567 8903', avatar: 'D', lastMsg: 'Let me check', time: 'Monday', unread: 0 },
    { id: 5, name: 'Emma Davis', status: 'online', about: 'Coffee lover ☕', phone: '+1 234 567 8904', avatar: 'E', lastMsg: 'Perfect!', time: '11:45 AM', unread: 1 }
];

let currentChat = null;
let messages = {};

const emojis = ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐','😕','😟','🙁','☹️','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','👍','👎','👌','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','👇','☝️','✋','🤚','🖐️','🖖','👋','🤝','💪','🙏','❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','🔥','✨','💫','⭐','🌟','💯','🎉','🎊','🎈','🎁','🏆','🥇','🥈','🥉'];

function initializeMessages() {
    contacts.forEach(contact => {
        messages[contact.id] = [
            { text: contact.lastMsg, sent: false, time: contact.time, status: '✓✓' }
        ];
    });
}

function renderChatList(filter = '') {
    const chatList = document.getElementById('chatList');
    chatList.innerHTML = '';
    
    const filtered = contacts.filter(c => 
        c.name.toLowerCase().includes(filter.toLowerCase())
    );
    
    filtered.forEach(contact => {
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${currentChat?.id === contact.id ? 'active' : ''}`;
        chatItem.innerHTML = `
            <div class="avatar" style="background: linear-gradient(135deg, ${getGradient(contact.id)})">${contact.avatar}</div>
            <div class="chat-info">
                <div class="chat-info-header">
                    <h4>${contact.name}</h4>
                    <span class="chat-time">${contact.time}</span>
                </div>
                <div class="chat-preview">
                    ${contact.lastMsg}
                    ${contact.unread > 0 ? `<span class="unread-badge">${contact.unread}</span>` : ''}
                </div>
            </div>
        `;
        chatItem.onclick = () => openChat(contact);
        chatList.appendChild(chatItem);
    });
}

function getGradient(id) {
    const gradients = [
        '#667eea 0%, #764ba2 100%',
        '#f093fb 0%, #f5576c 100%',
        '#4facfe 0%, #00f2fe 100%',
        '#43e97b 0%, #38f9d7 100%',
        '#fa709a 0%, #fee140 100%'
    ];
    return gradients[id % gradients.length];
}

function openChat(contact) {
    currentChat = contact;
    contact.unread = 0;
    
    document.getElementById('chatName').textContent = contact.name;
    document.getElementById('chatStatus').textContent = contact.status;
    document.getElementById('chatStatus').className = `status ${contact.status}`;
    document.getElementById('headerAvatar').style.background = `linear-gradient(135deg, ${getGradient(contact.id)})`;
    document.getElementById('headerAvatar').textContent = contact.avatar;
    
    renderMessages();
    renderChatList();
    
    document.querySelector('.sidebar').classList.add('hidden');
}

function renderMessages() {
    const container = document.getElementById('messagesContainer');
    container.innerHTML = '';
    
    if (!currentChat) return;
    
    const chatMessages = messages[currentChat.id] || [];
    chatMessages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.sent ? 'sent' : 'received'}`;
        messageDiv.innerHTML = `
            <div class="message-bubble">
                <div class="message-content">${msg.text}</div>
                <div class="message-meta">
                    <span>${msg.time}</span>
                    ${msg.sent ? `<span class="message-status">${msg.status}</span>` : ''}
                </div>
            </div>
        `;
        container.appendChild(messageDiv);
    });
    
    container.scrollTop = container.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById('messageInput');
    const text = input.value.trim();
    
    if (!text || !currentChat) return;
    
    const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    
    messages[currentChat.id].push({
        text: text,
        sent: true,
        time: time,
        status: '✓'
    });
    
    input.value = '';
    input.style.height = 'auto';
    renderMessages();
    
    setTimeout(() => {
        const lastMsg = messages[currentChat.id][messages[currentChat.id].length - 1];
        lastMsg.status = '✓✓';
        renderMessages();
    }, 1000);
    
    simulateReply();
}

function simulateReply() {
    const typingIndicator = document.getElementById('typingIndicator');
    typingIndicator.classList.add('active');
    
    setTimeout(() => {
        typingIndicator.classList.remove('active');
        
        const replies = [
            'That sounds good!',
            'I agree with you',
            'Let me think about it',
            'Sure, no problem!',
            'Thanks for letting me know',
            'Interesting point!',
            'I\'ll get back to you soon',
            'Absolutely!',
            'Got it, thanks!'
        ];
        
        const time = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        messages[currentChat.id].push({
            text: replies[Math.floor(Math.random() * replies.length)],
            sent: false,
            time: time,
            status: '✓✓'
        });
        
        renderMessages();
        updateChatPreview();
    }, 2000 + Math.random() * 2000);
}

function updateChatPreview() {
    const contact = contacts.find(c => c.id === currentChat.id);
    const lastMsg = messages[currentChat.id][messages[currentChat.id].length - 1];
    contact.lastMsg = lastMsg.text;
    contact.time = lastMsg.time;
    renderChatList();
}

function showProfile() {
    if (!currentChat) return;
    
    const panel = document.getElementById('profilePanel');
    document.getElementById('profileName').textContent = currentChat.name;
    document.getElementById('profilePhone').textContent = currentChat.phone;
    document.getElementById('profileAbout').textContent = currentChat.about;
    document.getElementById('profileAvatar').textContent = currentChat.avatar;
    document.getElementById('profileAvatar').style.background = `linear-gradient(135deg, ${getGradient(currentChat.id)})`;
    
    panel.classList.add('active');
}

function initEmojiPicker() {
    const picker = document.getElementById('emojiPicker');
    picker.innerHTML = emojis.map(emoji => 
        `<span onclick="insertEmoji('${emoji}')">${emoji}</span>`
    ).join('');
}

function insertEmoji(emoji) {
    const input = document.getElementById('messageInput');
    input.value += emoji;
    input.focus();
}

document.getElementById('searchInput').addEventListener('input', (e) => {
    renderChatList(e.target.value);
});

document.getElementById('messageInput').addEventListener('input', (e) => {
    e.target.style.height = 'auto';
    e.target.style.height = e.target.scrollHeight + 'px';
    
    const sendIcon = document.getElementById('sendIcon');
    const micIcon = document.getElementById('micIcon');
    
    if (e.target.value.trim()) {
        sendIcon.style.display = 'block';
        micIcon.style.display = 'none';
    } else {
        sendIcon.style.display = 'none';
        micIcon.style.display = 'block';
    }
});

document.getElementById('messageInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

document.getElementById('sendBtn').addEventListener('click', sendMessage);

document.getElementById('emojiBtn').addEventListener('click', () => {
    document.getElementById('emojiPicker').classList.toggle('active');
});

document.getElementById('closeProfile').addEventListener('click', () => {
    document.getElementById('profilePanel').classList.remove('active');
});

document.querySelector('.user-info').addEventListener('click', showProfile);

document.getElementById('newChatBtn').addEventListener('click', () => {
    alert('New chat feature - Add your contact selection logic here');
});

document.getElementById('callBtn').addEventListener('click', () => {
    if (currentChat) alert(`Calling ${currentChat.name}...`);
});

document.getElementById('videoBtn').addEventListener('click', () => {
    if (currentChat) alert(`Starting video call with ${currentChat.name}...`);
});

document.addEventListener('click', (e) => {
    const emojiPicker = document.getElementById('emojiPicker');
    const emojiBtn = document.getElementById('emojiBtn');
    if (!emojiPicker.contains(e.target) && e.target !== emojiBtn) {
        emojiPicker.classList.remove('active');
    }
});

initializeMessages();
renderChatList();
initEmojiPicker();
