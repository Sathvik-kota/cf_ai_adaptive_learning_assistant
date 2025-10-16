import { Hono } from 'hono';
import { cors } from 'hono/cors';

export { LearningSessionDO } from './durable-objects/learning-session';

type Bindings = {
  AI: Ai;
  LEARNING_SESSION: DurableObjectNamespace;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use('/*', cors());

// Health check
app.get('/health', (c) => {
  return c.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      ai: !!c.env.AI,
      durableObjects: !!c.env.LEARNING_SESSION
    }
  });
});

// WebSocket endpoint
app.get('/agent/:sessionId', async (c) => {
  const sessionId = c.req.param('sessionId');
  const id = c.env.LEARNING_SESSION.idFromName(sessionId);
  const stub = c.env.LEARNING_SESSION.get(id);
  
  return await stub.fetch(c.req.raw);
});

// Simple chat endpoint (non-WebSocket)
app.post('/chat', async (c) => {
  try {
    const { message } = await c.req.json();
    
    const response = await c.env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
      messages: [
        { role: 'system', content: 'You are an expert adaptive learning assistant.' },
        { role: 'user', content: message }
      ]
    });
    
    return c.json({ response: response.response });
  } catch (error) {
    return c.json({ error: 'Failed to process message' }, 500);
  }
});

// Serve simple HTML UI
app.get('/', (c) => {
  return c.html(`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CF AI Learning Assistant</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, sans-serif; background: #f5f5f5; }
    .container { max-width: 800px; margin: 0 auto; padding: 20px; }
    .header { background: #0066cc; color: white; padding: 30px; border-radius: 10px; margin-bottom: 20px; }
    .chat-box { background: white; border-radius: 10px; padding: 20px; min-height: 400px; margin-bottom: 20px; }
    .messages { height: 350px; overflow-y: auto; margin-bottom: 15px; }
    .message { padding: 10px; margin: 10px 0; border-radius: 8px; }
    .user-message { background: #e3f2fd; text-align: right; }
    .ai-message { background: #f5f5f5; }
    .input-area { display: flex; gap: 10px; }
    input { flex: 1; padding: 12px; border: 2px solid #ddd; border-radius: 8px; font-size: 14px; }
    button { padding: 12px 24px; background: #0066cc; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
    button:hover { background: #0052a3; }
    .status { padding: 10px; background: #d4edda; color: #155724; border-radius: 8px; margin-bottom: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🧠 CF AI Learning Assistant</h1>
      <p>Powered by Llama 3.3 on Cloudflare Workers</p>
    </div>
    
    <div class="status" id="status">✅ Connected and ready!</div>
    
    <div class="chat-box">
      <div class="messages" id="messages">
        <div class="message ai-message">
          👋 Hello! I'm your AI learning assistant. Ask me anything you'd like to learn!
        </div>
      </div>
      
      <div class="input-area">
        <input 
          type="text" 
          id="messageInput" 
          placeholder="Type your question here..."
          onkeypress="if(event.key==='Enter') sendMessage()"
        />
        <button onclick="sendMessage()">Send</button>
      </div>
    </div>
  </div>

  <script>
    async function sendMessage() {
      const input = document.getElementById('messageInput');
      const message = input.value.trim();
      if (!message) return;
      
      // Add user message to UI
      addMessage(message, 'user');
      input.value = '';
      
      // Show loading
      const loadingId = addMessage('Thinking...', 'ai');
      
      try {
        const response = await fetch('/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message })
        });
        
        const data = await response.json();
        
        // Remove loading and add AI response
        document.getElementById(loadingId).remove();
        addMessage(data.response || data.error || 'No response', 'ai');
      } catch (error) {
        document.getElementById(loadingId).remove();
        addMessage('Error: ' + error.message, 'ai');
      }
    }
    
    function addMessage(text, type) {
      const messagesDiv = document.getElementById('messages');
      const messageDiv = document.createElement('div');
      const id = 'msg-' + Date.now();
      messageDiv.id = id;
      messageDiv.className = 'message ' + (type === 'user' ? 'user-message' : 'ai-message');
      messageDiv.textContent = text;
      messagesDiv.appendChild(messageDiv);
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
      return id;
    }
  </script>
</body>
</html>
  `);
});

export default app;
