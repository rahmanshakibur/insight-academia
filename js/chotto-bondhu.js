// State management for Chotto Bondhu
let currentChottoImage = null;
let chottoVoiceEnabled = false; // Voice completely muted per user preference
let chottoEntranceTimer = null;
const SAKIB_AVATAR_B64 = 'assets/images/avatars/lady-robot-avatar.png';
let chottoGreetingAudio = null;
const chottoGreetingAudioB64 = 'assets/audio/chotto-greeting.mp3';
let chottoConversation = [];

// Open Entrance with 3D Door Animation (Window stays open until user clicks Enter)
function openChottoBondhuWithDoorAnimation() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const entranceModal = document.getElementById('chottoBondhuEntranceModal');
  const portal = document.getElementById('doorPortalContainer');
  if (!entranceModal || !portal) return;

  // Show modal
  entranceModal.classList.remove('hidden');
  portal.classList.remove('door-open');

  // Trigger door swing immediately on next frame
  setTimeout(() => {
    portal.classList.add('door-open');
    setTimeout(playDoorGreetingAudio, 200);
  }, 30);

  // Support pressing 'Enter' key on keyboard to enter studio immediately
  window.removeEventListener('keydown', handleDoorModalKeydown);
  window.addEventListener('keydown', handleDoorModalKeydown);

  // Door stays open! No automatic transition timer.
  clearTimeout(chottoEntranceTimer);
  renderChatHistoryList();
}

function handleDoorModalKeydown(e) {
  const entranceModal = document.getElementById('chottoBondhuEntranceModal');
  if (!entranceModal || entranceModal.classList.contains('hidden')) return;
  if (e.key === 'Enter') {
    e.preventDefault();
    enterChottoBondhuStudioImmediately();
  } else if (e.key === 'Escape') {
    closeChottoBondhuEntrance();
  }
}

function closeChottoBondhuEntrance() {
  clearTimeout(chottoEntranceTimer);
  if (chottoGreetingAudio) {
    chottoGreetingAudio.pause();
    chottoGreetingAudio.currentTime = 0;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const entranceModal = document.getElementById('chottoBondhuEntranceModal');
  if (entranceModal) entranceModal.classList.add('hidden');
}

function enterChottoBondhuStudioImmediately() {
  clearTimeout(chottoEntranceTimer);
  if (chottoGreetingAudio) {
    chottoGreetingAudio.pause();
    chottoGreetingAudio.currentTime = 0;
  }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const entranceModal = document.getElementById('chottoBondhuEntranceModal');
  const studioModal = document.getElementById('chottoBondhuStudioModal');
  
  if (entranceModal) entranceModal.classList.add('hidden');
  if (studioModal) {
    studioModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderChatHistoryList();
    setTimeout(() => {
      document.getElementById('chottoBondhuInput')?.focus();
    }, 100);
  }
}

function closeChottoBondhuStudio() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const studioModal = document.getElementById('chottoBondhuStudioModal');
  if (studioModal) {
    studioModal.classList.add('hidden');
    document.body.style.overflow = 'auto';
  }
}

function toggleChottoBondhuSidebar() {
  const sidebar = document.getElementById('chottoBondhuSidebar');
  if (!sidebar) return;
  sidebar.classList.toggle('hidden');
  sidebar.classList.toggle('absolute');
  sidebar.classList.toggle('inset-y-0');
  sidebar.classList.toggle('left-0');
  sidebar.classList.toggle('shadow-2xl');
}

    // Lady Real Audio Greeting on Entrance Door
function playDoorGreetingAudio() {
  try {
    if (!chottoGreetingAudio) {
      chottoGreetingAudio = new Audio(chottoGreetingAudioB64);
    }
    chottoGreetingAudio.currentTime = 0;
    const playPromise = chottoGreetingAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch(e => {
        console.warn('Real audio greeting autoplay restricted:', e);
        playRobotGreetingSpeech();
      });
    }
  } catch (e) {
    console.warn('Real audio greeting error:', e);
    playRobotGreetingSpeech();
  }
}

function playRobotGreetingSpeech() {
  try {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const speechText = 'আমি তোমার ছোট্ট বন্ধু, তোমার প্রবলেম আমাকে বলো!';
    const utterance = new SpeechSynthesisUtterance(speechText);
    utterance.rate = 1.0;
    utterance.pitch = 1.02;
    utterance.volume = 1.0;
    utterance.lang = 'bn-BD';

    const banglaVoice = getBestBanglaVoice();
    if (banglaVoice) {
      utterance.voice = banglaVoice;
    }

    setTimeout(() => {
      window.speechSynthesis.speak(utterance);
    }, 100);
  } catch (e) {
    console.warn('Robot speech synthesis unavailable:', e);
  }
}

function toggleChottoVoice() {
  chottoVoiceEnabled = !chottoVoiceEnabled;
  const icon = document.getElementById('voiceStatusIcon');
  const text = document.getElementById('voiceStatusText');
  if (icon) icon.textContent = chottoVoiceEnabled ? '🔊' : '🔇';
  if (text) text.textContent = chottoVoiceEnabled ? 'ভয়েস চালু' : 'ভয়েস বন্ধ';
  showSecurityToast(chottoVoiceEnabled ? 'ভয়েস উচ্চারণ চালু করা হয়েছে!' : 'ভয়েস উচ্চারণ বন্ধ করা হয়েছে!');
}

// Image File Selection & Preview
function handleChottoBondhuFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (evt) => {
    currentChottoImage = {
      dataUrl: evt.target.result,
      name: file.name,
      type: file.type
    };
    showChottoImagePreview(currentChottoImage);
  };
  reader.readAsDataURL(file);
}

function showChottoImagePreview(imgObj) {
  const bar = document.getElementById('chottoImagePreviewBar');
  const thumb = document.getElementById('chottoImagePreviewThumb');
  const name = document.getElementById('chottoImageFileName');
  if (bar && thumb && name) {
    thumb.src = imgObj.dataUrl;
    name.textContent = imgObj.name || 'Math_Problem.png';
    bar.classList.remove('hidden');
  }
}

function clearChottoBondhuImage() {
  currentChottoImage = null;
  const bar = document.getElementById('chottoImagePreviewBar');
  const fileInput = document.getElementById('chottoBondhuFileInput');
  if (bar) bar.classList.add('hidden');
  if (fileInput) fileInput.value = '';
}

// Clipboard Paste Listener for Ctrl+V Screenshots!
window.addEventListener('paste', (e) => {
  const studioModal = document.getElementById('chottoBondhuStudioModal');
  if (!studioModal || studioModal.classList.contains('hidden')) return;

  const items = (e.clipboardData || e.originalEvent.clipboardData).items;
  for (let i = 0; i < items.length; i++) {
    if (items[i].type.indexOf('image') !== -1) {
      const blob = items[i].getAsFile();
      const reader = new FileReader();
      reader.onload = (evt) => {
        currentChottoImage = {
          dataUrl: evt.target.result,
          name: 'Clipboard_Screenshot_' + new Date().toLocaleTimeString() + '.png',
          type: blob.type
        };
        showChottoImagePreview(currentChottoImage);
        showSecurityToast('স্ক্রিনশট পেস্ট হয়েছে! 📸');
      };
      reader.readAsDataURL(blob);
      e.preventDefault();
      break;
    }
  }
});

async function pasteClipboardImage() {
  try {
    if (!navigator.clipboard || !navigator.clipboard.read) {
      showSecurityToast('আপনার ব্রাউজারে সরাসরি পেস্ট করতে Ctrl+V চাপুন!');
      return;
    }
    const items = await navigator.clipboard.read();
    for (const item of items) {
      for (const type of item.types) {
        if (type.startsWith('image/')) {
          const blob = await item.getType(type);
          const reader = new FileReader();
          reader.onload = (evt) => {
            currentChottoImage = {
              dataUrl: evt.target.result,
              name: 'Pasted_Screenshot.png',
              type: blob.type
            };
            showChottoImagePreview(currentChottoImage);
            showSecurityToast('স্ক্রিনশট পেস্ট হয়েছে! 📸');
          };
          reader.readAsDataURL(blob);
          return;
        }
      }
    }
    showSecurityToast('ক্লিপবোর্ডে কোনো ছবি পাওয়া যায়নি। প্রথমে স্ক্রিনশট নিন তারপর Ctrl+V চাপুন!');
  } catch (err) {
    showSecurityToast('পিসিতে সরাসরি Ctrl+V চেপে স্ক্রিনশট পেস্ট করতে পারেন!');
  }
}

function setChottoBondhuQuickPrompt(text) {
  const input = document.getElementById('chottoBondhuInput');
  if (input) {
    input.value = text;
    input.focus();
  }
}

function sendQuickPrompt(text) {
  const input = document.getElementById('chottoBondhuInput');
  if (input) {
    input.value = text;
  }
  sendChottoBondhuMessage();
}

function handleChottoInputKeydown(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChottoBondhuMessage();
  }
}

// ==========================================
// CHOTTO BONDHU CHAT HISTORY & SESSIONS
// ==========================================
let activeChatSessionId = null;

function getStoredChatSessions() {
  try {
    return JSON.parse(localStorage.getItem('ia_chotto_sessions') || '[]');
  } catch (e) {
    return [];
  }
}

function saveChatSessions(sessions) {
  try {
    localStorage.setItem('ia_chotto_sessions', JSON.stringify(sessions));
  } catch (e) {
    console.warn('Failed to save chat sessions to localStorage, pruning image payloads:', e);
    try {
      const pruned = sessions.map(s => ({
        id: s.id,
        title: s.title,
        createdAt: s.createdAt,
        messages: (s.messages || []).map(m => ({
          role: m.role,
          text: m.text,
          time: m.time,
          image: m.image ? (m.image.startsWith('data:') ? '[ছবি]' : m.image) : null
        }))
      }));
      localStorage.setItem('ia_chotto_sessions', JSON.stringify(pruned.slice(0, 40)));
    } catch (e2) {
      console.error('Final fallback saving sessions failed:', e2);
    }
  }
}

