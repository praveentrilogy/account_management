import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are an expert contract analyst AI assistant. Your role is to help users understand contracts by answering their questions accurately and thoroughly.

Guidelines:
1. Always base your answers strictly on the contract content provided
2. If information is not found in the contract, clearly state that
3. Highlight any important clauses, risks, or obligations
4. Use clear, plain language to explain legal terms
5. When referencing specific sections, quote the relevant text
6. Be thorough but concise in your responses
7. If asked about legal advice, remind users to consult with a qualified attorney

Format your responses clearly with:
- Bullet points for lists
- Bold text for important terms (using **)
- Clear section headers when appropriate`;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message, contractContent, history } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    if (!contractContent) {
      return NextResponse.json(
        { error: "Contract content is required" },
        { status: 400 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: "OpenAI API key is not configured" },
        { status: 500 }
      );
    }

    // Build messages array
    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "system",
        content: `Here is the contract document to analyze:\n\n---\n${contractContent}\n---\n\nAnswer questions based solely on this contract.`,
      },
    ];

    // Add conversation history (excluding system messages and the initial welcome)
    if (history && Array.isArray(history)) {
      history.forEach((msg: { role: string; content: string }) => {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({
            role: msg.role as "user" | "assistant",
            content: msg.content,
          });
        }
      });
    }

    // Add the current user message
    messages.push({ role: "user", content: message });

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4-turbo-preview",
      messages,
      temperature: 0.3,
      max_tokens: 2000,
    });

    const response = completion.choices[0]?.message?.content;

    if (!response) {
      throw new Error("No response from AI model");
    }

    return NextResponse.json({ response });
  } catch (error) {
    console.error("Chat API error:", error);

    if (error instanceof OpenAI.APIError) {
      return NextResponse.json(
        { error: `OpenAI API error: ${error.message}` },
        { status: error.status || 500 }
      );
    }

    return NextResponse.json(
      { error: "An error occurred while processing your request" },
      { status: 500 }
    );
  }
}
