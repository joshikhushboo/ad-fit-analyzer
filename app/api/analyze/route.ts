import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import { fetchPageContent } from "@/lib/fetchPage";


const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { adCopy, landingUrl } = await req.json();
   const websiteContent = await fetchPageContent(landingUrl);
   console.log("Website Content:");
    console.log(websiteContent.substring(0, 500));

    const prompt = `
You are an expert Conversion Rate Optimization (CRO) analyst.

Your task is to compare an advertisement with a landing page.

IMPORTANT:
The landing page content contains navigation menus, headers, footers and other irrelevant text.
Ignore those.
Focus ONLY on the main product, offer, headline and marketing message.

Ad Copy:
${adCopy}

Landing Page Content:
${websiteContent}

Evaluate:

1. Is the same product/service being advertised?
2. Does the landing page fulfill the ad promise?
3. Is the target audience the same?
4. Are the offers consistent?
5. Are there convincing trust signals?

Score:
- 90-100 = Excellent match
- 70-89 = Good match
- 40-69 = Partial match
- 0-39 = Poor match

Return ONLY valid JSON:

{
  "score": number,
  "personaMatch": "",
  "offerMatch": "",
  "trustSignals": "",
  "recommendations": ["", "", ""]
}

Keep explanations under 20 words.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({
      result: response.text,
    });
  } catch (error) {

    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}