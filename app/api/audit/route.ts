import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({});

export async function GET() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: 'Say,"Hello, I am ready for the code audit"',
    });
    return NextResponse.json({
      success: true,
      result: response.text,
    });
  } catch (error) {
    console.error("Gemini API Error Detail:", error);
    return NextResponse.json({
      succes: false,
      error: "Failed to fetch response",
    });
  }
}

export async function POST(req: Request) {
  try {
    const { code } = await req.json();

    if (!code) {
      return NextResponse.json({ error: "Code empty chha!" }, { status: 400 });
    }

    const prompt = `
You are an Expert Senior Code Auditor.
Analyze the provided code adhering strictly to modern, type-safe Strict TypeScript rules.

Provide a concise response strictly in English using clean Markdown:
1. Critical Bugs & Security Vulnerabilities (Keep explanations minimal)
2. Advance Type safety and code quality: Enforce enterprise/pro-level type safety.
3. Suggested Line-by-Line Fixes: DO NOT return the full refactored file. Only show the exact lines/functions to change or replace using small code diffs/snippets.
4.Modular File Architecture Suggestions: If the provided code is too large or handles multiple concerns, suggest breaking it into separate files. Provide recommended file paths (e.g., components/, utils/, types/, app/api/) and explain what each file should contain.

Code to Review:
\`\`\`
${code}
\`\`\`
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    return NextResponse.json({
      success: true,
      auditReport: response.text,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 },
    );
  }
}
