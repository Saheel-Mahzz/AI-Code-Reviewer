import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({});

export async function GET() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: 'Say,"Hello, I am ready for the code audit"',
    });
    // const response = await ai.models.list();
    return NextResponse.json({
      success: true,
      result: response.text,
    });
    // const response = await ai.models.list();

    // // Exact model names list garera JSON ma pathauchha
    // const modelNames = response.models
    //   ? response.models.map((m: any) => m.name)
    //   : response;

    // return NextResponse.json({
    //   success: true,
    //   working_models: modelNames,
    // });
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

    // AI System Prompt Strategy
    // const prompt = `
    // Timi euta Expert Senior Code Auditor hau.
    // Yo tala ko code check gara ra simple Markdown format ma answer deu:
    // 1. Bugs/Security Risk k chha?
    // 2. Code Quality & Performance Optimization
    // 3. Better Refactored Code (Short example)

    // Code to Audit:
    // \`\`\`
    // ${code}
    // \`\`\`
    // `;
    const prompt = `
You are an Expert Senior Code Auditor.
Analyze the following code and provide a response strictly in English using clean Markdown format:

1. Bugs & Security Risks
2. Code Quality & Performance Optimization
3. Refactored Code Example

Code to Audit:
\`\`\`
${code}
\`\`\`

Note: Do not use any language other than English.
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
