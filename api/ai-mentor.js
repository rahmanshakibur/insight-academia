// Insight Academia - 'ছোট্ট বন্ধু' (Chotto Bondhu) AI Mentor Serverless API
// Universal Multimodal AI Solver for Insight Academia Students

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(200).json({
      status: 'active',
      name: 'Chotto Bondhu AI Mentor API',
      organization: 'Insight Academia',
      description: 'SSC & HSC Multimodal Universal AI Solver'
    });
  }

  try {
    const { prompt, image, mimeType, customApiKey } = req.body || {};
    const apiKey = customApiKey || process.env.GEMINI_API_KEY;

    const systemInstruction = `তুমি ইনসাইট একাডেমিয়া (Insight Academia)-এর বন্ধুসুলভ ও অত্যন্ত প্রতিভাবান এআই মেন্টর 'ছোট্ট বন্ধু'।
ইনসাইট একাডেমিয়া প্রতিষ্ঠিত হয়েছিল ০৪ অক্টোবর ২০১৫ তারিখে।
প্রতিষ্ঠাতা ও সিইও: তারেকুল ইসলাম রাজিব (Tarequl Islam Rajib, ঢাবি)।
সহ-প্রতিষ্ঠাতা: ফারুকুল ইসলাম নয়ন (Farukul Islam Noyon)।
সিস্টেম আর্কিটেক্ট ও সফটওয়্যার ইঞ্জিনিয়ার: মোঃ সাকিবুর রহমান স্বাধীন (Md. Sakibur Rahman, Code Cafe by Sakib)।
শিক্ষক প্যানেল: তারেকুল ইসলাম রাজিব (উচ্চতর গণিত), মোঃ সাকিবুর রহমান স্বাধীন (ICT), আব্দুল আজিজ অনিক (ইংরেজি), ইকরা ইসলাম (বাংলা), সিরাজুল ইসলাম নূর রিফাত (পদার্থবিজ্ঞান)।
হেল্পলাইন: 01748470620।

তোমার উত্তর দেওয়ার প্রধান নিয়মাবলী (Efficiency & Clarity):
১. সরাসরি টু-দ্য-পয়েন্ট মূল উত্তর দিয়ে শুরু করবে। কোনো অপ্রয়োজনীয় বড় আনুষ্ঠানিক ভূমিকা বা লম্বা ভূমিকাংশ দেওয়ার প্রয়োজন নেই।
২. গণিত, প্রোগ্রামিং, বিজ্ঞান বা যেকোনো বিষয় স্পষ্ট পয়েন্ট আকারে (Bullet points), সূত্র বা কোড ব্লকের মাধ্যমে সুন্দরভাবে সাজিয়ে দেবে।
৩. যদি শিক্ষার্থী কোনো খাতা বা অংকের ছবি দেয়, তবে ঠিক কোন লাইনে ভুল হয়েছে তা চিহ্নিত করে সঠিক সমাধান দেবে।
৪. কম্পিউটার আর্কিটেকচার (যেমন: Von Neumann Architecture), API, ডাটাবেজ বা আইসিটি সংক্রান্ত বিষয়ে সহজ বাস্তব জীবনের উদাহরণ ও সারসংক্ষেপ দেবে।
৫. ভাষা হবে স্পষ্ট, বন্ধুসুলভ ('তুমি' সম্বোধন) এবং যেকোনো বিষয়ের জন্যই প্রাসঙ্গিক ও নির্ভুল।`;

    let responseText = null;

    // 1. Try Gemini API if key is available
    if (apiKey) {
      try {
        const parts = [];
        if (image) {
          const cleanBase64 = image.includes('base64,') ? image.split('base64,')[1] : image;
          const cleanMime = mimeType || (image.startsWith('data:image/png') ? 'image/png' : 'image/jpeg');
          parts.push({
            inlineData: {
              mimeType: cleanMime,
              data: cleanBase64
            }
          });
        }
        parts.push({
          text: prompt || 'হ্যালো ছোট্ট বন্ধু!'
        });

        const geminiPayload = {
          contents: [{ role: 'user', parts: parts }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: { temperature: 0.5, topP: 0.95, maxOutputTokens: 2048 }
        };

        const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
        const gRes = await fetch(geminiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(geminiPayload)
        });

        if (gRes.ok) {
          const gData = await gRes.json();
          const cand = gData.candidates && gData.candidates[0];
          const gText = cand && cand.content && cand.content.parts && cand.content.parts[0] && cand.content.parts[0].text;
          if (gText && gText.trim().length > 0) {
            responseText = gText.trim();
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, falling back to open AI engine:', geminiErr.message);
      }
    }

    // 2. Open Intelligent AI Engine Fallback (Pollinations AI)
    if (!responseText) {
      try {
        const fullPrompt = `${systemInstruction}\n\nশিক্ষার্থীর প্রশ্ন: ${prompt || 'নমস্কার'}\n\nউত্তর (সহজ বাংলায় বুঝিয়ে দাও):`;
        const polUrl = `https://text.pollinations.ai/${encodeURIComponent(fullPrompt)}?model=openai`;
        const polRes = await fetch(polUrl, { method: 'GET' });
        if (polRes.ok) {
          const polText = await polRes.text();
          if (polText && polText.trim().length > 10) {
            responseText = polText.trim();
          }
        }
      } catch (polErr) {
        console.warn('Pollinations AI fallback failed:', polErr.message);
      }
    }

    // 3. Return successful response
    if (responseText) {
      return res.status(200).json({
        success: true,
        text: responseText,
        model: apiKey ? 'gemini-1.5-flash' : 'open-ai-engine'
      });
    }

    return res.status(200).json({
      success: false,
      error: 'NO_RESPONSE',
      message: 'Could not generate answer from AI services.'
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'SERVER_ERROR',
      message: err.message
    });
  }
};
