const socket = io();
const chatBox = document.getElementById('chat-box');
const messageInput = document.getElementById('message');
const sendBtn = document.getElementById('send');

sendBtn.addEventListener('click', () => {
  const msg = messageInput.value;
  if (msg.trim()) {
    socket.emit('chatMessage', msg);
    messageInput.value = '';
  }
});

socket.on('chatMessage', msg => {
  const div = document.createElement('div');
  div.textContent = msg;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
});