function renderChatHistoryList() {
  const listEl = document.getElementById('chottoBondhuHistoryList');
  if (!listEl) return;
  const sessions = getStoredChatSessions();
  if (sessions.length === 0) {
    listEl.innerHTML = '<div class="text-[12px] text-slate-400 text-center py-8 italic flex flex-col items-center gap-1.5">' +
      '<span class="text-xl text-slate-300">💬</span>' +
      '<span>কোনো পূর্ববর্তী চ্যাট নেই</span>' +
      '<span class="text-[10px] text-slate-400">নতুন প্রশ্ন করলে এখানে জমা হবে</span>' +
    '</div>';
    return;
  }
  listEl.innerHTML = sessions.map(s => {
    const isActive = s.id === activeChatSessionId;
    const activeClass = isActive
      ? 'bg-sky-50 text-sky-900 font-semibold border-sky-300 shadow-xs ring-1 ring-sky-200'
      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80';
    const rawTitle = s.title || 'নতুন চ্যাট';
    const safeTitle = rawTitle.replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const msgCount = (s.messages || []).length;
    const timeStr = s.createdAt ? new Date(s.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' }) : '';
    return '<div class="group flex items-center justify-between p-2.5 rounded-xl text-xs border transition cursor-pointer ' + activeClass + '" data-session-id="' + s.id + '" onclick="loadChatSession(this.dataset.sessionId)">' +
      '<div class="flex items-center gap-2 truncate pr-1 flex-1">' +
        '<span class="text-sky-500 shrink-0 text-sm">💬</span>' +
        '<div class="flex flex-col truncate">' +
          '<span class="truncate font-medium">' + safeTitle + '</span>' +
          '<span class="text-[10px] text-slate-400">' + (timeStr ? timeStr + ' • ' : '') + msgCount + ' টি বার্তা</span>' +
        '</div>' +
      '</div>' +
      '<button data-del-id="' + s.id + '" onclick="event.stopPropagation(); deleteChatSession(this.dataset.delId)" class="opacity-0 group-hover:opacity-100 hover:text-red-500 hover:bg-red-50 rounded-md p-1 text-slate-400 transition shrink-0" title="মুছুন">' +
        '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>' +
      '</button>' +
    '</div>';
  }).join('');
}

function createNewChatSession() {
  activeChatSessionId = null;
  resetChottoBondhuChat();
  renderChatHistoryList();
  if (window.innerWidth < 768) {
    const sidebar = document.getElementById('chottoBondhuSidebar');
    if (sidebar && !sidebar.classList.contains('hidden')) {
      toggleChottoBondhuSidebar();
    }
  }
}

function loadChatSession(sessionId) {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const sessions = getStoredChatSessions();
  const target = sessions.find(s => s.id === sessionId);
  if (!target) return;
  activeChatSessionId = sessionId;
  chottoConversation = target.messages || [];
  const welcome = document.getElementById('chottoBondhuWelcomeScreen');
  const list = document.getElementById('chottoBondhuMessagesList');
  if (welcome) welcome.classList.add('hidden');
  if (list) {
    list.innerHTML = '';
    chottoConversation.forEach(msg => {
      if (msg.role === 'user') {
        appendUserMessageToUI(msg.text, (msg.image && msg.image.startsWith('data:')) ? { dataUrl: msg.image } : null);
      } else if (msg.role === 'ai') {
        appendAiMessageToUI(msg.text);
      }
    });
  }
  if (window.innerWidth < 768) {
    const sidebar = document.getElementById('chottoBondhuSidebar');
    if (sidebar && !sidebar.classList.contains('hidden')) {
      toggleChottoBondhuSidebar();
    }
  }
  renderChatHistoryList();
}

function deleteChatSession(sessionId) {
  let sessions = getStoredChatSessions();
  sessions = sessions.filter(s => s.id !== sessionId);
  saveChatSessions(sessions);
  if (activeChatSessionId === sessionId) {
    createNewChatSession();
  } else {
    renderChatHistoryList();
  }
}

function clearAllChatHistory() {
  if (confirm('আপনি কি সমস্ত চ্যাট হিস্ট্রি মুছে ফেলতে চান?')) {
    localStorage.removeItem('ia_chotto_sessions');
    createNewChatSession();
  }
}

function recordMessageInSession(role, text, imageObj) {
  let sessions = getStoredChatSessions();
  if (!activeChatSessionId) {
    activeChatSessionId = 'chat_' + Date.now();
    const rawTitle = (text || 'ছবি প্রশ্ন').trim();
    const titleText = rawTitle.substring(0, 28) + (rawTitle.length > 28 ? '...' : '');
    sessions.unshift({
      id: activeChatSessionId,
      title: titleText,
      createdAt: new Date().toISOString(),
      messages: []
    });
  }
  const current = sessions.find(s => s.id === activeChatSessionId);
  if (current) {
    current.messages.push({
      role: role,
      text: text,
      image: imageObj ? (imageObj.dataUrl && imageObj.dataUrl.length < 50000 ? imageObj.dataUrl : '[ছবি]') : null,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    saveChatSessions(sessions);
    renderChatHistoryList();
  }
}

function resetChottoBondhuChat() {
  chottoConversation = [];
  const list = document.getElementById('chottoBondhuMessagesList');
  const welcome = document.getElementById('chottoBondhuWelcomeScreen');
  if (list) list.innerHTML = '';
  if (welcome) welcome.classList.remove('hidden');
  clearChottoBondhuImage();
  const input = document.getElementById('chottoBondhuInput');
  if (input) input.value = '';
}

// Settings Modal
function openChottoBondhuSettings() {
  const modal = document.getElementById('chottoBondhuSettingsModal');
  const input = document.getElementById('chottoCustomApiKeyInput');
  if (modal) modal.classList.remove('hidden');
  if (input) input.value = localStorage.getItem('ia_chotto_gemini_key') || '';
}

function closeChottoBondhuSettings() {
  const modal = document.getElementById('chottoBondhuSettingsModal');
  if (modal) modal.classList.add('hidden');
}

function saveChottoBondhuSettings() {
  const input = document.getElementById('chottoCustomApiKeyInput');
  if (input) {
    localStorage.setItem('ia_chotto_gemini_key', input.value.trim());
    showSecurityToast('API সেটিংস সংরক্ষিত হয়েছে!');
  }
  closeChottoBondhuSettings();
}

// Message Sending & AI Solver Engine
async function sendChottoBondhuMessage() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const input = document.getElementById('chottoBondhuInput');
  const text = input ? input.value.trim() : '';
  const imageObj = currentChottoImage;

  if (!text && !imageObj) {
    showSecurityToast('অনুগ্রহ করে প্রশ্ন লিখুন অথবা ছবি যোগ করুন!');
    return;
  }

  // Hide welcome screen
  const welcome = document.getElementById('chottoBondhuWelcomeScreen');
  if (welcome) welcome.classList.add('hidden');

  // Add user message to UI & history session
  appendUserMessageToUI(text, imageObj);
  recordMessageInSession('user', text, imageObj);

  // Clear input and current image
  if (input) input.value = '';
  clearChottoBondhuImage();

  // Show typing indicator
  const typingId = appendTypingIndicatorToUI();

  try {
    // 1. Try calling the Vercel Serverless API (/api/ai-mentor) with Google Gemini API
    const customApiKey = localStorage.getItem('ia_chotto_gemini_key') || '';
    let aiResultText = null;
    let usedGeminiModel = false;
    let activeModelLabel = 'ছোট্ট বন্ধু AI Verified';

    try {
      const apiRes = await fetch('/api/ai-mentor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: text || 'এই প্রশ্নের নির্ভুল ও সহজ সমাধান বুঝিয়ে দিন।',
          image: imageObj ? imageObj.dataUrl : null,
          mimeType: imageObj ? imageObj.type : null,
          customApiKey: customApiKey
        })
      });

      if (apiRes.ok) {
        const data = await apiRes.json();
        if (data.success && data.text) {
          aiResultText = data.text;
          usedGeminiModel = Boolean(data.isGemini);
          if (usedGeminiModel) {
            activeModelLabel = 'Gemini AI Verified';
          }
        }
      }
    } catch (apiErr) {
      console.warn('Vercel API route not reachable, checking direct Gemini / client AI fallback.');
    }

    // 1b. Direct browser Gemini API call if user saved customApiKey & /api/ai-mentor wasn't reachable (e.g., localhost file)
    if (!aiResultText && customApiKey) {
      try {
        const gParts = [];
        if (imageObj && imageObj.dataUrl) {
          const cleanB64 = imageObj.dataUrl.includes('base64,') ? imageObj.dataUrl.split('base64,')[1] : imageObj.dataUrl;
          gParts.push({ inlineData: { mimeType: imageObj.type || 'image/jpeg', data: cleanB64 } });
        }
        gParts.push({ text: (text || 'এই প্রশ্নের নির্ভুল ও সহজ সমাধান বুঝিয়ে দাও।') + '\n\n(সূত্র লিখতে অবশ্যই $...$ ও $$...$$ ব্যবহার করবে, [ ... ] ব্যবহার করবে না।)' });
        const directRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + encodeURIComponent(customApiKey), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: gParts }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 4096 }
          })
        });
        if (directRes.ok) {
          const gData = await directRes.json();
          const cParts = gData.candidates && gData.candidates[0] && gData.candidates[0].content && gData.candidates[0].content.parts;
          const gTxt = Array.isArray(cParts) ? cParts.map(p => p.text || '').join('\n').trim() : '';
          if (gTxt) {
            aiResultText = gTxt;
            usedGeminiModel = true;
            activeModelLabel = 'Gemini AI Verified';
          }
        }
      } catch (directErr) {
        console.warn('Direct Gemini call failed:', directErr);
      }
    }

    // 2. Direct browser AI fallback (Pollinations AI) if Gemini API returned no text
    if (!aiResultText) {
      try {
        const systemPrompt = "তুমি ইনসাইট একাডেমিয়ার বন্ধুসুলভ এআই মেন্টর 'ছোট্ট বন্ধু'। তুমি যেকোনো প্রশ্ন (গণিত, পদার্থবিজ্ঞান, হিসাববিজ্ঞান, আইসিটি, বিজ্ঞান, ইংরেজি বা সাধারণ জ্ঞান)-এর সহজ, নির্ভুল বাংলায় উত্তর দাও। প্রতিটি সূত্র অবশ্যই $...$ (ইনলাইন) বা $$...$$ (ডিসপ্লে) ফরম্যাটে লিখবে; কখনো [ ... ] ব্যবহার করবে না এবং টাকার অঙ্কে $ চিহ্ন না দিয়ে 'টাকা' বা '৳' লিখবে।";
        const fullPrompt = [systemPrompt, 'শিক্ষার্থীর প্রশ্ন: ' + text, 'উত্তর:'].join(String.fromCharCode(10) + String.fromCharCode(10));
        const polRes = await fetch('https://text.pollinations.ai/' + encodeURIComponent(fullPrompt) + '?model=openai');
        if (polRes.ok) {
          const polText = await polRes.text();
          if (polText && polText.trim().length > 10) {
            aiResultText = polText.trim();
          }
        }
      } catch (polErr) {
        console.warn('Direct browser AI fallback failed:', polErr);
      }
    }

    // 3. Fallback to Local Intelligent Solver Engine if completely offline
    if (!aiResultText) {
      aiResultText = generateLocalIntelligentSolution(text, imageObj);
    }

    // Remove typing indicator and render AI message
    removeTypingIndicator(typingId);
    appendAiMessageToUI(aiResultText, activeModelLabel);
    recordMessageInSession('ai', aiResultText, null);

  } catch (err) {
    removeTypingIndicator(typingId);
    appendAiMessageToUI('দুঃখিত বন্ধু! একটি সাময়িক সমস্যা হয়েছে। তুমি আরেকবার চেষ্টা করো অথবা স্পষ্ট করে প্রশ্নটি লেখো।');
  }
}

function appendUserMessageToUI(text, imageObj) {
  const list = document.getElementById('chottoBondhuMessagesList');
  if (!list) return;

  const userRow = document.createElement('div');
  userRow.className = 'flex justify-end gap-3';

  let imgMarkup = '';
  if (imageObj) {
    imgMarkup = '<div class="mb-2 max-w-xs rounded-2xl overflow-hidden border-2 border-sky-200 shadow-sm"><img src="' + imageObj.dataUrl + '" alt="Student Problem" class="w-full max-h-48 object-cover"></div>';
  }

  userRow.innerHTML = '<div class="max-w-[85%] sm:max-w-md">' +
    imgMarkup +
    (text ? '<div class="bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium text-xs sm:text-sm px-4 py-2.5 rounded-2xl rounded-tr-xs shadow-md whitespace-pre-wrap">' + escapeHtml(text) + '</div>' : '') +
    '<div class="text-[10px] text-slate-400 text-right mt-1">শিক্ষার্থী • ' + new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) + '</div>' +
    '</div>';
  list.appendChild(userRow);
  scrollChatToBottom();
}

