# Contract Analysis Chatbot

An AI-powered Next.js application that analyzes contracts and answers questions about them. Upload a contract document and chat with an intelligent assistant to understand key terms, obligations, risks, and more.

## Features

- **Document Upload**: Support for PDF, DOCX, and TXT files
- **AI-Powered Analysis**: Uses OpenAI's GPT-4 to analyze and understand contracts
- **Interactive Chat**: Ask questions in natural language and get detailed answers
- **Context-Aware**: Maintains conversation history for follow-up questions
- **Clean UI**: Modern, responsive interface built with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd contract-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_api_key_here
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload a Contract**: Drag and drop a contract file (PDF, DOCX, or TXT) or click to browse
2. **Ask Questions**: Type your questions about the contract in the chat interface
3. **Get Answers**: The AI will analyze the contract and provide detailed answers

### Example Questions

- "What are the key terms of this contract?"
- "What are the termination clauses?"
- "Are there any liability limitations?"
- "Summarize the payment terms"
- "What are my obligations under this contract?"
- "Are there any automatic renewal provisions?"
- "What happens in case of a breach?"

## Project Structure

```
├── app/
│   ├── api/
│   │   ├── chat/          # Chat API endpoint
│   │   │   └── route.ts
│   │   └── upload/        # File upload endpoint
│   │       └── route.ts
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page
├── components/
│   ├── ChatInterface.tsx  # Chat UI component
│   ├── ContractUpload.tsx # File upload component
│   └── Header.tsx         # Header component
├── types/
│   └── pdf-parse.d.ts     # Type declarations
└── ...config files
```

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI**: OpenAI GPT-4
- **Document Parsing**:
  - pdf-parse (PDF files)
  - mammoth (DOCX files)
- **Icons**: Lucide React

## Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `OPENAI_MODEL` | Model to use (default: gpt-4-turbo-preview) | No |

## Important Notes

- **Not Legal Advice**: This tool is for informational purposes only and should not be considered legal advice. Always consult with a qualified attorney for legal matters.
- **Document Privacy**: Documents are processed on the server but not stored permanently. However, contract content is sent to OpenAI's API for analysis.
- **Token Limits**: Very long documents (>100,000 characters) will be truncated.

## Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## License

MIT
