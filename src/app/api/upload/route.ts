import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const maxDuration = 300;

export async function POST(req: Request) {
  try {
    console.log("1. Received upload request...");
    
    const formData = await req.formData();
    const file = formData.get('video') as File;
    
    if (!file) {
      return NextResponse.json({ error: "No video file found" }, { status: 400 });
    }

    console.log(`2. Processing file: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`);

    // Simulate network/AI delay so the progress bar can finish
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log("3. Mock transcription complete!");
    
    // Returning fake transcription data
    return NextResponse.json({ 
      success: true, 
      message: "Video transcribed successfully!",
      transcription: {
        text: "This is a mock transcription. Add your OpenAI key later to get real captions!",
        duration: 10.5
      }
    });

  } catch (error) {
    console.error("Backend Upload Error:", error);
    return NextResponse.json({ error: "Upload failed. Check server logs." }, { status: 500 });
  }
}