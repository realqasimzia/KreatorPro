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

// Mock Data for development without API key
const mockData: TranscriptionResult = {
  text: "This is a mock transcription. Add your OpenAI key to .env to get real captions!",
  duration: 6,
  segments: [
    { id: 1, text: "Welcome to KreatorPro", start: 0, end: 2 },
    { id: 2, text: "The best video editor", start: 2, end: 4 },
    { id: 3, text: "for creators", start: 4, end: 6 },
  ]
};

export async function generateTranscription(file: File, language: string): Promise<TranscriptionResult> {
  // If no API key, use mock data instantly
  if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "sk-fake-key-1234567890abcdef1234567890abcdef") {
    console.log("No valid OpenAI key found. Using mock transcription data.");
    await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay
    return mockData;
  }

  try {
    console.log(`Sending to API route for transcription (Language: ${language})...`);
    
    const formData = new FormData();
    formData.append('video', file);
    formData.append('language', language);

    const response = await fetch('/api/transcribe', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('API transcription failed');
    }

    const data = await response.json();
    
    return {
      text: data.text,
      duration: data.duration,
      segments: data.segments.map((seg: any, index: number) => ({
        id: index + 1,
        text: seg.text,
        start: seg.start,
        end: seg.end
      })),
    };
  } catch (error) {
    console.error("AI Transcription Error:", error);
    return { ...mockData, error: "Transcription failed, showing mock data" };
  }
}