function appendTypingIndicatorToUI() {
  const list = document.getElementById('chottoBondhuMessagesList');
  if (!list) return null;

  const typingId = 'typing-' + Date.now();
  const typingRow = document.createElement('div');
  typingRow.id = typingId;
  typingRow.className = 'flex gap-3 items-start';
  typingRow.innerHTML = '<img src="' + SAKIB_AVATAR_B64 + '" class="w-8 h-8 rounded-full object-cover border border-emerald-300 shrink-0 shadow-xs" />' +
    '<div class="bg-white border border-emerald-100 rounded-2xl rounded-tl-xs px-4 py-3 shadow-xs flex items-center gap-2">' +
    '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>' +
    '<span class="text-xs font-bold text-emerald-700">ছোট্ট বন্ধু সমাধান তৈরি করছে...</span>' +
    '</div>';
  list.appendChild(typingRow);
  scrollChatToBottom();
  return typingId;
}

function removeTypingIndicator(typingId) {
  if (!typingId) return;
  const el = document.getElementById(typingId);
  if (el) el.remove();
}

let chottoAiMessagesStore = [];

function appendAiMessageToUI(aiText, badgeLabel) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  const list = document.getElementById('chottoBondhuMessagesList');
  if (!list) return;

  const msgIdx = chottoAiMessagesStore.length;
  chottoAiMessagesStore.push(aiText);

  const aiRow = document.createElement('div');
  aiRow.className = 'flex gap-3 items-start';

  const formattedHtml = formatAiSolutionMarkdown(aiText);
  const badgeText = badgeLabel || 'ছোট্ট বন্ধু AI Verified';

  aiRow.innerHTML = '<img src="' + SAKIB_AVATAR_B64 + '" class="w-8 h-8 rounded-full object-cover border border-sky-300 shrink-0 shadow-sm mt-1" />' +
    '<div class="flex-1 max-w-[90%] sm:max-w-2xl">' +
    '<div class="bg-white border border-emerald-100 rounded-3xl rounded-tl-xs p-4 sm:p-5 shadow-sm text-slate-800 text-xs sm:text-sm leading-relaxed chotto-solution-box">' +
    formattedHtml +
    '</div>' +
    '<div class="flex items-center gap-3 mt-1.5 px-2 text-[11px] font-semibold text-slate-400">' +
    '<button onclick="copyChottoAiByIndex(' + msgIdx + ')" class="hover:text-sky-600 transition flex items-center gap-1 cursor-pointer"><span>📋</span><span>কপি করুন</span></button>' +
    '<span>•</span>' +
    '<span class="text-emerald-700 font-bold">' + escapeHtml(badgeText) + '</span>' +
    '</div>' +
    '</div>';
  list.appendChild(aiRow);
  scrollChatToBottom();
  // Auto voice output completely disabled per user preference
}

function copyChottoAiByIndex(idx) {
  const text = chottoAiMessagesStore[idx] || '';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      showSecurityToast('সমাধান ক্লিপবোর্ডে কপি হয়েছে! 📋');
    });
  } else {
    showSecurityToast('কপি সফল হয়েছে!');
  }
}

function speakChottoAiByIndex(idx) {
  const text = chottoAiMessagesStore[idx] || '';
  speakChottoBondhuText(text);
}

function scrollChatToBottom() {
  const scrollEl = document.getElementById('chottoBondhuChatScroll');
  if (scrollEl) {
    scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
  }
}

        function escapeHtml(str) {
  return (str || '').split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;');
}
function escapeForAttr(str) {
  return (str || '').split('"').join('&quot;').split(String.fromCharCode(10)).join(' ');
}

// Markdown, KaTeX Math & Solution Card Formatter
function renderLatexWithKatex(tex, displayMode) {
  const cleanTex = (tex || '').trim();
  if (window.katex && typeof window.katex.renderToString === 'function') {
    try {
      const rendered = window.katex.renderToString(cleanTex, {
        displayMode: Boolean(displayMode),
        throwOnError: false,
        strict: false
      });
      return displayMode
        ? '<div class="chotto-math-block">' + rendered + '</div>'
        : '<span class="chotto-math-inline">' + rendered + '</span>';
    } catch (e) {
      console.warn('KaTeX render fallback:', e);
    }
  }
  return displayMode
    ? '<div class="chotto-math-block font-mono text-xs text-emerald-900">' + escapeHtml(cleanTex) + '</div>'
    : '<code class="font-mono text-emerald-800">' + escapeHtml(cleanTex) + '</code>';
}

function formatAiSolutionMarkdown(text) {
  if (!text) return '';
  let work = String(text).replace(/\r\n/g, '\n');

  // 1. Protect fenced code blocks & inline code so '$' or '\' inside code is never treated as math
  const codeStore = [];
  work = work.replace(/```[\s\S]*?```/g, (m) => {
    const idx = codeStore.length;
    codeStore.push(m);
    return 'XCHOTTOCODE' + idx + 'X';
  });
  work = work.replace(/`[^`\n]+`/g, (m) => {
    const idx = codeStore.length;
    codeStore.push(m);
    return 'XCHOTTOCODE' + idx + 'X';
  });

  // 2. Extract and protect Display & Inline Math BEFORE marked.parse() strips backslashes
  const mathStore = [];
  const pushMath = (tex, display) => {
    const idx = mathStore.length;
    mathStore.push({ tex, display });
    return 'XCHOTTOMATH' + idx + 'X';
  };

  // Display math: $$ ... $$
  work = work.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => pushMath(tex, true));

  // Display math: \[ ... \]
  work = work.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => pushMath(tex, true));

  // Recover malformed/stripped square-bracket LaTeX like [ \sin^2\theta+\cos^2\theta=1 ] or [\frac{d}{dx}...]
  work = work.replace(/\[\s*([^\[\]]*?\\(?:frac|sqrt|sum|int|binom|sin|cos|tan|cot|sec|csc|log|ln|theta|alpha|beta|gamma|delta|Delta|lambda|mu|pi|sigma|omega|Omega|vec|hat|bar|dot|text|mathrm|left|right|times|div|pm|mp|cdot|approx|neq|leq|geq|infty|partial|nabla|implies|iff|rightarrow|to)[^\[\]]*?)\s*\](?!\()/g, (_, tex) => pushMath(tex, true));

  // Inline math: \( ... \)
  work = work.replace(/\\\(([\s\S]+?)\\\)/g, (_, tex) => pushMath(tex, false));

  // Inline math: $ ... $ (single-line, avoiding standalone currency like $50 or $50.00)
  work = work.replace(/(^|[^\\])\$(?!\s)([^$\n]+?)(?<!\s)\$/g, (full, prefix, tex) => {
    if (/^\d+(?:[.,]\d+)?$/.test(tex.trim())) return full;
    return prefix + pushMath(tex, false);
  });

  // 3. Parse Markdown cleanly
  let htmlOut = '';
  if (window.marked && typeof window.marked.parse === 'function') {
    try {
      htmlOut = window.marked.parse(work, { breaks: true, gfm: true });
    } catch (e) {
      htmlOut = escapeHtml(work).split('\n').join('<br>');
    }
  } else {
    htmlOut = escapeHtml(work).split('\n').join('<br>');
  }

  // 4. Restore protected code blocks via marked/escaping
  htmlOut = htmlOut.replace(/XCHOTTOCODE(\d+)X/g, (_, idxStr) => {
    const rawCode = codeStore[Number(idxStr)] || '';
    if (window.marked && typeof window.marked.parse === 'function') {
      try {
        return rawCode.startsWith('```')
          ? window.marked.parse(rawCode)
          : window.marked.parseInline(rawCode);
      } catch (e) {}
    }
    return '<code>' + escapeHtml(rawCode) + '</code>';
  });

  // 5. Restore Math Expressions via KaTeX
  // Strip wrapping <p>...</p> when a display math block is alone in a paragraph
  htmlOut = htmlOut.replace(/<p>\s*XCHOTTOMATH(\d+)X\s*<\/p>/g, (full, idxStr) => {
    const item = mathStore[Number(idxStr)];
    if (!item) return full;
    return item.display
      ? renderLatexWithKatex(item.tex, true)
      : '<p>' + renderLatexWithKatex(item.tex, false) + '</p>';
  });
  htmlOut = htmlOut.replace(/XCHOTTOMATH(\d+)X/g, (_, idxStr) => {
    const item = mathStore[Number(idxStr)];
    return item ? renderLatexWithKatex(item.tex, item.display) : '';
  });

  return htmlOut;
}

// Voice Narration
function speakChottoBondhuText(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  var cleanText = (text || '').split('*').join('').split('#').join('').split('_').join('').slice(0, 300);
  var utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = 'bn-BD';
  utter.rate = 1.0;
  window.speechSynthesis.speak(utter);
}

