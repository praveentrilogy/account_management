import { NextRequest, NextResponse } from "next/server";

// Dynamic imports for parsing libraries
async function parsePDF(buffer: Buffer): Promise<string> {
  const pdfParse = (await import("pdf-parse")).default;
  const data = await pdfParse(buffer);
  return data.text;
}

async function parseDOCX(buffer: Buffer): Promise<string> {
  const mammoth = await import("mammoth");
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const fileName = file.name.toLowerCase();
    const buffer = Buffer.from(await file.arrayBuffer());
    let content: string;

    // Parse based on file type
    if (fileName.endsWith(".pdf")) {
      content = await parsePDF(buffer);
    } else if (fileName.endsWith(".docx")) {
      content = await parseDOCX(buffer);
    } else if (fileName.endsWith(".txt")) {
      content = buffer.toString("utf-8");
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF, DOCX, or TXT file." },
        { status: 400 }
      );
    }

    // Clean up the content
    content = content
      .replace(/\r\n/g, "\n") // Normalize line endings
      .replace(/\n{3,}/g, "\n\n") // Remove excessive newlines
      .trim();

    if (!content || content.length < 50) {
      return NextResponse.json(
        { error: "Could not extract sufficient text from the document. Please ensure the file contains readable text." },
        { status: 400 }
      );
    }

    // Truncate if too long (to stay within token limits)
    const MAX_CHARS = 100000;
    if (content.length > MAX_CHARS) {
      content = content.substring(0, MAX_CHARS) + "\n\n[Document truncated due to length...]";
    }

    return NextResponse.json({
      success: true,
      content,
      charCount: content.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process the document. Please try again." },
      { status: 500 }
    );
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
