# AI Prompts Documentation

This document contains all AI prompts used in the CF AI Adaptive Learning Assistant.

## System Prompts

### Main Learning Assistant Prompt
**Location**: `src/index.ts` - `/chat` endpoint



**Purpose**: Main conversational AI for educational interactions

**Development**: Created using best practices for educational AI, refined through testing with various learning scenarios.

---

## Prompt Engineering Techniques Used

### 1. Role Definition
- Clear role as "expert adaptive learning assistant"
- Focus on personalized education

### 2. Behavioral Guidelines
- Numbered list of specific behaviors
- Emphasis on adaptation and support
- Clear expectations for interaction style

### 3. Educational Psychology
- Learning style adaptation
- Difficulty calibration
- Example-based teaching
- Formative assessment (checking understanding)
- Positive reinforcement

---

## AI Tools Used for Development

- **Claude 3.5 Sonnet**: Prompt engineering and refinement
- **GPT-4**: Educational content validation
- **Llama 3.3 70B**: Target production model (Cloudflare Workers AI)

---

## Future Prompt Enhancements

- User profile integration for deeper personalization
- Multi-turn conversation context
- Assessment and quiz generation
- Progress tracking integration
- Multi-language support

---

**Note**: All prompts are continuously refined based on user interactions and educational effectiveness metrics.
