import { NextResponse } from 'next/server';
import { OpenAI } from "openai";

export const runtime = 'nodejs';
export const maxDuration = 300; // 5 minutes for long videos

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const file = formData.get('video') as File;
    
    if (!file) {
      return NextResponse.json({ error: "No video file found" }, { status: 400 });
    }

    console.log(`[Transcribe API] Received: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);

    // Convert to Buffer for OpenAI
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const audioFile = new File([buffer], file.name, { type: file.type });

    // Send to OpenAI Whisper API (gpt-4o-mini-transcribe or whisper-1)
    console.log("[Transcribe API] Sending to OpenAI...");
    const transcription = await openai.audio.transcriptions.create({
      file: audioFile,
      model: "whisper-1", // Use "gpt-4o-mini-transcribe" when available in your API tier
      response_format: "verbose_json",
      timestamp_granularities: ["word", "segment"],
      language: "en", // You can make this dynamic based on user input
    });

    console.log("[Transcribe API] Transcription complete!");
    
    return NextResponse.json({ 
      success: true, 
      text: transcription.text,
      duration: transcription.duration,
      segments: transcription.segments,
      words: transcription.words
    });

  } catch (error) {
    console.error("[Transcribe API] Error:", error);
    return NextResponse.json({ error: "Transcription failed" }, { status: 500 });
  }
}