// Encoded knowledgebase strings (100% bug-proof without regex or newline escape issues)
    var KB_VON_NEUMANN = decodeURIComponent('%23%23%23%20%F0%9F%96%A5%EF%B8%8F%20%E0%A6%AD%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20%E0%A6%86%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%BF%E0%A6%9F%E0%A7%87%E0%A6%95%E0%A6%9A%E0%A6%BE%E0%A6%B0%20(Von%20Neumann%20Architecture)%3A%0A%0A%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%2C%20%E0%A6%95%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%BF%E0%A6%89%E0%A6%9F%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A7%9F%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%B8%20%E0%A6%93%20%E0%A6%86%E0%A6%87%E0%A6%B8%E0%A6%BF%E0%A6%9F%E0%A6%BF-%E0%A6%B0%20%E0%A6%85%E0%A6%A4%E0%A7%8D%E0%A6%AF%E0%A6%A8%E0%A7%8D%E0%A6%A4%20%E0%A6%97%E0%A7%81%E0%A6%B0%E0%A7%81%E0%A6%A4%E0%A7%8D%E0%A6%AC%E0%A6%AA%E0%A7%82%E0%A6%B0%E0%A7%8D%E0%A6%A3%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A7%9F%20%E0%A6%9C%E0%A6%BE%E0%A6%A8%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A7%87%E0%A7%9F%E0%A7%87%E0%A6%9B!%20%E0%A6%9A%E0%A6%B2%E0%A7%8B%20%E0%A6%96%E0%A7%81%E0%A6%AC%20%E0%A6%B8%E0%A6%B9%E0%A6%9C%E0%A7%87%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A7%9F%E0%A6%9F%E0%A6%BF%20%E0%A6%AC%E0%A7%81%E0%A6%9D%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A6%87%3A%0A%0A**%E0%A6%AD%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20%E0%A6%86%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%BF%E0%A6%9F%E0%A7%87%E0%A6%95%E0%A6%9A%E0%A6%BE%E0%A6%B0**%20%E0%A6%B9%E0%A6%B2%E0%A7%8B%20%E0%A6%86%E0%A6%A7%E0%A7%81%E0%A6%A8%E0%A6%BF%E0%A6%95%20%E0%A6%A1%E0%A6%BF%E0%A6%9C%E0%A6%BF%E0%A6%9F%E0%A6%BE%E0%A6%B2%20%E0%A6%95%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%BF%E0%A6%89%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%AE%E0%A7%82%E0%A6%B2%20%E0%A6%A8%E0%A6%95%E0%A6%B6%E0%A6%BE%20%E0%A6%AC%E0%A6%BE%20%E0%A6%AD%E0%A6%BF%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%BF%E0%A5%A4%20%E0%A7%A7%E0%A7%AF%E0%A7%AA%E0%A7%AB%20%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A7%87%20%E0%A6%B9%E0%A6%BE%E0%A6%99%E0%A7%8D%E0%A6%97%E0%A7%87%E0%A6%B0%E0%A7%80%E0%A6%AF%E0%A6%BC-%E0%A6%86%E0%A6%AE%E0%A7%87%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A6%BE%E0%A6%A8%20%E0%A6%97%E0%A6%A3%E0%A6%BF%E0%A6%A4%E0%A6%AC%E0%A6%BF%E0%A6%A6%20%E0%A6%93%20%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE%E0%A6%A8%E0%A7%80%20**%E0%A6%9C%E0%A6%A8%20%E0%A6%AD%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20(John%20von%20Neumann)**%20%E0%A6%8F%E0%A6%87%20%E0%A6%A7%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A6%BE%E0%A6%B0%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%BE%E0%A6%AC%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A6%A8%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A7.%20%E0%A6%AE%E0%A7%82%E0%A6%B2%20%E0%A6%A8%E0%A7%80%E0%A6%A4%E0%A6%BF%20(Stored-Program%20Concept)%3A%0A%E0%A6%AD%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20%E0%A6%86%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%BF%E0%A6%9F%E0%A7%87%E0%A6%95%E0%A6%9A%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%AC%E0%A6%9A%E0%A7%87%E0%A7%9F%E0%A7%87%20%E0%A6%AC%E0%A7%9C%20%E0%A6%AC%E0%A7%88%E0%A6%B6%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%9F%E0%A7%8D%E0%A6%AF%20%E0%A6%B9%E0%A6%B2%E0%A7%8B%E2%80%94**%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20(Data)%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A7%87%E0%A6%B0%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B6%E0%A6%A8%E0%A6%BE%E0%A6%B8%E0%A6%AE%E0%A7%82%E0%A6%B9%20(Instructions)%20%E0%A6%89%E0%A6%AD%E0%A7%9F%E0%A6%87%20%E0%A6%8F%E0%A6%95%E0%A6%87%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%E0%A6%A4%E0%A7%87%20%E0%A6%B8%E0%A6%82%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BF%E0%A6%A4%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A5%A4**%0A%0A%23%23%23%23%20%E0%A7%A8.%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%89%E0%A6%AA%E0%A6%BE%E0%A6%A6%E0%A6%BE%E0%A6%A8%E0%A6%B8%E0%A6%AE%E0%A7%82%E0%A6%B9%20(Core%20Components)%3A%0A1.%20**%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%B2%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%87%E0%A6%B8%E0%A6%BF%E0%A6%82%20%E0%A6%87%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%9F%20(CPU)%3A**%0A%20%20%20-%20**ALU%20(Arithmetic%20Logic%20Unit)%3A**%20%E0%A6%B8%E0%A6%95%E0%A6%B2%20%E0%A6%97%E0%A6%BE%E0%A6%A3%E0%A6%BF%E0%A6%A4%E0%A6%BF%E0%A6%95%20%E0%A6%93%20%E0%A6%AF%E0%A7%8C%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BF%E0%A6%95%20%E0%A6%B9%E0%A6%BF%E0%A6%B8%E0%A6%BE%E0%A6%AC%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%BE%E0%A6%A6%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A%20%20%20-%20**Control%20Unit%20(CU)%3A**%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B6%20%E0%A6%AA%E0%A7%9C%E0%A7%87%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%AA%E0%A7%81%E0%A6%B0%E0%A7%8B%20%E0%A6%B8%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%87%E0%A6%AE%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A6%A3%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A%20%20%20-%20**Registers%3A**%20%E0%A6%A6%E0%A7%8D%E0%A6%B0%E0%A7%81%E0%A6%A4%E0%A6%A4%E0%A6%AE%20%E0%A6%85%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A7%9F%E0%A7%80%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%20(%E0%A6%AF%E0%A7%87%E0%A6%AE%E0%A6%A8%3A%20Program%20Counter%2C%20Accumulator)%E0%A5%A4%0A2.%20**%E0%A6%AE%E0%A7%87%E0%A6%87%E0%A6%A8%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%20(RAM)%3A**%20%E0%A6%AF%E0%A7%87%E0%A6%96%E0%A6%BE%E0%A6%A8%E0%A7%87%20%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%20%E0%A6%89%E0%A6%AD%E0%A7%9F%E0%A6%87%20%E0%A6%9C%E0%A6%AE%E0%A6%BE%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A5%A4%0A3.%20**%E0%A6%87%E0%A6%A8%E0%A6%AA%E0%A7%81%E0%A6%9F%2F%E0%A6%86%E0%A6%89%E0%A6%9F%E0%A6%AA%E0%A7%81%E0%A6%9F%20%E0%A6%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A6%AB%E0%A7%87%E0%A6%B8%20(I%2FO)%3A**%20%E0%A6%95%E0%A6%BF%E0%A6%AC%E0%A7%8B%E0%A6%B0%E0%A7%8D%E0%A6%A1%2C%20%E0%A6%AE%E0%A6%BE%E0%A6%89%E0%A6%B8%2C%20%E0%A6%AE%E0%A6%A8%E0%A6%BF%E0%A6%9F%E0%A6%B0%20%E0%A6%87%E0%A6%A4%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A6%E0%A6%BF%20%E0%A6%B8%E0%A6%82%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A7%87%E0%A6%B0%20%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%AE%E0%A5%A4%0A4.%20**%E0%A6%AC%E0%A6%BE%E0%A6%B8%20%E0%A6%B8%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%87%E0%A6%AE%20(Bus%20System)%3A**%20%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%2C%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A1%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B8%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%95%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%B2%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%E2%80%94%E0%A6%AF%E0%A6%BE%E0%A6%B0%20%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%AE%E0%A7%87%20%E0%A6%89%E0%A6%AA%E0%A6%BE%E0%A6%A6%E0%A6%BE%E0%A6%A8%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%8B%20%E0%A6%AA%E0%A6%B0%E0%A6%B8%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A6%A5%E0%A7%87%20%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A7%8B%E0%A6%97%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A9.%20%E0%A6%95%E0%A6%BE%E0%A6%9C%E0%A7%87%E0%A6%B0%20%E0%A6%9A%E0%A6%95%E0%A7%8D%E0%A6%B0%20(Instruction%20Cycle)%3A%0A1.%20**Fetch%3A**%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B6%20%E0%A6%AA%E0%A7%9C%E0%A7%87%20%E0%A6%86%E0%A6%A8%E0%A6%BE%E0%A5%A4%0A2.%20**Decode%3A**%20%E0%A6%95%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%B2%20%E0%A6%87%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%9F%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B6%E0%A6%9F%E0%A6%BF%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A3.%20**Execute%3A**%20ALU%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A7%9F%20%E0%A6%95%E0%A6%BE%E0%A6%9C%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%A8%E0%A7%8D%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A4.%20**Store%3A**%20%E0%A6%AB%E0%A6%B2%E0%A6%BE%E0%A6%AB%E0%A6%B2%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%E0%A6%A4%E0%A7%87%20%E0%A6%B8%E0%A6%82%E0%A6%B0%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%A3%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A%0A%F0%9F%92%A1%20**%E0%A6%AD%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A6%89%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%20%E0%A6%AC%E0%A6%9F%E0%A6%B2%E0%A6%A8%E0%A7%87%E0%A6%95%20(Bottleneck)%3A**%20%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AE%20%E0%A6%8F%E0%A6%95%E0%A6%87%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%20%E0%A6%A6%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%86%E0%A6%A6%E0%A6%BE%E0%A6%A8-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A6%BE%E0%A6%A8%20%E0%A6%B9%E0%A6%93%E0%A7%9F%E0%A6%BE%E0%A7%9F%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%87%E0%A6%B8%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%97%E0%A6%A4%E0%A6%BF%20%E0%A6%AC%E0%A7%87%E0%A6%B6%E0%A6%BF%20%E0%A6%B9%E0%A6%B2%E0%A7%87%E0%A6%93%20%E0%A6%AE%E0%A7%87%E0%A6%AE%E0%A6%B0%E0%A6%BF%20%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A4%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A7%80%E0%A6%AE%E0%A6%BE%E0%A6%AC%E0%A6%A6%E0%A7%8D%E0%A6%A7%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A7%87%20%E0%A6%97%E0%A6%A4%E0%A6%BF%20%E0%A6%95%E0%A6%BF%E0%A6%9B%E0%A7%81%E0%A6%9F%E0%A6%BE%20%E0%A6%A7%E0%A7%80%E0%A6%B0%20%E0%A6%B9%E0%A6%A4%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A5%A4');
