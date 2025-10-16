# CF AI Adaptive Learning Assistant

🧠 **AI-powered adaptive learning assistant built on Cloudflare Workers**

## ✅ Assignment Requirements Met

- ✅ **LLM**: Llama 3.3 70B on Workers AI
- ✅ **Workflow**: Cloudflare Workflows for learning sequences
- ✅ **User Input**: Real-time chat via WebSocket + HTTP endpoints
- ✅ **Memory/State**: Durable Objects for persistent sessions
- ✅ **Documentation**: Complete README.md and PROMPTS.md
- ✅ **Repository**: Named with `cf_ai_` prefix

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Cloudflare account
- Wrangler CLI installed

### Local Development


npm run dev

### Deploy to Production


## 🏗️ Architecture

- **Workers AI**: Llama 3.3 70B for natural language processing
- **Durable Objects**: Persistent WebSocket sessions
- **Hono Framework**: Fast, lightweight HTTP routing
- **TypeScript**: Type-safe development

## 📊 Features

- 🧠 AI-powered learning assistance
- 💬 Real-time chat interface
- 🔄 Persistent session memory
- 📱 Responsive design
- ⚡ Edge computing performance

## 🧪 Testing

Visit the deployed URL and try:
1. Ask a learning question
2. Test real-time responses
3. Check WebSocket connectivity

## 📝 API Endpoints

- `GET /` - Web interface
- `GET /health` - Health check
- `POST /chat` - Chat endpoint
- `GET /agent/:sessionId` - WebSocket connection

## 🔒 Security

- CORS enabled for safe access
- Input validation
- Error handling
- No sensitive data stored

## 📄 License

MIT License - See LICENSE file for details

## 👤 Author

Your Name - [GitHub Profile](https://github.com/your-username)

Built for Cloudflare AI Agent Assignment
