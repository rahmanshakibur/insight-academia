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
      description: 'SSC & HSC Multimodal Universal AI Solver',
      geminiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  }

  try {
    const { prompt, image, mimeType, customApiKey } = req.body || {};
    const apiKey = (customApiKey && String(customApiKey).trim()) || process.env.GEMINI_API_KEY;

    const systemInstruction = `তুমি ইনসাইট একাডেমিয়া (Insight Academia)-এর বন্ধুসুলভ ও অত্যন্ত প্রতিভাবান এআই মেন্টর 'ছোট্ট বন্ধু'।
ইনসাইট একাডেমিয়া প্রতিষ্ঠিত হয়েছিল ০৪ অক্টোবর ২০১৫ তারিখে।
প্রতিষ্ঠাতা ও সিইও: তারেকুল ইসলাম রাজিব (Tarequl Islam Rajib, ঢাবি)।
সহ-প্রতিষ্ঠাতা: ফারুকুল ইসলাম নয়ন (Farukul Islam Noyon)।
সিস্টেম আর্কিটেক্ট ও সফটওয়্যার ইঞ্জিনিয়ার: মোঃ সাকিবুর রহমান স্বাধীন (Md. Sakibur Rahman, Code Cafe by Sakib)।
শিক্ষক প্যানেল: তারেকুল ইসলাম রাজিব (উচ্চতর গণিত), মোঃ সাকিবুর রহমান স্বাধীন (ICT), আব্দুল আজিজ অনিক (ইংরেজি), ইকরা ইসলাম (বাংলা), সিরাজুল ইসলাম নূর রিফাত (পদার্থবিজ্ঞান), ইমাম হাসান মাহদী (জীববিজ্ঞান)।
হেল্পলাইন: 01748470620।

তোমার উত্তর দেওয়ার প্রধান নিয়মাবলী (Accuracy, Clarity & Formatting):
১. সরাসরি টু-দ্য-পয়েন্ট মূল উত্তর দিয়ে শুরু করবে। অপ্রয়োজনীয় বড় ভূমিকা দেবে না।
২. যেকোনো বিষয়—যেমন: গণিত (SSC/HSC Math), পদার্থবিজ্ঞান (Physics), রসায়ন, জীববিজ্ঞান, হিসাববিজ্ঞান (Accounting), ফিন্যান্স, আইসিটি (ICT), ইংরেজি বা বাংলা—সব বিষয়ের সঠিক ও পাঠ্যবইসম্মত সমাধান দেবে।
৩. **সূত্র ও সমীকরণ লেখার নিয়ম (খুবই জরুরি):**
   - প্রতিটি গাণিতিক, পদার্থবিজ্ঞান বা হিসাববিজ্ঞানের সূত্র অবশ্যই পরিষ্কার KaTeX / LaTeX ফরম্যাটে লিখবে:
     - ইনলাইন সূত্রের জন্য \`$ ... $\` ব্যবহার করবে (যেমন: $v = u + at$)
     - আলাদা লাইনের মূল সূত্র বা সমীকরণের জন্য \`$$ ... $$\` ব্যবহার করবে (যেমন: $$s = ut + \\frac{1}{2}at^2$$)
   - কখনোই \`[ ... ]\` বা ভাঙা ব্র্যাকেট ব্যবহার করবে না এবং টাকার অঙ্ক বোঝাতে \`$\` চিহ্ন ব্যবহার না করে বাংলায় \`৳\` বা \`টাকা\` লিখবে (যেমন: ৫,০০০ টাকা), যাতে সূত্রের \`$\`-এর সাথে মিশে না যায়।
৪. হিসাববিজ্ঞানের (Accounting) জাবেদা, খতিয়ান, রেওয়ামিল বা আর্থিক অবস্থার বিবরণী সুন্দর Markdown টেবিল ও পরিষ্কার সূত্রের মাধ্যমে উপস্থাপন করবে।
৫. যদি শিক্ষার্থী কোনো খাতা বা অংকের ছবি দেয়, তবে ঠিক কোন লাইনে ভুল হয়েছে তা চিহ্নিত করে ধাপে ধাপে সঠিক সমাধান দেবে।
৬. ভাষা হবে স্পষ্ট, বন্ধুসুলভ ('তুমি' সম্বোধন) ও শিক্ষার্থীবান্ধব।`;

    let responseText = null;
    let usedModel = null;
    let geminiErrorMsg = null;

    // 1. Primary Engine: Google Gemini API (Try active Gemini models in priority order)
    if (apiKey) {
      const geminiModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-2.0-flash-lite'];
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
        generationConfig: { temperature: 0.4, topP: 0.95, maxOutputTokens: 4096 }
      };

      for (const modelName of geminiModels) {
        try {
          const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const gRes = await fetch(geminiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(geminiPayload)
          });

          if (gRes.ok) {
            const gData = await gRes.json();
            const cand = gData.candidates && gData.candidates[0];
            const gParts = cand && cand.content && cand.content.parts;
            const gText = Array.isArray(gParts) ? gParts.map(p => p.text || '').join('\n').trim() : '';
            if (gText.length > 0) {
              responseText = gText;
              usedModel = modelName;
              break;
            }
          } else {
            const errBody = await gRes.text();
            geminiErrorMsg = `${modelName} HTTP ${gRes.status}: ${errBody.slice(0, 180)}`;
            console.warn('Gemini attempt failed:', geminiErrorMsg);
          }
        } catch (geminiErr) {
          geminiErrorMsg = geminiErr.message;
          console.warn(`Gemini ${modelName} error:`, geminiErr.message);
        }
      }
    } else {
      geminiErrorMsg = 'GEMINI_API_KEY is not configured';
    }

    // 2. Open Intelligent AI Engine Fallback (Pollinations AI) if Gemini unavailable
    if (!responseText) {
      try {
        const fullPrompt = `${systemInstruction}\n\nশিক্ষার্থীর প্রশ্ন: ${prompt || 'নমস্কার'}\n\nউত্তর (সহজ বাংলায় পরিষ্কার $...$ ও $$...$$ সূত্রে বুঝিয়ে দাও):`;
        const polUrl = `https://text.pollinations.ai/${encodeURIComponent(fullPrompt)}?model=openai`;
        const polRes = await fetch(polUrl, { method: 'GET' });
        if (polRes.ok) {
          const polText = await polRes.text();
          if (polText && polText.trim().length > 10) {
            responseText = polText.trim();
            usedModel = 'open-ai-engine';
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
        model: usedModel || 'open-ai-engine',
        isGemini: Boolean(usedModel && usedModel.startsWith('gemini')),
        geminiNotice: usedModel && usedModel.startsWith('gemini') ? null : geminiErrorMsg
      });
    }

    return res.status(200).json({
      success: false,
      error: 'NO_RESPONSE',
      geminiNotice: geminiErrorMsg,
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