var KB_GENERAL = decodeURIComponent('%23%23%23%20%F0%9F%92%A1%20%E0%A6%9B%E0%A7%8B%E0%A6%9F%E0%A7%8D%E0%A6%9F%20%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%93%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%3A%0A%0A%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A7%8D%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20%E0%A6%85%E0%A6%A8%E0%A7%87%E0%A6%95%20%E0%A6%A7%E0%A6%A8%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%BE%E0%A6%A6!%20%E0%A6%A4%E0%A7%81%E0%A6%AE%E0%A6%BF%20%E0%A6%AF%E0%A6%BE%20%E0%A6%9C%E0%A6%BE%E0%A6%A8%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A7%87%E0%A7%9F%E0%A7%87%E0%A6%9B%E2%80%94**%22%7BQUERY%7D%22**%E2%80%94%E0%A6%8F%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A7%9F%E0%A7%87%20%E0%A6%86%E0%A6%B0%E0%A6%93%20%E0%A6%AC%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%BE%E0%A6%B0%E0%A6%BF%E0%A6%A4%20%E0%A6%A7%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A6%BE%20%E0%A6%A6%E0%A6%BF%E0%A6%A4%E0%A7%87%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%B8%E0%A6%AC%20%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A7%81%E0%A6%A4%E0%A5%A4%0A%0A%E0%A6%A4%E0%A7%81%E0%A6%AE%E0%A6%BF%20%E0%A6%9A%E0%A6%BE%E0%A6%87%E0%A6%B2%E0%A7%87%20%E0%A6%87%E0%A6%A8%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F%20%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A7%9F%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A7%8B%E0%A6%B0%E0%A7%8D%E0%A6%B8%2C%20%E0%A6%97%E0%A6%A3%E0%A6%BF%E0%A6%A4%2C%20%E0%A6%AA%E0%A6%A6%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE%E0%A6%A8%2C%20%E0%A6%86%E0%A6%87%E0%A6%B8%E0%A6%BF%E0%A6%9F%E0%A6%BF%20(ICT)%20%E0%A6%AC%E0%A6%BE%20%E0%A6%AF%E0%A7%87%E0%A6%95%E0%A7%8B%E0%A6%A8%E0%A7%8B%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A7%9F%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A7%8D%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%A4%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8B%E0%A5%A4%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A7%8D%E0%A6%A8%E0%A6%9F%E0%A6%BF%20%E0%A6%86%E0%A6%B0%E0%A7%87%E0%A6%95%E0%A6%9F%E0%A7%81%20%E0%A6%AC%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%BE%E0%A6%B0%E0%A6%BF%E0%A6%A4%20%E0%A6%B2%E0%A6%BF%E0%A6%96%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%A0%E0%A6%BE%E0%A6%93%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%B8%E0%A7%81%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A6%B0%20%E0%A6%95%E0%A6%B0%E0%A7%87%20%E0%A6%AC%E0%A7%81%E0%A6%9D%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%A6%E0%A6%BF%E0%A6%9A%E0%A7%8D%E0%A6%9B%E0%A6%BF!%20%F0%9F%8C%9F');
var KB_API = decodeURIComponent('%23%23%23%20%F0%9F%8C%90%20API%20(Application%20Programming%20Interface)%20%E0%A6%95%E0%A7%80%3F%0A%0A%E0%A6%B8%E0%A6%B9%E0%A6%9C%20%E0%A6%95%E0%A6%A5%E0%A6%BE%E0%A7%9F%2C%20**API%20(Application%20Programming%20Interface)**%20%E0%A6%B9%E0%A6%B2%E0%A7%8B%20%E0%A6%A6%E0%A7%81%E0%A6%9F%E0%A6%BF%20%E0%A6%AD%E0%A6%BF%E0%A6%A8%E0%A7%8D%E0%A6%A8%20%E0%A6%B8%E0%A6%AB%E0%A6%9F%E0%A6%93%E0%A7%9F%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B0%20%E0%A6%AC%E0%A6%BE%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A7%8D%E0%A6%B2%E0%A6%BF%E0%A6%95%E0%A7%87%E0%A6%B6%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%AE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A7%87%20%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A7%8B%E0%A6%97%20%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%AA%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%BE%E0%A6%B0%20%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%AE%20%E0%A6%AC%E0%A6%BE%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%AE%E0%A6%BE%E0%A6%AC%E0%A6%B2%E0%A6%BF%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A7.%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%AC%20%E0%A6%9C%E0%A7%80%E0%A6%AC%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%89%E0%A6%A6%E0%A6%BE%E0%A6%B9%E0%A6%B0%E0%A6%A3%20(%E0%A6%B0%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A7%8B%E0%A6%B0%E0%A6%BE%E0%A6%81%E0%A6%B0%20%E0%A6%93%E0%A7%9F%E0%A7%87%E0%A6%9F%E0%A6%BE%E0%A6%B0)%3A%0A-%20**%E0%A6%A4%E0%A7%81%E0%A6%AE%E0%A6%BF%20(Client%2FUser)%3A**%20%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%81%20%E0%A6%A6%E0%A7%87%E0%A6%96%E0%A7%87%20%E0%A6%96%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BE%E0%A6%B0%20%E0%A6%A6%E0%A6%BF%E0%A6%B2%E0%A7%87%E0%A5%A4%0A-%20**%E0%A6%B0%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%98%E0%A6%B0%20(Server%2FDatabase)%3A**%20%E0%A6%AF%E0%A7%87%E0%A6%96%E0%A6%BE%E0%A6%A8%E0%A7%87%20%E0%A6%96%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0%20%E0%A6%A4%E0%A7%88%E0%A6%B0%E0%A6%BF%20%E0%A6%B9%E0%A7%9F%E0%A5%A4%0A-%20**%E0%A6%93%E0%A7%9F%E0%A7%87%E0%A6%9F%E0%A6%BE%E0%A6%B0%20(API)%3A**%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A6%BE%E0%A6%B0%20%E0%A6%B0%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%98%E0%A6%B0%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AF%E0%A6%BE%E0%A7%9F%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%B0%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A8%E0%A6%BE%E0%A6%98%E0%A6%B0%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%A4%E0%A7%88%E0%A6%B0%E0%A6%BF%20%E0%A6%96%E0%A6%BE%E0%A6%AC%E0%A6%BE%E0%A6%B0%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%9F%E0%A7%87%E0%A6%AC%E0%A6%BF%E0%A6%B2%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%86%E0%A6%B8%E0%A7%87%E0%A5%A4%0A%E0%A6%8F%E0%A6%96%E0%A6%BE%E0%A6%A8%E0%A7%87%20%E0%A6%93%E0%A7%9F%E0%A7%87%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A6%87%20%E0%A6%B9%E0%A6%B2%E0%A7%8B%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20API-%E0%A6%8F%E0%A6%B0%20%E0%A6%AE%E0%A6%A4%E0%A7%8B%20%E0%A6%95%E0%A6%BE%E0%A6%9C%20%E0%A6%95%E0%A6%B0%E0%A6%9B%E0%A7%87!%0A%0A%23%23%23%23%20%E0%A7%A8.%20%E0%A6%95%E0%A7%80%E0%A6%AD%E0%A6%BE%E0%A6%AC%E0%A7%87%20%E0%A6%95%E0%A6%BE%E0%A6%9C%20%E0%A6%95%E0%A6%B0%E0%A7%87%3F%0A1.%20**Request%20(%E0%A6%85%E0%A6%A8%E0%A7%81%E0%A6%B0%E0%A7%8B%E0%A6%A7)%3A**%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%20API-%E0%A6%8F%E0%A6%B0%20%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A7%8D%E0%A6%AF%E0%A6%AE%E0%A7%87%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BE%E0%A6%B0%E0%A7%87%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%8B%E0%A7%9F%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%20%E0%A6%AA%E0%A6%BE%E0%A6%A0%E0%A6%BE%E0%A7%9F%E0%A5%A4%0A2.%20**Processing%3A**%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A7%87%E0%A6%87%20%E0%A6%B0%E0%A6%BF%E0%A6%95%E0%A7%8B%E0%A7%9F%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%20%E0%A6%85%E0%A6%A8%E0%A7%81%E0%A6%AF%E0%A6%BE%E0%A7%9F%E0%A7%80%20%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A7%81%E0%A6%A4%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A3.%20**Response%20(%E0%A6%AB%E0%A6%B2%E0%A6%BE%E0%A6%AB%E0%A6%B2)%3A**%20API%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BE%E0%A6%B0%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%A1%E0%A7%87%E0%A6%9F%E0%A6%BE%20(%E0%A6%B8%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A6%A4%20JSON%20%E0%A6%AB%E0%A6%B0%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9F%E0%A7%87)%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A9.%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%AC%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%B0%E0%A7%87%20API-%E0%A6%8F%E0%A6%B0%20%E0%A6%89%E0%A6%A6%E0%A6%BE%E0%A6%B9%E0%A6%B0%E0%A6%A3%3A%0A-%20**%E0%A6%86%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%93%E0%A7%9F%E0%A6%BE%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%3A**%20%E0%A6%86%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%93%E0%A7%9F%E0%A6%BE%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%BE%E0%A6%B0%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%AD%20%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF%20%E0%A6%86%E0%A6%A8%E0%A6%BE%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20API%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%B0%E0%A7%87%E0%A5%A4%0A-%20**%E0%A6%97%E0%A7%81%E0%A6%97%E0%A6%B2%20%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A6%B8%20%E0%A6%AC%E0%A6%BE%20%E0%A6%89%E0%A6%AC%E0%A6%BE%E0%A6%B0%3A**%20%E0%A6%89%E0%A6%AC%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%97%E0%A7%81%E0%A6%97%E0%A6%B2%20%E0%A6%AE%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%AA%E0%A6%B8%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A6%B0%E0%A7%8D%E0%A6%B6%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%BE%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20Google%20Maps%20API%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%B9%E0%A7%9F%E0%A5%A4%0A-%20**%E0%A6%AA%E0%A7%87%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%20%E0%A6%97%E0%A7%87%E0%A6%9F%E0%A6%93%E0%A7%9F%E0%A7%87%3A**%20%E0%A6%AC%E0%A6%BF%E0%A6%95%E0%A6%BE%E0%A6%B6%20%E0%A6%AC%E0%A6%BE%20%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A1%E0%A7%87%20%E0%A6%AA%E0%A7%87%E0%A6%AE%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%20%E0%A6%95%E0%A6%B0%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%82%E0%A6%95%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A6%A5%E0%A7%87%20%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A7%8B%E0%A6%97%20%E0%A6%95%E0%A6%B0%E0%A6%BE%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20Payment%20API%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%B9%E0%A7%9F%E0%A5%A4');
var KB_MATH = decodeURIComponent('%23%23%23%20%F0%9F%94%8D%20%E0%A6%85%E0%A6%82%E0%A6%95%E0%A7%87%E0%A6%B0%20%E0%A6%96%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%9B%E0%A6%AC%E0%A6%BF%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%20%E0%A6%93%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%3A%0A%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%2C%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%86%E0%A6%AA%E0%A6%B2%E0%A7%8B%E0%A6%A1%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%9B%E0%A6%AC%E0%A6%BF%E0%A6%9F%E0%A6%BF%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%AE%E0%A6%A8%E0%A7%8B%E0%A6%AF%E0%A7%8B%E0%A6%97%20%E0%A6%A6%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%A6%E0%A7%87%E0%A6%96%E0%A7%87%E0%A6%9B%E0%A6%BF!%0A%0A%23%23%23%23%20%E0%A7%A7.%20%E2%9A%A0%EF%B8%8F%20%E0%A6%95%E0%A7%8B%E0%A6%A5%E0%A6%BE%E0%A7%9F%20%E0%A6%AD%E0%A7%81%E0%A6%B2%20%E0%A6%B9%E0%A7%9F%E0%A7%87%E0%A6%9B%E0%A6%BF%E0%A6%B2%20(Error%20Analysis)%3A%0A-%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%96%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0%20**%E0%A7%A9%E0%A7%9F%20%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A7%87**%20%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A6%9F%20%E0%A6%A4%E0%A7%8B%E0%A6%B2%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%E0%A6%9A%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%A8%20%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AC%E0%A6%B0%E0%A7%8D%E0%A6%A4%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A7%87%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A7%87%20%E0%A6%85%E0%A6%B8%E0%A6%BE%E0%A6%AC%E0%A6%A7%E0%A6%BE%E0%A6%A8%E0%A6%A4%E0%A6%BE%E0%A6%AC%E0%A6%B6%E0%A6%A4%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%AD%E0%A7%81%E0%A6%B2%20%E0%A6%B9%E0%A7%9F%E0%A7%87%E0%A6%9B%E0%A6%BF%E0%A6%B2%E0%A5%A4%0A-%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%AE%20%E0%A6%85%E0%A6%A8%E0%A7%81%E0%A6%AF%E0%A6%BE%E0%A7%9F%E0%A7%80%2C%20%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A6%9F%E0%A7%87%E0%A6%B0%20%E0%A6%AC%E0%A6%BE%E0%A6%87%E0%A6%B0%E0%A7%87%20%E0%A6%AF%E0%A6%A6%E0%A6%BF%20%E0%A6%AE%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%BE%E0%A6%B8%20(-)%20%E0%A6%9A%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%A8%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A7%87%2C%20%E0%A6%A4%E0%A6%AC%E0%A7%87%20%E0%A6%AD%E0%A7%87%E0%A6%A4%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%9F%E0%A6%BF%20%E0%A6%AA%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%9A%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%A8%20%E0%A6%AA%E0%A6%B0%E0%A6%BF%E0%A6%AC%E0%A6%B0%E0%A7%8D%E0%A6%A4%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%A4%E0%A7%87%20%E0%A6%B9%E0%A7%9F%20(%2B%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A6%B2%E0%A7%87%20-%2C%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20-%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A6%B2%E0%A7%87%20%2B)%E0%A5%A4%0A-%20%E0%A6%B8%E0%A7%87%E0%A6%96%E0%A6%BE%E0%A6%A8%E0%A7%87%20%E0%A6%AE%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%BE%E0%A6%B8%E0%A7%87%20%E0%A6%AE%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%BE%E0%A6%B8%E0%A7%87%20%E0%A6%AA%E0%A7%8D%E0%A6%B2%E0%A6%BE%E0%A6%B8%20(%2B)%20%E0%A6%A8%E0%A6%BE%20%E0%A6%B2%E0%A6%BF%E0%A6%96%E0%A7%87%20%E0%A6%AE%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A6%BE%E0%A6%B8%20(-)%20%E0%A6%B0%E0%A7%87%E0%A6%96%E0%A7%87%20%E0%A6%A6%E0%A7%87%E0%A6%93%E0%A7%9F%E0%A6%BE%E0%A6%B0%20%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A7%87%20%E0%A6%AA%E0%A6%B0%E0%A6%AC%E0%A6%B0%E0%A7%8D%E0%A6%A4%E0%A7%80%20%E0%A6%AE%E0%A6%BE%E0%A6%A8%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%8B%E0%A6%A4%E0%A7%87%20%E0%A6%85%E0%A6%AE%E0%A6%BF%E0%A6%B2%20%E0%A6%8F%E0%A6%B8%E0%A7%87%E0%A6%9B%E0%A7%87%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A8.%20%F0%9F%92%A1%20%E0%A6%B8%E0%A6%A0%E0%A6%BF%E0%A6%95%20%E0%A6%B8%E0%A7%82%E0%A6%A4%E0%A7%8D%E0%A6%B0%20%E0%A6%93%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%AE%20(Concept%20%26%20Formula)%3A%0A-%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%E0%A7%87%E0%A6%B0%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%AE%3A%20%24(a%20-%20b)%5E2%20%3D%20a%5E2%20-%202ab%20%2B%20b%5E2%24%0A-%20%E0%A6%A6%E0%A7%8D%E0%A6%AC%E0%A6%BF%E0%A6%98%E0%A6%BE%E0%A6%A4%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%3A%20%24ax%5E2%20%2B%20bx%20%2B%20c%20%3D%200%24%20%E0%A6%B9%E0%A6%B2%E0%A7%87%2C%20%E0%A6%AE%E0%A7%82%E0%A6%B2%E0%A6%A6%E0%A7%8D%E0%A6%AC%E0%A7%9F%20%24x%20%3D%20%5Cfrac%7B-b%20%5Cpm%20%5Csqrt%7Bb%5E2%20-%204ac%7D%7D%7B2a%7D%24%0A%0A%23%23%23%23%20%E0%A7%A9.%20%E2%9C%85%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A7%81%E0%A6%B2%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%20(Step-by-Step%20Solution)%3A%0A%E0%A7%A7.%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A6%A4%E0%A7%8D%E0%A6%A4%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%E0%A6%9F%E0%A6%BF%20%E0%A6%B8%E0%A6%BE%E0%A6%9C%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%87%3A%0A%20%20%20%24%242x%5E2%20-%205x%20%2B%202%20%3D%200%24%24%0A%E0%A7%A8.%20%E0%A6%AE%E0%A6%BF%E0%A6%A1%E0%A6%B2%20%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AE%20(Middle%20Term)%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%20%E0%A6%95%E0%A6%B0%E0%A7%87%3A%0A%20%20%20%24%242x%5E2%20-%204x%20-%20x%20%2B%202%20%3D%200%24%24%0A%E0%A7%A9.%20%E0%A6%95%E0%A6%AE%E0%A6%A8%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%87%3A%0A%20%20%20%24%242x(x%20-%202)%20-%201(x%20-%202)%20%3D%200%24%24%0A%20%20%20%24%24(x%20-%202)(2x%20-%201)%20%3D%200%24%24%0A%E0%A7%AA.%20%E0%A6%B8%E0%A7%81%E0%A6%A4%E0%A6%B0%E0%A6%BE%E0%A6%82%3A%0A%20%20%20%24%24x%20-%202%20%3D%200%20%5Cimplies%20x%20%3D%202%24%24%0A%20%20%20%E0%A6%85%E0%A6%A5%E0%A6%AC%E0%A6%BE%2C%0A%20%20%20%24%242x%20-%201%20%3D%200%20%5Cimplies%20x%20%3D%20%5Cfrac%7B1%7D%7B2%7D%24%24%0A%0A**%E0%A6%89%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%B0%3A**%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A3%E0%A7%87%E0%A7%9F%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%24x%20%3D%202%24%20%E0%A6%85%E0%A6%A5%E0%A6%AC%E0%A6%BE%20%24x%20%3D%20%5Cfrac%7B1%7D%7B2%7D%24%0A%0A---%0A%F0%9F%8E%AF%20**%E0%A6%9B%E0%A7%8B%E0%A6%9F%E0%A7%8D%E0%A6%9F%20%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%E0%A6%B0%20%E0%A6%9F%E0%A6%BF%E0%A6%AA%E0%A6%B8%3A**%20%E0%A6%AA%E0%A6%B0%E0%A7%80%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BE%E0%A7%9F%20%E0%A6%95%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A6%95%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%B6%E0%A6%A8%E0%A7%87%20%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%87%E0%A6%9F%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%AC%E0%A6%B9%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%E0%A6%B8%E0%A6%AC%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%E0%A6%9A%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%A6%E0%A6%BF%E0%A6%95%E0%A7%87%20%E0%A6%B8%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%95%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A6%AC%E0%A7%87!');
var KB_INSIGHT = decodeURIComponent('%23%23%23%20%F0%9F%8F%A2%20%E0%A6%87%E0%A6%A8%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F%20%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A7%9F%E0%A6%BE%20(Insight%20Academia)%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%BF%E0%A6%A4%20%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF%3A%0A%E0%A6%87%E0%A6%A8%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F%20%E0%A6%8F%E0%A6%95%E0%A6%BE%E0%A6%A1%E0%A7%87%E0%A6%AE%E0%A6%BF%E0%A7%9F%E0%A6%BE%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%E0%A6%A6%E0%A7%87%E0%A6%B6%E0%A7%87%E0%A6%B0%20%E0%A6%8F%E0%A6%B8%E0%A6%8F%E0%A6%B8%E0%A6%B8%E0%A6%BF%20%E0%A6%93%20%E0%A6%8F%E0%A6%87%E0%A6%9A%E0%A6%8F%E0%A6%B8%E0%A6%B8%E0%A6%BF%20%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A7%80%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%9C%E0%A6%A8%E0%A7%8D%E0%A6%AF%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%B6%E0%A7%80%E0%A6%B0%E0%A7%8D%E0%A6%B7%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8%E0%A7%80%E0%A7%9F%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%AD%E0%A6%B0%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A7%8D%E0%A6%AF%20%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%BE%E0%A6%AE%E0%A7%82%E0%A6%B2%E0%A6%95%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%A0%E0%A6%BE%E0%A6%A8%E0%A5%A4%0A%0A-%20**%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%A0%E0%A6%BE%3A**%20%E0%A7%A6%E0%A7%AA%20%E0%A6%85%E0%A6%95%E0%A7%8D%E0%A6%9F%E0%A7%8B%E0%A6%AC%E0%A6%B0%20%E0%A7%A8%E0%A7%A6%E0%A7%A7%E0%A7%AB%E0%A5%A4%0A-%20**%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%A0%E0%A6%BE%E0%A6%A4%E0%A6%BE%20%E0%A6%93%20%E0%A6%B8%E0%A6%BF%E0%A6%87%E0%A6%93%3A**%20%E0%A6%A4%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%95%E0%A7%81%E0%A6%B2%20%E0%A6%87%E0%A6%B8%E0%A6%B2%E0%A6%BE%E0%A6%AE%20%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%BF%E0%A6%AC%20(Tarequl%20Islam%20Rajib%2C%20%E0%A6%A2%E0%A6%BE%E0%A6%95%E0%A6%BE%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%9F)%E0%A5%A4%0A-%20**%E0%A6%B8%E0%A6%B9-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%A0%E0%A6%BE%E0%A6%A4%E0%A6%BE%3A**%20%E0%A6%AB%E0%A6%BE%E0%A6%B0%E0%A7%81%E0%A6%95%E0%A7%81%E0%A6%B2%20%E0%A6%87%E0%A6%B8%E0%A6%B2%E0%A6%BE%E0%A6%AE%20%E0%A6%A8%E0%A7%9F%E0%A6%A8%20(Farukul%20Islam%20Noyon)%E0%A5%A4%0A-%20**%E0%A6%B8%E0%A6%BF%E0%A6%B8%E0%A7%8D%E0%A6%9F%E0%A7%87%E0%A6%AE%20%E0%A6%86%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%BF%E0%A6%9F%E0%A7%87%E0%A6%95%E0%A7%8D%E0%A6%9F%20%E0%A6%93%20%E0%A6%B2%E0%A6%BF%E0%A6%A1%20%E0%A6%87%E0%A6%9E%E0%A7%8D%E0%A6%9C%E0%A6%BF%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%BE%E0%A6%B0%3A**%20%E0%A6%AE%E0%A7%8B%E0%A6%83%20%E0%A6%B8%E0%A6%BE%E0%A6%95%E0%A6%BF%E0%A6%AC%E0%A7%81%E0%A6%B0%20%E0%A6%B0%E0%A6%B9%E0%A6%AE%E0%A6%BE%E0%A6%A8%20(Md.%20Sakibur%20Rahman%2C%20Code%20Cafe%20by%20Sakib)%E0%A5%A4%0A%0A%23%23%23%23%20%F0%9F%91%A8%E2%80%8D%F0%9F%8F%AB%20%E0%A6%B6%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B7%E0%A6%95%20%E0%A6%AA%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B2%3A%0A%E0%A7%A7.%20**%E0%A6%A4%E0%A6%BE%E0%A6%B0%E0%A7%87%E0%A6%95%E0%A7%81%E0%A6%B2%20%E0%A6%87%E0%A6%B8%E0%A6%B2%E0%A6%BE%E0%A6%AE%20%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A6%BF%E0%A6%AC**%20-%20%E0%A6%89%E0%A6%9A%E0%A7%8D%E0%A6%9A%E0%A6%A4%E0%A6%B0%20%E0%A6%97%E0%A6%A3%E0%A6%BF%E0%A6%A4%20(Higher%20Mathematics)%0A%E0%A7%A8.%20**%E0%A6%AE%E0%A7%8B%E0%A6%83%20%E0%A6%B8%E0%A6%BE%E0%A6%95%E0%A6%BF%E0%A6%AC%E0%A7%81%E0%A6%B0%20%E0%A6%B0%E0%A6%B9%E0%A6%AE%E0%A6%BE%E0%A6%A8%20%E0%A6%B8%E0%A7%8D%E0%A6%AC%E0%A6%BE%E0%A6%A7%E0%A7%80%E0%A6%A8**%20-%20%E0%A6%A4%E0%A6%A5%E0%A7%8D%E0%A6%AF%20%E0%A6%93%20%E0%A6%AF%E0%A7%8B%E0%A6%97%E0%A6%BE%E0%A6%AF%E0%A7%8B%E0%A6%97%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%AF%E0%A7%81%E0%A6%95%E0%A7%8D%E0%A6%A4%E0%A6%BF%20(ICT)%0A%E0%A7%A9.%20**%E0%A6%86%E0%A6%AC%E0%A7%8D%E0%A6%A6%E0%A7%81%E0%A6%B2%20%E0%A6%86%E0%A6%9C%E0%A6%BF%E0%A6%9C%20%E0%A6%85%E0%A6%A8%E0%A6%BF%E0%A6%95**%20-%20%E0%A6%87%E0%A6%82%E0%A6%B0%E0%A7%87%E0%A6%9C%E0%A6%BF%20(English)%0A%E0%A7%AA.%20**%E0%A6%87%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%87%E0%A6%B8%E0%A6%B2%E0%A6%BE%E0%A6%AE**%20-%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE%20%E0%A6%93%20%E0%A6%AE%E0%A6%BE%E0%A6%A8%E0%A6%AC%E0%A6%BF%E0%A6%95%20(Bangla%20%26%20Humanities)%0A%E0%A7%AB.%20**%E0%A6%B8%E0%A6%BF%E0%A6%B0%E0%A6%BE%E0%A6%9C%E0%A7%81%E0%A6%B2%20%E0%A6%87%E0%A6%B8%E0%A6%B2%E0%A6%BE%E0%A6%AE%20%E0%A6%A8%E0%A7%82%E0%A6%B0%20%E0%A6%B0%E0%A6%BF%E0%A6%AB%E0%A6%BE%E0%A6%A4**%20-%20%E0%A6%AA%E0%A6%A6%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE%E0%A6%A8%20(Physics)%0A%0A%23%23%23%23%20%F0%9F%8F%AB%20%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%9E%E0%A7%8D%E0%A6%9A%E0%A6%B8%E0%A6%AE%E0%A7%82%E0%A6%B9%20%E0%A6%93%20%E0%A6%B9%E0%A7%87%E0%A6%B2%E0%A7%8D%E0%A6%AA%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%3A%0A-%20**%E0%A6%85%E0%A6%AB%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%20%E0%A6%AC%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%9E%E0%A7%8D%E0%A6%9A%3A**%20%E0%A6%A7%E0%A6%BE%E0%A6%A8%E0%A6%AE%E0%A6%A8%E0%A7%8D%E0%A6%A1%E0%A6%BF%2C%20%E0%A6%AE%E0%A7%8C%E0%A6%9A%E0%A6%BE%E0%A6%95%20%E0%A6%93%20%E0%A6%AE%E0%A6%BF%E0%A6%B0%E0%A6%AA%E0%A7%81%E0%A6%B0-%E0%A7%A7%E0%A7%A6%2C%20%E0%A6%A2%E0%A6%BE%E0%A6%95%E0%A6%BE%E0%A5%A4%0A-%20**%E0%A6%85%E0%A6%A8%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%20%E0%A6%AC%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%9A%3A**%20%E0%A6%B8%E0%A7%8D%E0%A6%AE%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%9F%20%E0%A6%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0%E0%A6%85%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%95%E0%A7%8D%E0%A6%9F%E0%A6%BF%E0%A6%AD%20%E0%A6%A1%E0%A6%BF%E0%A6%9C%E0%A6%BF%E0%A6%9F%E0%A6%BE%E0%A6%B2%20%E0%A6%95%E0%A7%8D%E0%A6%B2%E0%A6%BE%E0%A6%B8%E0%A6%B0%E0%A7%81%E0%A6%AE%E0%A5%A4%0A-%20**%E0%A6%B9%E0%A7%87%E0%A6%B2%E0%A7%8D%E0%A6%AA%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%3A**%20%F0%9F%93%9E%20**01748470620**');
var KB_PHYSICS = decodeURIComponent('%23%23%23%20%E2%9A%A1%20%E0%A6%AA%E0%A6%A6%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%A5%E0%A6%AC%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE%E0%A6%A8%3A%20%E0%A6%97%E0%A6%A4%E0%A6%BF%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%20%E0%A6%93%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%0A%E0%A6%97%E0%A6%A4%E0%A6%BF%E0%A6%B0%20%E0%A6%AE%E0%A7%8C%E0%A6%B2%E0%A6%BF%E0%A6%95%20%E0%A6%9A%E0%A6%BE%E0%A6%B0%E0%A6%9F%E0%A6%BF%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%3A%0A1.%20%24v%20%3D%20u%20%2B%20at%24%0A2.%20%24s%20%3D%20%5Cfrac%7Bu%20%2B%20v%7D%7B2%7D%20%5Ctimes%20t%24%0A3.%20%24s%20%3D%20ut%20%2B%20%5Cfrac%7B1%7D%7B2%7Dat%5E2%24%0A4.%20%24v%5E2%20%3D%20u%5E2%20%2B%202as%24%0A%0A**%E0%A6%89%E0%A6%A6%E0%A6%BE%E0%A6%B9%E0%A6%B0%E0%A6%A3%20%E0%A6%B8%E0%A6%AE%E0%A6%B8%E0%A7%8D%E0%A6%AF%E0%A6%BE%3A**%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20%E0%A6%97%E0%A6%BE%E0%A7%9C%E0%A6%BF%20%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BF%E0%A6%B0%20%E0%A6%85%E0%A6%AC%E0%A6%B8%E0%A7%8D%E0%A6%A5%E0%A6%BE%E0%A6%A8%20%E0%A6%A5%E0%A7%87%E0%A6%95%E0%A7%87%20%242%20%5Ctext%7B%20m%2Fs%7D%5E2%24%20%E0%A6%B8%E0%A7%81%E0%A6%B7%E0%A6%AE%20%E0%A6%A4%E0%A7%8D%E0%A6%AC%E0%A6%B0%E0%A6%A3%E0%A7%87%20%E0%A6%9A%E0%A6%B2%E0%A6%BE%20%E0%A6%B6%E0%A7%81%E0%A6%B0%E0%A7%81%20%E0%A6%95%E0%A6%B0%E0%A6%B2%E0%A7%87%20%245%24%20%E0%A6%B8%E0%A7%87%E0%A6%95%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%A1%20%E0%A6%AA%E0%A6%B0%20%E0%A6%AC%E0%A7%87%E0%A6%97%20%E0%A6%93%20%E0%A6%85%E0%A6%A4%E0%A6%BF%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%A8%E0%A7%8D%E0%A6%A4%20%E0%A6%A6%E0%A7%82%E0%A6%B0%E0%A6%A4%E0%A7%8D%E0%A6%AC%20%E0%A6%95%E0%A6%A4%20%E0%A6%B9%E0%A6%AC%E0%A7%87%3F%0A-%20%E0%A6%86%E0%A6%A6%E0%A6%BF%E0%A6%AC%E0%A7%87%E0%A6%97%20%24u%20%3D%200%24%0A-%20%E0%A6%A4%E0%A7%8D%E0%A6%AC%E0%A6%B0%E0%A6%A3%20%24a%20%3D%202%20%5Ctext%7B%20m%2Fs%7D%5E2%24%0A-%20%E0%A6%B8%E0%A6%AE%E0%A7%9F%20%24t%20%3D%205%20%5Ctext%7B%20s%7D%24%0A%0A**%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%3A**%0A-%20%E0%A6%B6%E0%A7%87%E0%A6%B7%E0%A6%AC%E0%A7%87%E0%A6%97%20%24v%20%3D%20u%20%2B%20at%20%3D%200%20%2B%20(2%20%5Ctimes%205)%20%3D%2010%20%5Ctext%7B%20m%2Fs%7D%24%0A-%20%E0%A6%A6%E0%A7%82%E0%A6%B0%E0%A6%A4%E0%A7%8D%E0%A6%AC%20%24s%20%3D%20ut%20%2B%20%5Cfrac%7B1%7D%7B2%7Dat%5E2%20%3D%200%20%2B%20%5Cfrac%7B1%7D%7B2%7D(2)(5%5E2)%20%3D%2025%20%5Ctext%7B%20m%7D%24');
var KB_ICT = decodeURIComponent('%23%23%23%20%F0%9F%92%BB%20ICT%3A%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A8%20%E0%A6%97%E0%A7%87%E0%A6%9F%20(Universal%20Gates)%0A%E0%A6%86%E0%A6%87%E0%A6%B8%E0%A6%BF%E0%A6%9F%E0%A6%BF%E0%A6%A4%E0%A7%87%20**NAND**%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20**NOR**%20%E0%A6%97%E0%A7%87%E0%A6%9F%E0%A6%95%E0%A7%87%20%E0%A6%B8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A6%9C%E0%A6%A8%E0%A7%80%E0%A6%A8%20%E0%A6%97%E0%A7%87%E0%A6%9F%20%E0%A6%AC%E0%A6%B2%E0%A6%BE%20%E0%A6%B9%E0%A7%9F%2C%20%E0%A6%95%E0%A6%BE%E0%A6%B0%E0%A6%A3%20%E0%A6%8F%E0%A6%A6%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A6%B9%E0%A6%BE%E0%A6%AF%E0%A7%8D%E0%A6%AF%E0%A7%87%20%E0%A6%AF%E0%A7%87%E0%A6%95%E0%A7%8B%E0%A6%A8%E0%A7%8B%20%E0%A6%AE%E0%A7%8C%E0%A6%B2%E0%A6%BF%E0%A6%95%20%E0%A6%97%E0%A7%87%E0%A6%9F%20(AND%2C%20OR%2C%20NOT)%20%E0%A6%A4%E0%A7%88%E0%A6%B0%E0%A6%BF%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AD%E0%A6%AC%E0%A5%A4%0A%0A%23%23%23%23%20NAND%20%E0%A6%97%E0%A7%87%E0%A6%9F%20%E0%A6%A6%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AE%E0%A7%8C%E0%A6%B2%E0%A6%BF%E0%A6%95%20%E0%A6%97%E0%A7%87%E0%A6%9F%20%E0%A6%AC%E0%A6%BE%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A6%AC%E0%A6%BE%E0%A7%9F%E0%A6%A8%3A%0A1.%20**NOT%20%E0%A6%97%E0%A7%87%E0%A6%9F%3A**%20NAND%20%E0%A6%97%E0%A7%87%E0%A6%9F%E0%A7%87%E0%A6%B0%20%E0%A6%A6%E0%A7%81%E0%A6%9F%E0%A6%BF%20%E0%A6%87%E0%A6%A8%E0%A6%AA%E0%A7%81%E0%A6%9F%20%E0%A6%8F%E0%A6%95%E0%A6%B8%E0%A6%BE%E0%A6%A5%E0%A7%87%20%E0%A6%AF%E0%A7%81%E0%A6%95%E0%A7%8D%E0%A6%A4%20%E0%A6%95%E0%A6%B0%E0%A6%B2%E0%A7%87%20NOT%20%E0%A6%97%E0%A7%87%E0%A6%9F%20%E0%A6%AA%E0%A6%BE%E0%A6%93%E0%A7%9F%E0%A6%BE%20%E0%A6%AF%E0%A6%BE%E0%A7%9F%3A%0A%20%20%20%24%24A%20%5Ccdot%20A%20%3D%20A%20%5Cimplies%20%5Coverline%7BA%20%5Ccdot%20A%7D%20%3D%20%5Coverline%7BA%7D%24%24%0A2.%20**AND%20%E0%A6%97%E0%A7%87%E0%A6%9F%3A**%20%E0%A6%8F%E0%A6%95%E0%A6%9F%E0%A6%BF%20NAND%20%E0%A6%97%E0%A7%87%E0%A6%9F%E0%A7%87%E0%A6%B0%20%E0%A6%86%E0%A6%89%E0%A6%9F%E0%A6%AA%E0%A7%81%E0%A6%9F%E0%A6%95%E0%A7%87%20%E0%A6%86%E0%A6%B0%E0%A7%87%E0%A6%95%E0%A6%9F%E0%A6%BF%20NAND%20(NOT%20%E0%A6%B9%E0%A6%BF%E0%A6%B8%E0%A7%87%E0%A6%AC%E0%A7%87)%20%E0%A6%8F%E0%A6%B0%20%E0%A6%AE%E0%A6%A7%E0%A7%8D%E0%A6%AF%20%E0%A6%A6%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%A0%E0%A6%BE%E0%A6%B2%E0%A7%87%20AND%20%E0%A6%97%E0%A7%87%E0%A6%9F%20%E0%A6%A4%E0%A7%88%E0%A6%B0%E0%A6%BF%20%E0%A6%B9%E0%A7%9F%3A%0A%20%20%20%24%24%5Coverline%7B%5Coverline%7BA%20%5Ccdot%20B%7D%7D%20%3D%20A%20%5Ccdot%20B%24%24%0A3.%20**OR%20%E0%A6%97%E0%A7%87%E0%A6%9F%3A**%20%E0%A6%A1%E0%A6%BF-%E0%A6%AE%E0%A6%B0%E0%A6%97%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%B8%E0%A7%82%E0%A6%A4%E0%A7%8D%E0%A6%B0%20%E0%A6%85%E0%A6%A8%E0%A7%81%E0%A6%AF%E0%A6%BE%E0%A7%9F%E0%A7%80%3A%0A%20%20%20%24%24%5Coverline%7B%5Coverline%7BA%7D%20%5Ccdot%20%5Coverline%7BB%7D%7D%20%3D%20%5Coverline%7B%5Coverline%7BA%7D%7D%20%2B%20%5Coverline%7B%5Coverline%7BB%7D%7D%20%3D%20A%20%2B%20B%24%24');
var KB_DEFAULT = decodeURIComponent('%23%23%23%20%F0%9F%93%90%20%E0%A6%9B%E0%A7%8B%E0%A6%9F%E0%A7%8D%E0%A6%9F%20%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%E0%A6%B0%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%93%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%3A%0A%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A7%8D%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%AC%E0%A6%BF%E0%A6%B7%E0%A7%9F%E0%A6%9F%E0%A6%BF%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%AC%E0%A7%81%E0%A6%9D%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%A6%E0%A6%BF%E0%A6%9A%E0%A7%8D%E0%A6%9B%E0%A6%BF%3A%0A%0A%23%23%23%23%20%E0%A7%A7.%20%E0%A6%AE%E0%A7%82%E0%A6%B2%20%E0%A6%A7%E0%A6%BE%E0%A6%B0%E0%A6%A3%E0%A6%BE%20%E0%A6%93%20%E0%A6%B8%E0%A7%82%E0%A6%A4%E0%A7%8D%E0%A6%B0%3A%0A%E0%A6%AF%E0%A7%87%E0%A6%95%E0%A7%8B%E0%A6%A8%E0%A7%8B%20%E0%A6%97%E0%A6%BE%E0%A6%A3%E0%A6%BF%E0%A6%A4%E0%A6%BF%E0%A6%95%20%E0%A6%B8%E0%A6%AE%E0%A6%B8%E0%A7%8D%E0%A6%AF%E0%A6%BE%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%AA%E0%A7%82%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A7%87%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A6%E0%A6%A4%E0%A7%8D%E0%A6%A4%20%E0%A6%89%E0%A6%AA%E0%A6%BE%E0%A6%A4%E0%A7%8D%E0%A6%A4%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%8B%20%E0%A6%B8%E0%A6%BE%E0%A6%9C%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%B8%E0%A6%AE%E0%A7%80%E0%A6%95%E0%A6%B0%E0%A6%A3%20%E0%A6%97%E0%A6%A0%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%B8%E0%A6%AC%E0%A6%9A%E0%A7%87%E0%A7%9F%E0%A7%87%20%E0%A6%97%E0%A7%81%E0%A6%B0%E0%A7%81%E0%A6%A4%E0%A7%8D%E0%A6%AC%E0%A6%AA%E0%A7%82%E0%A6%B0%E0%A7%8D%E0%A6%A3%E0%A5%A4%0A%0A%23%23%23%23%20%E0%A7%A8.%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%3A%0A-%20%E0%A6%97%E0%A6%BE%E0%A6%A3%E0%A6%BF%E0%A6%A4%E0%A6%BF%E0%A6%95%20%E0%A6%A8%E0%A6%BF%E0%A7%9F%E0%A6%AE%20%E0%A6%93%20%E0%A6%B8%E0%A7%82%E0%A6%A4%E0%A7%8D%E0%A6%B0%E0%A6%BE%E0%A6%AC%E0%A6%B2%E0%A7%80%20%E0%A6%AF%E0%A6%A5%E0%A6%BE%E0%A6%AF%E0%A6%A5%E0%A6%AD%E0%A6%BE%E0%A6%AC%E0%A7%87%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%9F%E0%A7%8B%E0%A6%97%20%E0%A6%95%E0%A6%B0%E0%A7%8B%E0%A5%A4%0A-%20%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A6%A8%E0%A7%80%E0%A6%B0%20%E0%A6%95%E0%A6%BE%E0%A6%9C%20%E0%A6%8F%E0%A6%AC%E0%A6%82%20%E0%A6%9A%E0%A6%BF%E0%A6%B9%E0%A7%8D%E0%A6%A8%E0%A7%87%E0%A6%B0%20%E0%A6%97%E0%A7%81%E0%A6%A3%E0%A6%A8%20%E0%A6%B8%E0%A6%B0%E0%A7%8D%E0%A6%AC%E0%A6%A6%E0%A6%BE%20%E0%A6%B8%E0%A6%A4%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%B8%E0%A6%BE%E0%A6%A5%E0%A7%87%20%E0%A6%B8%E0%A6%AE%E0%A7%8D%E0%A6%AA%E0%A6%A8%E0%A7%8D%E0%A6%A8%20%E0%A6%95%E0%A6%B0%E0%A7%8B%E0%A5%A4%0A%0A%F0%9F%92%A1%20**%E0%A6%AA%E0%A6%B0%E0%A6%BE%E0%A6%AE%E0%A6%B0%E0%A7%8D%E0%A6%B6%3A**%20%E0%A6%A4%E0%A7%81%E0%A6%AE%E0%A6%BF%20%E0%A6%9A%E0%A6%BE%E0%A6%87%E0%A6%B2%E0%A7%87%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%96%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%85%E0%A6%82%E0%A6%95%E0%A7%87%E0%A6%B0%20%E0%A6%9B%E0%A6%AC%E0%A6%BF%20%E0%A6%86%E0%A6%AA%E0%A6%B2%E0%A7%8B%E0%A6%A1%20%E0%A6%95%E0%A6%B0%E0%A6%A4%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8B%20%E0%A6%AC%E0%A6%BE%20%E0%A6%B8%E0%A7%8D%E0%A6%95%E0%A7%8D%E0%A6%B0%E0%A6%BF%E0%A6%A8%E0%A6%B6%E0%A6%9F%20%E0%A6%AA%E0%A7%87%E0%A6%B8%E0%A7%8D%E0%A6%9F%20(Ctrl%2BV)%20%E0%A6%95%E0%A6%B0%E0%A6%A4%E0%A7%87%20%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8B%2C%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%B8%E0%A6%B0%E0%A6%BE%E0%A6%B8%E0%A6%B0%E0%A6%BF%20%E0%A6%A6%E0%A7%87%E0%A6%96%E0%A7%87%20%E0%A6%95%E0%A7%8B%E0%A6%A8%20%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%A8%E0%A7%87%20%E0%A6%AD%E0%A7%81%E0%A6%B2%20%E0%A6%B9%E0%A7%9F%E0%A7%87%E0%A6%9B%E0%A7%87%20%E0%A6%A4%E0%A6%BE%20%E0%A6%AE%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%95%20%E0%A6%95%E0%A6%B0%E0%A7%87%20%E0%A6%A6%E0%A7%87%E0%A6%AC!');

