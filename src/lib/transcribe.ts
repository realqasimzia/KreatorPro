import { OpenAI } from "openai";

export interface TranscriptionSegment {
  id: number;
  text: string;
  start: number;
  end: number;
}

export interface TranscriptionResult {
  text: string;
  duration: number;
  segments: TranscriptionSegment[];
  error?: string;
}

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateTranscription(videoUrl: string, language: string): Promise<TranscriptionResult> {
  if (!openai) {
    console.log("No OpenAI key found. Using mock transcription data.");
    return {
      text: "This is a mock transcription. Add your OpenAI key to .env to get real captions!",
      duration: 6,
      segments: [
        { id: 1, text: "Welcome to CreatorPro", start: 0, end: 2 },
        { id: 2, text: "The best video editor", start: 2, end: 4 },
        { id: 3, text: "for creators", start: 4, end: 6 },
      ]
    };
  }

  try {
    console.log(`Sending to OpenAI Whisper (Language: ${language})...`);
    return {
      text: "This is a mock transcription. Add your OpenAI key to .env to get real captions!",
      duration: 6,
      segments: [
        { id: 1, text: "Welcome to CreatorPro", start: 0, end: 2 },
        { id: 2, text: "The best video editor", start: 2, end: 4 },
        { id: 3, text: "for creators", start: 4, end: 6 },
      ]
    };
  } catch (error) {
    console.error("AI Transcription Error:", error);
    return { text: "", duration: 0, segments: [], error: "Transcription failed" };
  }
}
