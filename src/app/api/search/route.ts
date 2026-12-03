import { NextRequest, NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    if (!GEMINI_API_KEY) {
      return NextResponse.json({ error: 'API key not configured' }, { status: 500 });
    }

    const prompt = `You are a helpful assistant that provides interconnected reading orders for books and authors.

The user searched for: "${query}"

Please provide:
1. Matching books or series for this search
2. A clear interconnected reading order (if applicable)
3. Notes about earlier series that should be read first (especially if the searched book is "Book 1" of a later series)

Format your response as JSON with this structure:
{
  "query": "${query}",
  "results": [
    {
      "title": "Book Title",
      "author": "Author Name",
      "series": "Series Name",
      "seriesPosition": 1,
      "note": "Any important note about this book"
    }
  ],
  "readingOrder": [
    {
      "order": 1,
      "title": "Book Title",
      "series": "Series Name #1",
      "reason": "Why this book is in this position"
    }
  ],
  "source": "AI + web knowledge"
}

Only return valid JSON. Do not include any other text.`;

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 2048,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API error:', errorText);
      return NextResponse.json({ error: 'AI service error' }, { status: 500 });
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Try to parse the JSON response
    let parsed;
    try {
      // Clean up the response in case it has markdown code blocks
      const cleaned = text.replace(/```json\n?|\n?```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      // If parsing fails, return a structured fallback
      parsed = {
        query,
        results: [],
        readingOrder: [],
        rawResponse: text,
        source: 'AI (response parsing failed)',
      };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}