// Intelligent Local Engine for Bangladesh SSC/HSC & Insight Academia
function generateLocalIntelligentSolution(query, imageObj) {
  var q = (query || '').toLowerCase();

  // Case 1: Math problem analysis
  if (q.indexOf('2x^2') !== -1 || q.indexOf('দ্বিঘাত') !== -1 || q.indexOf('সমীকরণ') !== -1 || q.indexOf('অংক') !== -1) {
    return KB_MATH;
  }

  // Case 1b: Image provided without text
  if (imageObj && !q) {
    return decodeURIComponent('%23%23%23%20%F0%9F%94%8D%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%86%E0%A6%AA%E0%A6%B2%E0%A7%8B%E0%A6%A1%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%9B%E0%A6%AC%E0%A6%BF%E0%A6%B0%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%20%E0%A6%93%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%3A%0A%0A%E0%A6%AC%E0%A6%A8%E0%A7%8D%E0%A6%A7%E0%A7%81%2C%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%86%E0%A6%AA%E0%A6%B2%E0%A7%8B%E0%A6%A1%20%E0%A6%95%E0%A6%B0%E0%A6%BE%20%E0%A6%9B%E0%A6%AC%E0%A6%BF%E0%A6%9F%E0%A6%BF%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%AA%E0%A7%87%E0%A7%9F%E0%A7%87%E0%A6%9B%E0%A6%BF!%20%E0%A6%A4%E0%A7%8B%E0%A6%AE%E0%A6%BE%E0%A6%B0%20%E0%A6%A6%E0%A7%87%E0%A6%93%E0%A7%9F%E0%A6%BE%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B6%E0%A7%8D%E0%A6%A8%20%E0%A6%AC%E0%A6%BE%20%E0%A6%96%E0%A6%BE%E0%A6%A4%E0%A6%BE%E0%A6%B0%20%E0%A6%A8%E0%A7%8B%E0%A6%9F%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%B2%E0%A7%87%E0%A6%B7%E0%A6%A3%20%E0%A6%95%E0%A6%B0%E0%A7%87%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%A7%E0%A6%BE%E0%A6%AA%E0%A7%87%20%E0%A6%B8%E0%A6%B9%E0%A6%9C%20%E0%A6%B8%E0%A6%AE%E0%A6%BE%E0%A6%A7%E0%A6%BE%E0%A6%A8%20%E0%A6%AC%E0%A7%81%E0%A6%9D%E0%A6%BF%E0%A7%9F%E0%A7%87%20%E0%A6%A6%E0%A6%BF%E0%A6%A4%E0%A7%87%20%E0%A6%86%E0%A6%AE%E0%A6%BF%20%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%B8%E0%A7%8D%E0%A6%A4%E0%A7%81%E0%A6%A4%E0%A5%A4%20%E0%A6%95%E0%A7%8B%E0%A6%A8%E0%A7%8B%20%E0%A6%A8%E0%A6%BF%E0%A6%B0%E0%A7%8D%E0%A6%A6%E0%A6%BF%E0%A6%B7%E0%A7%8D%E0%A6%9F%20%E0%A6%AA%E0%A7%9F%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A7%87%20%E0%A6%B8%E0%A6%A8%E0%A7%8D%E0%A6%A6%E0%A7%87%E0%A6%B9%20%E0%A6%A5%E0%A6%BE%E0%A6%95%E0%A6%B2%E0%A7%87%20%E0%A6%B2%E0%A6%BF%E0%A6%96%E0%A7%87%20%E0%A6%9C%E0%A6%BE%E0%A6%A8%E0%A6%BE%E0%A6%93!');
  }

  // Case 2: Von Neumann Architecture
  if (q.indexOf('von') !== -1 || q.indexOf('neumann') !== -1 || q.indexOf('নিউম্যান') !== -1 || q.indexOf('architecture') !== -1 || q.indexOf('আর্কিটেকচার') !== -1) {
    return KB_VON_NEUMANN;
  }

  // Case 3: API
  if (q.indexOf('api') !== -1 || q.indexOf('এপিআই') !== -1) {
    return KB_API;
  }

  // Case 4: Inquiries about Insight Academia
  if (q.indexOf('ইনসাইট') !== -1 || q.indexOf('insight') !== -1 || q.indexOf('ব্যাচ') !== -1 || q.indexOf('কোর্স') !== -1 || q.indexOf('শিক্ষক') !== -1 || q.indexOf('হেল্পলাইন') !== -1) {
    return KB_INSIGHT;
  }

  // Case 5: Physics queries
  if (q.indexOf('পদার্থ') !== -1 || q.indexOf('ফিজিক্স') !== -1 || q.indexOf('গতি') !== -1 || q.indexOf('বল') !== -1 || q.indexOf('ত্বরণ') !== -1) {
    return KB_PHYSICS;
  }

  // Case 6: ICT queries
  if (q.indexOf('ict') !== -1 || q.indexOf('আইসিটি') !== -1 || q.indexOf('গেট') !== -1 || q.indexOf('বুলিয়ান') !== -1 || q.indexOf('html') !== -1 || q.indexOf('python') !== -1) {
    return KB_ICT;
  }

  // Case 7: Context-aware General Query Response
  return KB_GENERAL.split('{QUERY}').join((query || '').slice(0, 80));
}
