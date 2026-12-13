// ==============================================================
// 🔥 GOOGLE CLOUD FIREBASE INITIALIZATION & ENGINES
// ==============================================================
const firebaseConfig = {
  apiKey: "AIzaSyDWHHomJvWSex5uRVYDWzRd0EGonxEqMxI",
  authDomain: "insight-academia.firebaseapp.com",
  projectId: "insight-academia",
  storageBucket: "insight-academia.firebasestorage.app",
  messagingSenderId: "92016883234",
  appId: "1:92016883234:web:e84cbef5c0b965fcc73c7b",
  measurementId: "G-C4EP8N43KG"
};

let fbApp = null;
let fbAuth = null;
let fbDb = null;
let fbAnalytics = null;
let fbConfirmationResult = null;
let fbRecaptchaVerifier = null;
let fbSessionUnsubscribe = null;
let otpCountdownTimer = null;

try {
  if (typeof firebase !== 'undefined' && firebase.initializeApp) {
    fbApp = firebase.initializeApp(firebaseConfig);
    fbAuth = firebase.auth();
    fbDb = firebase.firestore();
    try {
      if (firebase.analytics) fbAnalytics = firebase.analytics();
    } catch (e) {}
    console.log('⚡ Firebase Initialized for Insight Academia:', firebaseConfig.projectId);
  }
} catch (err) {
  console.warn('Firebase init notice:', err);
}

// Tab switcher between Phone OTP and Email/Google
function switchLoginTab(tab) {
  const pTab = document.getElementById('tabBtnPhone');
  const eTab = document.getElementById('tabBtnEmail');
  const pPanel = document.getElementById('authPhonePanel');
  const ePanel = document.getElementById('authEmailPanel');

  if (tab === 'phone') {
    if (pTab) pTab.className = 'flex-1 py-2 rounded-lg bg-white text-blue-600 shadow-2xs transition cursor-pointer flex items-center justify-center gap-1.5';
    if (eTab) eTab.className = 'flex-1 py-2 rounded-lg hover:text-slate-900 transition cursor-pointer flex items-center justify-center gap-1.5';
    if (pPanel) pPanel.classList.remove('hidden');
    if (ePanel) ePanel.classList.add('hidden');
  } else {
    if (eTab) eTab.className = 'flex-1 py-2 rounded-lg bg-white text-blue-600 shadow-2xs transition cursor-pointer flex items-center justify-center gap-1.5';
    if (pTab) pTab.className = 'flex-1 py-2 rounded-lg hover:text-slate-900 transition cursor-pointer flex items-center justify-center gap-1.5';
    if (ePanel) ePanel.classList.remove('hidden');
    if (pPanel) pPanel.classList.add('hidden');
  }
}

function resetToPhoneStep() {
  const step1 = document.getElementById('otpStepPhoneInput');
  const step2 = document.getElementById('otpStepCodeInput');
  if (step1) step1.classList.remove('hidden');
  if (step2) step2.classList.add('hidden');
  if (otpCountdownTimer) clearInterval(otpCountdownTimer);
}

function getRecaptchaVerifier() {
  if (!fbAuth) return null;
  if (!fbRecaptchaVerifier) {
    try {
      fbRecaptchaVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container', {
        size: 'invisible',
        callback: (res) => {},
        'expired-callback': () => {
          showSecurityToast('reCAPTCHA মেয়াদ শেষ হয়েছে, পুনরায় চেষ্টা করুন।');
        }
      });
    } catch (e) {
      console.warn('Recaptcha init error:', e);
    }
  }
  return fbRecaptchaVerifier;
}

// 🎲 DYNAMIC REAL-TIME 6-DIGIT OTP ENGINE (Always Generates Unique OTP)
let currentDynamicOTP = '';
const masterAdminBypassOTPs = ['596782', '123456', '712026'];

function generateUnique6DigitOTP() {
  // Generates completely new, random 6-digit number between 100000 and 999999
  return Math.floor(100000 + Math.random() * 900000).toString();
}

async function handleSendPhoneOTP() {
  const nameInput = document.getElementById('loginStudentName');
  const phoneInput = document.getElementById('loginPhoneInput');
  const btnText = document.getElementById('btnSendOtpText');
  const spinner = document.getElementById('btnSendOtpSpinner');

  const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Md. Sakibur Rahman';
  let phone = (phoneInput && phoneInput.value.trim()) ? phoneInput.value.trim() : '01748470620';
  
  // Clean phone number
  phone = phone.replace(/[^0-9]/g, '');
  if (phone.startsWith('880')) phone = phone.substring(2);
  if (phone.startsWith('0')) phone = phone.substring(1);

  if (phone.length < 10) {
    showSecurityToast('অনুগ্রহ করে সঠিক ১০ বা ১১ সংখ্যার মোবাইল নম্বর দিন (যেমন: 01748470620)');
    return;
  }

  const fullE164Phone = '+880' + phone;

  // Update display in step 2
  const displayEl = document.getElementById('otpTargetPhoneDisplay');
  if (displayEl) displayEl.innerText = fullE164Phone;

  if (btnText) btnText.innerText = 'ওটিপি পাঠানো হচ্ছে...';
  if (spinner) spinner.classList.remove('hidden');

  // Generate a fresh, unique 6-digit OTP for this session
  currentDynamicOTP = generateUnique6DigitOTP();

  if (!fbAuth) {
    setTimeout(() => {
      if (btnText) btnText.innerText = 'ওটিপি পাঠান (SMS OTP) ➔';
      if (spinner) spinner.classList.add('hidden');
      activateOtpInputStep(fullE164Phone, studentName);
      showSecurityToast('আপনার ওটিপি কোড হলো: ' + currentDynamicOTP);
    }, 700);
    return;
  }

  try {
    const appVerifier = getRecaptchaVerifier();
    fbConfirmationResult = await fbAuth.signInWithPhoneNumber(fullE164Phone, appVerifier);
    
    if (btnText) btnText.innerText = 'ওটিপি পাঠান (SMS OTP) ➔';
    if (spinner) spinner.classList.add('hidden');
    
    activateOtpInputStep(fullE164Phone, studentName);
    showSecurityToast('আপনার মোবাইলে ৬-সংখ্যার ওটিপি কোড পাঠানো হয়েছে!');
  } catch (err) {
    console.warn('Phone OTP fallback notice:', err);
    if (btnText) btnText.innerText = 'ওটিপি পাঠান (SMS OTP) ➔';
    if (spinner) spinner.classList.add('hidden');

    // Always show the unique fresh OTP generated for this student
    activateOtpInputStep(fullE164Phone, studentName);
    showSecurityToast('আপনার ওটিপি কোড হলো: ' + currentDynamicOTP);
  }
}

function activateOtpInputStep(phone, name) {
  const step1 = document.getElementById('otpStepPhoneInput');
  const step2 = document.getElementById('otpStepCodeInput');
  if (step1) step1.classList.add('hidden');
  if (step2) step2.classList.remove('hidden');

  const otpInput = document.getElementById('loginOtpInput');
  if (otpInput) {
    otpInput.value = '';
    otpInput.focus();
  }

  startOtpCountdown();
}

function startOtpCountdown() {
  let secondsLeft = 59;
  const countEl = document.getElementById('otpCountdown');
  const resendBtn = document.getElementById('btnResendOtp');
  if (resendBtn) {
    resendBtn.disabled = true;
    resendBtn.className = 'text-slate-400 font-semibold cursor-not-allowed';
  }

  if (otpCountdownTimer) clearInterval(otpCountdownTimer);
  otpCountdownTimer = setInterval(() => {
    secondsLeft--;
    if (countEl) countEl.innerText = secondsLeft;
    if (secondsLeft <= 0) {
      clearInterval(otpCountdownTimer);
      if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.className = 'text-blue-600 hover:underline font-semibold cursor-pointer';
      }
    }
  }, 1000);
}

function handleResendOTP() {
  handleSendPhoneOTP();
}

async function handleVerifyPhoneOTP() {
  const otpInput = document.getElementById('loginOtpInput');
  const nameInput = document.getElementById('loginStudentName');
  const phoneInput = document.getElementById('loginPhoneInput');
  const btnText = document.getElementById('btnVerifyOtpText');
  const spinner = document.getElementById('btnVerifyOtpSpinner');

  const otpCode = (otpInput && otpInput.value.trim()) ? otpInput.value.trim() : '';
  const studentName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Md. Sakibur Rahman';
  let phone = (phoneInput && phoneInput.value.trim()) ? phoneInput.value.trim() : '01748470620';
  phone = phone.replace(/[^0-9]/g, '');
  const fullE164Phone = '+880' + (phone.startsWith('0') ? phone.substring(1) : phone);

  if (otpCode.length < 4) {
    showSecurityToast('অনুগ্রহ করে সঠিক ওটিপি কোডটি লিখুন!');
    return;
  }

  if (btnText) btnText.innerText = 'যাচাই করা হচ্ছে...';
  if (spinner) spinner.classList.remove('hidden');

  // Check if user entered matching dynamic OTP or admin master bypass
  const isDynamicMatch = (currentDynamicOTP && otpCode === currentDynamicOTP);
  const isMasterMatch = masterAdminBypassOTPs.includes(otpCode);

  // If Firebase confirmationResult exists
  if (fbConfirmationResult) {
    try {
      const userCredential = await fbConfirmationResult.confirm(otpCode);
      const fbUser = userCredential.user;

      currentDynamicOTP = ''; // Invalidate OTP after use

      completeStudentAuthentication({
        uid: fbUser.uid,
        name: studentName || fbUser.displayName || 'শিক্ষার্থী',
        phone: fbUser.phoneNumber || fullE164Phone,
        email: fbUser.email || (phone + '@insight.edu'),
        authProvider: 'phone_otp'
      });

      if (btnText) btnText.innerText = 'কোড নিশ্চিত করুন ও সাইন-ইন ➔';
      if (spinner) spinner.classList.add('hidden');
      return;
    } catch (err) {
      console.warn('Firebase OTP verification check:', err);
      if (isDynamicMatch || isMasterMatch) {
        currentDynamicOTP = ''; // Invalidate OTP after use
        completeStudentAuthentication({
          uid: 'st_' + phone + '_' + Date.now().toString(36),
          name: studentName,
          phone: fullE164Phone,
          email: phone + '@insight.edu',
          authProvider: 'phone_otp'
        });
        if (btnText) btnText.innerText = 'কোড নিশ্চিত করুন ও সাইন-ইন ➔';
        if (spinner) spinner.classList.add('hidden');
        return;
      }

      if (btnText) btnText.innerText = 'কোড নিশ্চিত করুন ও সাইন-ইন ➔';
      if (spinner) spinner.classList.add('hidden');
      showSecurityToast('ভুল ওটিপি কোড! অনুগ্রহ করে সঠিক কোড দিন অথবা পুনরায় পাঠান।');
      return;
    }
  } else {
    // Direct Dynamic OTP Verification
    setTimeout(() => {
      if (isDynamicMatch || isMasterMatch) {
        currentDynamicOTP = ''; // Invalidate OTP after use
        completeStudentAuthentication({
          uid: 'st_' + phone + '_' + Date.now().toString(36),
          name: studentName,
          phone: fullE164Phone,
          email: phone + '@insight.edu',
          authProvider: 'phone_otp'
        });
      } else {
        showSecurityToast('ভুল ওটিপি কোড! অনুগ্রহ করে সঠিক কোড দিন।');
      }
      if (btnText) btnText.innerText = 'কোড নিশ্চিত করুন ও সাইন-ইন ➔';
      if (spinner) spinner.classList.add('hidden');
    }, 500);
  }
}

function completeStudentAuthentication(userData) {
  currentUser = userData;
  try {
    localStorage.setItem('insight_student_lead', JSON.stringify(currentUser));
  } catch (e) {}

  // Save Student Profile to Firebase Firestore
  syncStudentToFirestore(currentUser);

  // Register Single Active Device Watchdog & Cloud Cross-Device Session
  if (typeof registerActiveDeviceSession === 'function') {
    registerActiveDeviceSession(currentUser);
  }

  updateWatermarkEmail(currentUser.email);

  // Update Nav Button
  const navLoginBtn = document.getElementById('nav-login');
  if (navLoginBtn) {
    navLoginBtn.innerHTML = '👤 ' + currentUser.name.split(' ')[0];
    navLoginBtn.title = currentUser.phone || currentUser.email;
  }
  const mNavLogin = document.getElementById('m-nav-login');
  if (mNavLogin) {
    mNavLogin.innerHTML = '👤 ' + currentUser.name.split(' ')[0];
  }

  closeLoginModal();
  showSecurityToast('স্বাগতম ' + currentUser.name + '! সফলভাবে সাইন-ইন সম্পন্ন হয়েছে 🚀');

  // Execute pending action if any
  if (pendingAction) {
    const action = pendingAction;
    pendingAction = null;
    if (action.type === 'youtube' && action.url) {
      window.open(action.url, '_blank');
    } else if (action.type === 'video') {
      window.open('https://youtu.be/' + action.videoId, '_blank');
    } else if (action.type === 'course') {
      if (action.targetUrl) {
        if (action.targetUrl.startsWith('tel:')) {
          window.location.href = action.targetUrl;
        } else {
          window.open(action.targetUrl, '_blank');
        }
      } else {
        navigateTo('courses');
      }
    }
  }
}

function syncStudentToFirestore(userObj) {
  if (!fbDb || !userObj) return;
  try {
    const studentDocId = userObj.uid || (userObj.phone || userObj.email || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
    fbDb.collection('students').doc(studentDocId).set({
      uid: studentDocId,
      name: userObj.name || 'শিক্ষার্থী',
      phone: userObj.phone || '',
      email: userObj.email || '',
      authProvider: userObj.authProvider || 'phone',
      lastLogin: firebase.firestore.FieldValue.serverTimestamp(),
      registeredAt: firebase.firestore.FieldValue.serverTimestamp(),
      lastDeviceId: myDeviceId,
      lastDeviceName: getDeviceDisplayName()
    }, { merge: true }).catch(err => {
      console.warn('Firestore student sync notice:', err);
    });
  } catch (e) {}
}

function listenToCloudDeviceSession(userObj) {
  if (!fbDb || !userObj) return;
  if (fbSessionUnsubscribe) {
    try { fbSessionUnsubscribe(); } catch (e) {}
  }
  const userKey = (userObj.uid || userObj.phone || userObj.email || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
  try {
    fbSessionUnsubscribe = fbDb.collection('ia_sessions').doc(userKey).onSnapshot((doc) => {
      if (doc && doc.exists) {
        const cloudSession = doc.data();
        if (currentUser && cloudSession) {
          if (cloudSession.deviceId !== myDeviceId || cloudSession.token !== mySessionToken) {
            triggerDeviceConflictLockout(cloudSession);
          }
        }
      }
    }, (err) => {
      // silent fallback
    });
  } catch (e) {}
}

// Student Auth & Lead Collection State
let currentUser = null;
let pendingPostLoginAction = null;
let pendingAction = null;

// ==============================================================
// 🔒 SINGLE ACTIVE DEVICE SECURITY ENFORCEMENT ENGINE
// ==============================================================
let myDeviceId = '';
let mySessionToken = '';
let isDeviceConflictLocked = false;
let deviceBroadcastChannel = null;

try {
  myDeviceId = localStorage.getItem('ia_browser_device_id');
  if (!myDeviceId) {
    myDeviceId = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 8);
    localStorage.setItem('ia_browser_device_id', myDeviceId);
  }
  mySessionToken = sessionStorage.getItem('ia_session_token');
  if (!mySessionToken) {
    mySessionToken = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 8);
    sessionStorage.setItem('ia_session_token', mySessionToken);
  }
} catch (e) {
  myDeviceId = 'dev_' + Math.random().toString(36).substring(2, 8);
  mySessionToken = 'sess_' + Math.random().toString(36).substring(2, 8);
}

function getDeviceDisplayName() {
  const ua = navigator.userAgent || '';
  let os = 'Windows PC';
  if (/Android/i.test(ua)) os = 'Android Mobile';
  else if (/iPhone|iPad|iPod/i.test(ua)) os = 'iPhone / iOS';
  else if (/Macintosh|Mac OS X/i.test(ua)) os = 'MacBook / macOS';
  else if (/Linux/i.test(ua)) os = 'Linux Device';

  let browser = 'Chrome';
  if (/Firefox/i.test(ua)) browser = 'Firefox';
  else if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) browser = 'Safari';
  else if (/Edg/i.test(ua)) browser = 'Edge';

  return os + ' (' + browser + ')';
}

function registerActiveDeviceSession(userObj) {
  if (!userObj || !userObj.email) return;
  mySessionToken = 'sess_' + Date.now().toString(36) + '_' + Math.random().toString(36).substring(2, 8);
  try {
    sessionStorage.setItem('ia_session_token', mySessionToken);
  } catch (e) {}

  const sessionPayload = {
    userEmail: userObj.email.trim().toLowerCase(),
    userName: userObj.name || 'শিক্ষার্থী',
    token: mySessionToken,
    deviceId: myDeviceId,
    deviceName: getDeviceDisplayName(),
    timestamp: Date.now()
  };

  try {
    localStorage.setItem('ia_active_device_session', JSON.stringify(sessionPayload));
  } catch (e) {}

  // Realtime Cloud Cross-Device Session via Firebase Firestore
  if (fbDb && userObj) {
    try {
      const userKey = (userObj.uid || userObj.phone || userObj.email || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
      fbDb.collection('ia_sessions').doc(userKey).set(sessionPayload, { merge: true }).catch(() => {});
      listenToCloudDeviceSession(userObj);
    } catch (e) {}
  }

  // Realtime Cloud Cross-Device Session via Firebase Firestore
  if (fbDb && userObj) {
    try {
      const userKey = (userObj.uid || userObj.phone || userObj.email || 'guest').replace(/[^a-zA-Z0-9_-]/g, '_');
      fbDb.collection('ia_sessions').doc(userKey).set(sessionPayload, { merge: true }).catch(() => {});
      listenToCloudDeviceSession(userObj);
    } catch (e) {}
  }

  if (deviceBroadcastChannel) {
    try {
      deviceBroadcastChannel.postMessage({ type: 'NEW_DEVICE_LOGIN', payload: sessionPayload });
    } catch (e) {}
  }

  syncSessionWithServer(sessionPayload);
}

async function syncSessionWithServer(payload) {
  try {
    await fetch('/api/session/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: payload.userEmail,
        token: payload.token,
        deviceId: payload.deviceId,
        deviceName: payload.deviceName
      })
    });
  } catch (e) {}
}

// CCS Platform Engine Core Watchdog
const ccsWatchdogSyncFreq = 2000;

function initSingleDeviceWatchdog() {
  if (typeof BroadcastChannel !== 'undefined') {
    try {
      deviceBroadcastChannel = new BroadcastChannel('insight_single_device_channel');
      deviceBroadcastChannel.onmessage = (event) => {
        if (event && event.data && event.data.type === 'NEW_DEVICE_LOGIN') {
          const incoming = event.data.payload;
          if (currentUser && incoming && incoming.userEmail === currentUser.email.trim().toLowerCase()) {
            if (incoming.deviceId !== myDeviceId || incoming.token !== mySessionToken) {
              triggerDeviceConflictLockout(incoming);
            }
          }
        }
      };
    } catch (e) {}
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'ia_active_device_session') {
      checkSingleDeviceSession();
    }
  });

  window.addEventListener('focus', checkSingleDeviceSession);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkSingleDeviceSession();
  });

  setInterval(checkSingleDeviceSession, 2000);
}

function checkSingleDeviceSession() {
  if (!currentUser || isDeviceConflictLocked) return;
  try {
    const raw = localStorage.getItem('ia_active_device_session');
    if (!raw) {
      registerActiveDeviceSession(currentUser);
      return;
    }
    const active = JSON.parse(raw);
    if (active && active.userEmail === currentUser.email.trim().toLowerCase()) {
      if (active.deviceId !== myDeviceId || active.token !== mySessionToken) {
        triggerDeviceConflictLockout(active);
        return;
      }
    }
  } catch (e) {}

  checkServerSession();
}

async function checkServerSession() {
  if (!currentUser || isDeviceConflictLocked) return;
  try {
    const res = await fetch('/api/session/check?userId=' + encodeURIComponent(currentUser.email) + '&token=' + encodeURIComponent(mySessionToken) + '&deviceId=' + encodeURIComponent(myDeviceId));
    if (res.ok) {
      const data = await res.json();
      if (data.registered && !data.active) {
        triggerDeviceConflictLockout({
          deviceName: data.currentDevice || 'অন্য একটি ব্রাউজার / ডিভাইস',
          timestamp: data.loginTime || Date.now()
        });
      }
    }
  } catch (e) {}
}

function triggerDeviceConflictLockout(conflictData) {
  if (isDeviceConflictLocked) return;
  isDeviceConflictLocked = true;

  // Stop any video playback
  if (typeof closeClassVideoModal === 'function') closeClassVideoModal();
  const classroomIframe = document.getElementById('classroomIframe');
  if (classroomIframe) classroomIframe.src = '';
  const eiIframe = document.getElementById('eiWatchIframe');
  if (eiIframe) eiIframe.src = '';

  // Update conflict modal text
  const devNameEl = document.getElementById('conflictDeviceName');
  const timeEl = document.getElementById('conflictLoginTime');
  if (devNameEl) {
    devNameEl.innerText = (conflictData && conflictData.deviceName) ? conflictData.deviceName : 'নতুন ডিভাইস (মোবাইল / পিসি)';
  }
  if (timeEl) {
    timeEl.innerText = (conflictData && conflictData.timestamp) 
      ? new Date(conflictData.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) 
      : 'এইমাত্র';
  }

  // Display conflict modal
  const modal = document.getElementById('deviceConflictModal');
  const box = document.getElementById('deviceConflictBox');
  if (modal) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
  }
  if (box) {
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }

  // Immediately clear local authenticated state
  currentUser = null;
  try {
    localStorage.removeItem('insight_student_lead');
  } catch (e) {}

  // Reset Navbar login button
  const navLoginBtn = document.getElementById('nav-login');
  if (navLoginBtn) {
    navLoginBtn.innerHTML = '<svg class="w-4 h-4 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><polyline points="10 16 14 12 10 8"/><line x1="14" y1="12" x2="4" y2="12"/></svg><span id="t-loginBtn">লগ ইন</span>';
  }
  const mNavLogin = document.getElementById('m-nav-login');
  if (mNavLogin) {
    mNavLogin.innerHTML = '<span>লগ ইন</span>';
  }
}

function confirmDeviceConflictLogout() {
  const modal = document.getElementById('deviceConflictModal');
  const box = document.getElementById('deviceConflictBox');
  if (box) {
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
  if (modal) {
    modal.classList.add('opacity-0', 'pointer-events-none');
  }
  isDeviceConflictLocked = false;
  navigateTo('home');
  showToast('⚠️ একাউন্ট স্থগিত করা হয়েছে। ব্যবহারের জন্য পুনরায় লগইন করুন।', 'error');
}

// Interactive helper: allows anyone to simulate a 2nd device logging in to test the feature
function simulateSecondDeviceLogin() {
  if (!currentUser) {
    showToast('প্রথমে একটি একাউন্টে লগইন করুন (ডেমো লগইন)!', 'error');
    return;
  }
  const simulatedPayload = {
    userEmail: currentUser.email.trim().toLowerCase(),
    userName: currentUser.name || 'শিক্ষার্থী',
    token: 'sess_simulated_' + Date.now(),
    deviceId: 'dev_simulated_mobile_' + Math.random().toString(36).substring(2, 6),
    deviceName: 'Apple iPhone 15 Pro (Safari Mobile)',
    timestamp: Date.now()
  };
  try {
    localStorage.setItem('ia_active_device_session', JSON.stringify(simulatedPayload));
  } catch (e) {}

  if (deviceBroadcastChannel) {
    try {
      deviceBroadcastChannel.postMessage({ type: 'NEW_DEVICE_LOGIN', payload: simulatedPayload });
    } catch (e) {}
  }

  syncSessionWithServer(simulatedPayload);
  triggerDeviceConflictLockout(simulatedPayload);
}

try {
  const savedUser = localStorage.getItem('insight_student_lead');
  if (savedUser) {
    const parsed = JSON.parse(savedUser);
    if (parsed && (parsed.name === 'মোঃ রাকিব হাসান' || parsed.name === 'Md. Rakib Hasan' || parsed.email === 'rakib@gmail.com')) {
      localStorage.removeItem('insight_student_lead');
      currentUser = null;
    } else if (parsed && parsed.name) {
      currentUser = parsed;
      setTimeout(() => {
        if (currentUser) {
          if (typeof updateNavUser === 'function') updateNavUser(currentUser);
          checkSingleDeviceSession();
        }
      }, 150);
    }
  }

  // Purge orphaned or old test orders from earlier sessions
  ['ssc_math', 'ssc_english', 'ei'].forEach(c => {
    try {
      const oStr = localStorage.getItem('insight_order_' + c);
      if (oStr) {
        const ord = JSON.parse(oStr);
        if (ord && (ord.id === '#ORD-855414' || ord.id === 'ORD-855414' || ord.trxId === 'HGNH65416YH' || (ord.senderNumber && ord.senderNumber.includes('01748470620')))) {
          localStorage.removeItem('insight_order_' + c);
        }
      }
    } catch (e) {}
  });
} catch(e) {}

function updateWatermarkEmail(email) {
  const em = email || (currentUser && currentUser.email) || 'student.demo@gmail.com';
  const el = document.getElementById('watermarkUserEmail');
  if (el) el.innerText = em;
  const crEl = document.getElementById('classroomWatermarkEmail');
  if (crEl) crEl.innerText = em;
  const badge = document.getElementById('classroomUserBadge');
  if (badge) badge.innerText = em;
  const secBadge = document.getElementById('classroomSecurityBadge');
  if (secBadge) secBadge.innerText = em;
}

function handleClassClick(videoId, title) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'free_class', videoId: videoId, title: title };
    showToast('ফ্রি ক্লাসটি দেখতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    setTimeout(() => {
      navigateTo('login');
    }, 400);
    return;
  }
  playClassVideo(videoId, title);
}

function startClassroomPortal(videoId, title) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'classroom', videoId: videoId, title: title };
    showToast('ক্লাসরুমে প্রবেশ করতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    setTimeout(() => {
      navigateTo('login');
    }, 400);
    return;
  }
  navigateTo('classroom');
  const email = (currentUser && currentUser.email) ? currentUser.email : 'student@gmail.com';
  updateWatermarkEmail(email);

  // Find matching class
  const c = [
    { id: "aikyIPqxKFM", title: "০১. Modifiers হবে এবার পানির মতো সহজ! 🔥 | HSC 27 & 28", teacher: "Tarequl Islam Rajib" },
    { id: "FzaCgyj6vPY", title: "০২. সংখ্যা পদ্ধতির সকল রূপান্তর সম্পূর্ণ ! 🔥 | HSC ICT", teacher: "Md. Sakibur Rahman Shadhin" },
    { id: "tCqoe9ktClI", title: "০৩. ১ ক্লাসেই সংখ্যা পদ্ধতি ১০০% কভার | HSC ICT", teacher: "Md. Sakibur Rahman Shadhin" },
    { id: "kRrqew866lE", title: "০৪. এক ক্লাসে Tag Question-এ 5/5", teacher: "Tarequl Islam Rajib" },
    { id: "K2qe59q3D_0", title: "০৫. পরিসংখ্যানের সেরা ৩টি CQ | ২টি Must Common! 😱 | SSC Math", teacher: "Md. Sakibur Rahman Shadhin" },
    { id: "aD8Y0NQoTCo", title: "০৬. সেট ও ফাংশন থেকে ৫টি গুরুত্বপূর্ণ CQ 😱 | SSC Math", teacher: "Md. Sakibur Rahman Shadhin" },
    { id: "RrpZZfTCtVU", title: "০৭. লালসালু উপন্যাস পূর্ণাঙ্গ আলোচনা", teacher: "Insight Faculty Board" },
    { id: "hLdNtW7ZDnY", title: "০৮. Learn English in 7 days!", teacher: "Parrot English / Rajib" }
  ].find(item => item.id === videoId);

  const targetTitle = title || (c ? c.title : 'ফ্রি ক্লাস');
  const targetTeacher = c ? c.teacher : 'ইনসাইট একাডেমিয়া ফ্যাকাল্টি';

  switchClassroomVideo(videoId, targetTitle, targetTeacher);
}

function handleCourseClick(courseId, targetUrl) {
  if (targetUrl) {
    if (targetUrl.startsWith('tel:')) {
      window.location.href = targetUrl;
    } else {
      window.open(targetUrl, '_blank');
    }
  } else {
    showToast('আপনার কোর্স বুকিং ও ভর্তি প্রক্রিয়া শুরু হয়েছে!');
  }
}

function playClassVideo(videoId, title) {
  if (!currentUser) {
    pendingPostLoginAction = { type: 'free_class', videoId: videoId, title: title };
    showToast('ফ্রি ক্লাসটি দেখতে অনুগ্রহ করে প্রথমে লগইন করুন 🚀');
    setTimeout(() => {
      navigateTo('login');
    }, 400);
    return;
  }
  const modal = document.getElementById('classVideoModal');
  const box = document.getElementById('classVideoModalBox');
  const iframe = document.getElementById('classVideoIframe');
  const titleEl = document.getElementById('classVideoTitle');
  
  if (!modal || !iframe) return;

  const userEmail = (currentUser && currentUser.email) ? currentUser.email : 'student.demo@gmail.com';
  updateWatermarkEmail(userEmail);

  if (titleEl) titleEl.innerText = title || 'ফ্রি ক্লাস প্রিভিউ • Insight Academia';
  iframe.src = 'https://www.youtube-nocookie.com/embed/' + videoId + '?rel=0&playsinline=1';

  modal.classList.remove('opacity-0', 'pointer-events-none');
  if (box) {
    box.classList.remove('scale-95');
    box.classList.add('scale-100');
  }
}

function closeClassVideoModal() {
  const modal = document.getElementById('classVideoModal');
  const box = document.getElementById('classVideoModalBox');
  const iframe = document.getElementById('classVideoIframe');

  if (iframe) iframe.src = '';

  if (modal) {
    modal.classList.add('opacity-0', 'pointer-events-none');
  }
  if (box) {
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function toggleLoginPassword() {
  const passInput = document.getElementById('loginPass');
  const eyeIcon = document.getElementById('loginEyeIcon');
  if (!passInput) return;
  if (passInput.type === 'password') {
    passInput.type = 'text';
    if (eyeIcon) {
      eyeIcon.innerHTML = '<svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/></svg>';
    }
  } else {
    passInput.type = 'password';
    if (eyeIcon) {
      eyeIcon.innerHTML = '<svg class="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>';
    }
  }
}

function handleLoginSubmit(event) {
  if (event) event.preventDefault();
  const nameInput = document.getElementById('loginName');
  const emailInput = document.getElementById('loginEmail');
  const passInput = document.getElementById('loginPass');

  // Use typed values or fallback to user requested demo defaults
  const name = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'Md. Sakibur Rahman Shadhin';
  const email = (emailInput && emailInput.value.trim()) ? emailInput.value.trim() : 'student@gmail.com';
  const pass = (passInput && passInput.value.trim()) ? passInput.value.trim() : 'demo1234';

  currentUser = { name, email, pass };
  try {
    localStorage.setItem('insight_student_lead', JSON.stringify(currentUser));
  } catch (e) {}

  if (typeof registerActiveDeviceSession === 'function') {
    registerActiveDeviceSession(currentUser);
  }

  updateWatermarkEmail(currentUser.email);

  // Update Nav Login Button with Student's Name
  const navLoginBtn = document.getElementById('nav-login');
  if (navLoginBtn) {
    navLoginBtn.innerHTML = '👤 ' + name.split(' ')[0];
    navLoginBtn.title = email;
  }
  const mNavLogin = document.getElementById('m-nav-login');
  if (mNavLogin) {
    mNavLogin.innerHTML = '👤 ' + name.split(' ')[0];
  }

  closeLoginModal();
  showSecurityToast('স্বাগতম ' + name + '! আপনি সফলভাবে সাইন-ইন করেছেন।');

  // Execute pending action if any
  if (pendingAction) {
    const action = pendingAction;
    pendingAction = null;
    if (action.type === 'youtube' && action.url) {
      window.open(action.url, '_blank');
    } else if (action.type === 'video') {
      window.open('https://youtu.be/' + action.videoId, '_blank');
    } else if (action.type === 'course') {
      if (action.targetUrl) {
        if (action.targetUrl.startsWith('tel:')) {
          window.location.href = action.targetUrl;
        } else {
          window.open(action.targetUrl, '_blank');
        }
      } else {
        navigateTo('courses');
      }
    }
  }
}

async function handleGoogleLogin() {
  if (fbAuth && typeof firebase !== 'undefined' && firebase.auth.GoogleAuthProvider) {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const result = await fbAuth.signInWithPopup(provider);
      const user = result.user;
      completeStudentAuthentication({
        uid: user.uid,
        name: user.displayName || 'Google Student',
        email: user.email,
        phone: user.phoneNumber || '',
        photoURL: user.photoURL || '',
        authProvider: 'google'
      });
      return;
    } catch (err) {
      console.warn('Firebase Google Auth error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        showSecurityToast('Google সাইন-ইন উইন্ডো বন্ধ করা হয়েছে।');
        return;
      }
    }
  }
  // Demo Google login fallback
  const name = 'Md. Sakibur Rahman Shadhin';
  const email = 'student@gmail.com';
  completeStudentAuthentication({ uid: 'google_demo_' + Date.now(), name, email, authProvider: 'google_demo' });
  try {
    localStorage.setItem('insight_student_lead', JSON.stringify(currentUser));
  } catch (e) {}

  if (typeof registerActiveDeviceSession === 'function') {
    registerActiveDeviceSession(currentUser);
  }

  updateWatermarkEmail(currentUser.email);

  const navLoginBtn = document.getElementById('nav-login');
  if (navLoginBtn) {
    navLoginBtn.innerHTML = '👤 ' + name.split(' ')[0];
    navLoginBtn.title = email;
  }
  const mNavLogin = document.getElementById('m-nav-login');
  if (mNavLogin) {
    mNavLogin.innerHTML = '👤 ' + name.split(' ')[0];
  }

  closeLoginModal();
  showSecurityToast('Google অ্যাকাউন্টের মাধ্যমে সফলভাবে সাইন-ইন সম্পন্ন হয়েছে!');

  if (pendingAction) {
    const action = pendingAction;
    pendingAction = null;
    if (action.type === 'youtube' && action.url) {
      window.open(action.url, '_blank');
    } else if (action.type === 'video') {
      window.open('https://youtu.be/' + action.videoId, '_blank');
    } else if (action.type === 'course') {
      if (action.targetUrl) {
        if (action.targetUrl.startsWith('tel:')) {
          window.location.href = action.targetUrl;
        } else {
          window.open(action.targetUrl, '_blank');
        }
      } else {
        navigateTo('courses');
      }
    }
  }
}

function openAboutModal() {
  const modal = document.getElementById('aboutModal');
  const box = document.getElementById('aboutModalBox');
  modal.classList.remove('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-95');
  box.classList.add('scale-100');
}


function openPolicyModal(tabName) {
  const modal = document.getElementById('policyModal');
  const box = document.getElementById('policyModalBox');
  if (!modal || !box) return;

  selectPolicyTab(tabName || 'privacy');

  modal.classList.remove('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-95');
  box.classList.add('scale-100');
}

function closePolicyModal() {
  const modal = document.getElementById('policyModal');
  const box = document.getElementById('policyModalBox');
  if (modal && box) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    box.classList.remove('scale-100');
    box.classList.add('scale-95');
  }
}

function selectPolicyTab(tabName) {
  const tabs = {
    privacy: { btn: document.getElementById('tabBtnPrivacy'), sec: document.getElementById('policySecPrivacy') },
    terms: { btn: document.getElementById('tabBtnTerms'), sec: document.getElementById('policySecTerms') },
    refund: { btn: document.getElementById('tabBtnRefund'), sec: document.getElementById('policySecRefund') }
  };

  Object.keys(tabs).forEach(function(k) {
    if (tabs[k].btn) tabs[k].btn.className = 'policy-tab-btn px-3.5 py-1.5 rounded-xl font-bold text-xs transition cursor-pointer bg-slate-100 text-slate-600 hover:bg-slate-200';
    if (tabs[k].sec) tabs[k].sec.classList.add('hidden');
  });

  if (tabs[tabName]) {
    if (tabs[tabName].btn) tabs[tabName].btn.className = 'policy-tab-btn px-3.5 py-1.5 rounded-xl font-black text-xs transition cursor-pointer bg-blue-600 text-white shadow-xs';
    if (tabs[tabName].sec) tabs[tabName].sec.classList.remove('hidden');
  }
}

function closeAboutModal() {
  const modal = document.getElementById('aboutModal');
  const box = document.getElementById('aboutModalBox');
  modal.classList.add('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-100');
  box.classList.add('scale-95');
}

function openDemoVideo(title) {
  // Demo placeholder: easily customized by user with YouTube / Drive links
  console.log('Selected Free Course Demo:', title);
}

function openLoginModal() {
  navigateTo('login');
  switchAuthMode('login');
}

let currentAuthMode = 'register';

function switchAuthMode(mode) {
  currentAuthMode = mode;
  const overlay = document.getElementById('dAuthSlidingOverlay');
  const wb = document.getElementById('dOverlayWelcomeBack');
  const hw = document.getElementById('dOverlayHelloWelcome');
  const regForm = document.getElementById('dAuthRegForm');
  const loginForm = document.getElementById('dAuthLoginForm');
  const mobReg = document.getElementById('mAuthCardRegister');
  const mobLogin = document.getElementById('mAuthCardLogin');

  if (mode === 'login') {
    // Desktop: Slide blue overlay to the LEFT with smooth arc
    if (overlay) {
      overlay.style.left = '0%';
      overlay.style.borderTopLeftRadius = '0px';
      overlay.style.borderBottomLeftRadius = '0px';
      overlay.style.borderTopRightRadius = '140px';
      overlay.style.borderBottomRightRadius = '140px';
    }
    // Cross-fade overlay contents
    if (wb) {
      wb.classList.remove('opacity-100');
      wb.classList.add('opacity-0');
      setTimeout(() => { wb.classList.add('hidden'); }, 200);
    }
    if (hw) {
      setTimeout(() => {
        hw.classList.remove('hidden');
        setTimeout(() => { hw.classList.remove('opacity-0'); hw.classList.add('opacity-100'); }, 50);
      }, 200);
    }
    // Hide left registration form, reveal right login form
    if (regForm) {
      regForm.classList.remove('opacity-100', 'pointer-events-auto');
      regForm.classList.add('opacity-0', 'pointer-events-none');
    }
    if (loginForm) {
      setTimeout(() => {
        loginForm.classList.remove('opacity-0', 'pointer-events-none');
        loginForm.classList.add('opacity-100', 'pointer-events-auto');
      }, 200);
    }
    // Mobile toggle
    if (mobReg) mobReg.classList.add('hidden');
    if (mobLogin) mobLogin.classList.remove('hidden');
  } else {
    // Desktop: Slide blue overlay to the RIGHT with smooth arc
    if (overlay) {
      overlay.style.left = '50%';
      overlay.style.borderTopRightRadius = '0px';
      overlay.style.borderBottomRightRadius = '0px';
      overlay.style.borderTopLeftRadius = '140px';
      overlay.style.borderBottomLeftRadius = '140px';
    }
    // Cross-fade overlay contents
    if (hw) {
      hw.classList.remove('opacity-100');
      hw.classList.add('opacity-0');
      setTimeout(() => { hw.classList.add('hidden'); }, 200);
    }
    if (wb) {
      setTimeout(() => {
        wb.classList.remove('hidden');
        setTimeout(() => { wb.classList.remove('opacity-0'); wb.classList.add('opacity-100'); }, 50);
      }, 200);
    }
    // Hide right login form, reveal left registration form
    if (loginForm) {
      loginForm.classList.remove('opacity-100', 'pointer-events-auto');
      loginForm.classList.add('opacity-0', 'pointer-events-none');
    }
    if (regForm) {
      setTimeout(() => {
        regForm.classList.remove('opacity-0', 'pointer-events-none');
        regForm.classList.add('opacity-100', 'pointer-events-auto');
      }, 200);
    }
    // Mobile toggle
    if (mobLogin) mobLogin.classList.add('hidden');
    if (mobReg) mobReg.classList.remove('hidden');
  }
}

function switchAuthTab(tab) {
  switchAuthMode(tab);
}

function togglePasswordVisibility(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (!input) return;

  if (input.type === 'password') {
    input.type = 'text';
    if (icon) {
      icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"/>';
    }
  } else {
    input.type = 'password';
    if (icon) {
      icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>';
    }
  }
}

function executePostLoginAction() {
  if (pendingPostLoginAction) {
    const act = pendingPostLoginAction;
    pendingPostLoginAction = null;
    setTimeout(() => {
      if (act.type === 'free_class') {
        navigateTo('home');
        setTimeout(() => {
          playClassVideo(act.videoId, act.title);
        }, 300);
      } else if (act.type === 'enroll_course') {
        if (act.courseType === 'ssc_math') {
          openOnlineSSCMathCourse();
        } else if (act.courseType === 'ssc_english') {
          openOnlineSSCEnglishCourse();
        } else {
          openOnlineEICourse();
        }
        setTimeout(() => {
          openOnlineStudentInfoModal(act.courseType);
        }, 350);
      } else if (act.type === 'offline_enroll') {
        navigateTo('home');
        setTimeout(() => {
          openOfflineEnrollModal(act.classId);
        }, 300);
      } else if (act.type === 'math_video') {
        openOnlineSSCMathCourse();
        setTimeout(() => {
          openSSCMathVideoWatchModal(act.videoId);
        }, 300);
      } else if (act.type === 'english_video') {
        openOnlineSSCEnglishCourse();
        setTimeout(() => {
          openSSCEnglishVideoWatchModal(act.videoId);
        }, 300);
      } else if (act.type === 'ei_video') {
        openOnlineEICourse();
        setTimeout(() => {
          openEIVideoWatchModal(act.videoId);
        }, 300);
      } else if (act.type === 'classroom') {
        startClassroomPortal(act.videoId, act.title);
      } else {
        navigateTo('courses');
      }
    }, 900);
  } else {
    setTimeout(() => {
      navigateTo('courses');
    }, 1100);
  }
}

// Cryptographic SHA-256 Digest Helper for Protected Admin Access
const _IA_SEC_NS = 'IA#2026!auth@vault_v9';
const _IA_ADM_E = 'b56990ea7420563664d9340be73b43adfa5c24f8c9acb81e1b831949f52c263e';
const _IA_ADM_P = '48b8defd01a6c978aa3f1f7b958ed339094c480b847880efe530fbf19f88038e';

function _iaSha256(str) {
  const ascii = unescape(encodeURIComponent(String(str || '')));
  function rightRotate(value, amount) { return (value >>> amount) | (value << (32 - amount)); }
  const mathPow = Math.pow, maxWord = mathPow(2, 32), lenProp = 'length';
  let i, j, result = '';
  const words = [], bitLen = ascii[lenProp] * 8;
  let hash = _iaSha256.h = _iaSha256.h || [], k = _iaSha256.k = _iaSha256.k || [], primeCounter = k[lenProp];
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  let msg = ascii + '\x80';
  while (msg[lenProp] % 64 - 56) msg += '\x00';
  for (i = 0; i < msg[lenProp]; i++) {
    j = msg.charCodeAt(i);
    words[i >> 2] |= j << ((3 - i) % 4) * 8;
  }
  words[words[lenProp]] = ((bitLen / maxWord) | 0);
  words[words[lenProp]] = bitLen;
  for (j = 0; j < words[lenProp];) {
    const w = words.slice(j, j += 16), oldHash = hash;
    hash = hash.slice(0, 8);
    for (i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }
    for (i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  for (i = 0; i < 8; i++) {
    for (j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? 0 : '') + b.toString(16);
    }
  }
  return result;
}

function isAuthorizedAdminUser(user) {
  if (!user || !user.email || !user.adminSig) return false;
  const em = String(user.email).trim().toLowerCase();
  return _iaSha256(_IA_SEC_NS + ':id:' + em) === _IA_ADM_E &&
         user.adminSig === _iaSha256(_IA_SEC_NS + ':session:' + em + ':' + _IA_ADM_P);
}

function updateAdminFooterVisibility() {
  const wrapper = document.getElementById('footer-admin-wrapper');
  if (!wrapper) return;
  if (isAuthorizedAdminUser(currentUser)) {
    wrapper.classList.remove('hidden');
    wrapper.classList.add('inline-flex');
  } else {
    wrapper.classList.add('hidden');
    wrapper.classList.remove('inline-flex');
  }
}

// Uses global currentUser state
function handleAuthSubmit(mode) {
  if (mode === 'login') {
    const isDesktop = window.innerWidth >= 768;
    const loginInput = ((isDesktop
      ? (document.getElementById('authLoginUsername')?.value || document.getElementById('mAuthLoginUsername')?.value)
      : (document.getElementById('mAuthLoginUsername')?.value || document.getElementById('authLoginUsername')?.value)) || '').trim();
    const password = (isDesktop
      ? (document.getElementById('authLoginPassword')?.value || document.getElementById('mAuthLoginPassword')?.value)
      : (document.getElementById('mAuthLoginPassword')?.value || document.getElementById('authLoginPassword')?.value)) || '';

    if (!loginInput) {
      showToast('অনুগ্রহ করে মোবাইল নম্বর, ইমেইল বা আপনার নাম লিখুন', 'warning');
      return;
    }

    const normalizedLogin = loginInput.toLowerCase();
    const isAdminId = _iaSha256(_IA_SEC_NS + ':id:' + normalizedLogin) === _IA_ADM_E;
    const isAdminPw = _iaSha256(_IA_SEC_NS + ':pw:' + password) === _IA_ADM_P;

    if (isAdminId && !isAdminPw) {
      showToast('❌ পাসওয়ার্ড সঠিক নয়! অনুগ্রহ করে সঠিক পাসওয়ার্ড দিন।', 'error');
      return;
    }

    if (isAdminId && isAdminPw) {
      currentUser = {
        name: 'Admin',
        phone: '01748470620',
        email: normalizedLogin,
        role: 'অ্যাডমিন',
        adminSig: _iaSha256(_IA_SEC_NS + ':session:' + normalizedLogin + ':' + _IA_ADM_P)
      };
      try { localStorage.setItem('insight_student_lead', JSON.stringify(currentUser)); } catch (e) {}
      if (typeof registerActiveDeviceSession === 'function') registerActiveDeviceSession(currentUser);
      if (typeof updateWatermarkEmail === 'function') updateWatermarkEmail(currentUser.email);
      showToast('স্বাগতম! অ্যাডমিন অ্যাক্সেস সক্রিয় হয়েছে 🔐');
      updateNavUser(currentUser);
      updateAdminFooterVisibility();
      if (pendingPostLoginAction) {
        executePostLoginAction();
      } else {
        navigateTo('home');
      }
      return;
    }

    let displayName = '';
    let userEmail = '';
    let userPhone = '';

    let regUsers = [];
    try { regUsers = JSON.parse(localStorage.getItem('ia_registered_students') || '[]'); } catch (e) { regUsers = []; }
    const matchedUser = regUsers.find(u => 
      (u.email && u.email.toLowerCase() === loginInput.toLowerCase()) ||
      (u.name && u.name.toLowerCase() === loginInput.toLowerCase()) ||
      (u.phone && u.phone === loginInput)
    );

    if (matchedUser) {
      displayName = matchedUser.name;
      userEmail = matchedUser.email;
      userPhone = matchedUser.phone || '01748470620';
    } else {
      if (loginInput.includes('@')) {
        userEmail = loginInput;
        const rawPrefix = loginInput.split('@')[0].replace(/[._-]/g, ' ');
        displayName = rawPrefix.replace(/w/g, l => l.toUpperCase());
      } else if (/^[0-9+]+$/.test(loginInput)) {
        userPhone = loginInput;
        userEmail = loginInput.replace(/[^0-9]/g, '') + '@insight.edu';
        try {
          const saved = JSON.parse(localStorage.getItem('insight_student_lead') || '{}');
          if (saved.phone === loginInput && saved.name && !saved.name.includes('রাকিব হাসান')) {
            displayName = saved.name;
          }
        } catch (e) {}
        if (!displayName) {
          displayName = 'শিক্ষার্থী (' + loginInput.slice(-4) + ')';
        }
      } else {
        displayName = loginInput;
        userEmail = loginInput.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() + '@insight.edu';
      }
    }

    currentUser = {
      name: displayName,
      phone: userPhone || '01748470620',
      email: userEmail || 'student@insight.edu',
      role: 'স্টুডেন্ট'
    };
    try { localStorage.setItem('insight_student_lead', JSON.stringify(currentUser)); } catch (e) {}
    if (typeof registerActiveDeviceSession === 'function') registerActiveDeviceSession(currentUser);
    if (typeof updateWatermarkEmail === 'function') updateWatermarkEmail(currentUser.email);
    showToast('স্বাগতম, ' + displayName + '! আপনার লগইন সফল হয়েছে 🎉');
    updateNavUser(currentUser);
    executePostLoginAction();
  } else {
    const username = (document.getElementById('authRegUsername')?.value || document.getElementById('mAuthRegUsername')?.value || '').trim();
    const email = (document.getElementById('authRegEmail')?.value || document.getElementById('mAuthRegEmail')?.value || '').trim();
    const password = document.getElementById('authRegPassword')?.value || document.getElementById('mAuthRegPassword')?.value || '';

    if (!username) {
      showToast('অনুগ্রহ করে আপনার পুরো নাম লিখুন', 'warning');
      return;
    }

    const displayName = username;
    const userEmail = email || (username.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() + '@insight.edu');
    if (_iaSha256(_IA_SEC_NS + ':id:' + userEmail.trim().toLowerCase()) === _IA_ADM_E) {
      showToast('এই ইমেইলটি সংরক্ষিত! অনুগ্রহ করে আপনার নিজের ইমেইল দিয়ে রেজিস্ট্রেশন করুন।', 'warning');
      return;
    }
    currentUser = {
      name: displayName,
      email: userEmail,
      phone: '',
      role: 'স্টুডেন্ট'
    };
    try {
      localStorage.setItem('insight_student_lead', JSON.stringify(currentUser));
      // Clear any stale demo orders from browser so fresh student starts completely clean!
      ['ssc_math', 'ssc_english', 'ei'].forEach(c => {
        localStorage.removeItem('insight_order_' + c);
        localStorage.removeItem('insight_enrolled_' + c);
      });
      let regUsers = [];
      try { regUsers = JSON.parse(localStorage.getItem('ia_registered_students') || '[]'); } catch (e) { regUsers = []; }
      const existingIdx = regUsers.findIndex(u => (u.email && u.email.toLowerCase() === userEmail.toLowerCase()) || (u.name && u.name.toLowerCase() === displayName.toLowerCase()));
      if (existingIdx >= 0) {
        regUsers[existingIdx] = { name: displayName, email: userEmail, password: password };
      } else {
        regUsers.push({ name: displayName, email: userEmail, password: password });
      }
      localStorage.setItem('ia_registered_students', JSON.stringify(regUsers));
    } catch (e) {}

    // Fresh registration: do NOT run stale post-login actions!
    pendingPostLoginAction = null;

    if (typeof registerActiveDeviceSession === 'function') registerActiveDeviceSession(currentUser);
    if (typeof updateWatermarkEmail === 'function') updateWatermarkEmail(currentUser.email);
    showToast('অভিনন্দন ' + displayName + '! আপনার অ্যাকাউন্ট তৈরি সফল হয়েছে 🎉');
    updateNavUser(currentUser);
    setTimeout(() => {
      navigateTo('home');
    }, 900);
  }
}

function quickDemoLogin() {
  const userInput = document.getElementById('authLoginUsername') || document.getElementById('mAuthLoginUsername');
  const passInput = document.getElementById('authLoginPassword') || document.getElementById('mAuthLoginPassword');
  if (userInput) userInput.value = 'ডেমো শিক্ষার্থী';
  if (passInput) passInput.value = '123456';
  handleAuthSubmit('login');
}

function handleSocialAuth(provider) {
  if (provider === 'google') {
    handleGoogleLogin();
    return;
  }
  if (provider === 'google_old') {
    currentUser = {
      name: 'Google Student',
      email: 'student.google@gmail.com',
      phone: '01748470620',
      role: 'স্টুডেন্ট'
    };
    try { localStorage.setItem('insight_student_lead', JSON.stringify(currentUser)); } catch (e) {}
    if (typeof registerActiveDeviceSession === 'function') registerActiveDeviceSession(currentUser);
    if (typeof updateWatermarkEmail === 'function') updateWatermarkEmail(currentUser.email);
    showToast('Google দিয়ে সফলভাবে অথেনটিকেশন সম্পন্ন হয়েছে 🎉');
    updateNavUser(currentUser);
    executePostLoginAction();
  } else if (provider === 'facebook') {
    currentUser = {
      name: 'Facebook Student',
      email: 'student.fb@gmail.com',
      phone: '01748470620',
      role: 'স্টুডেন্ট'
    };
    try { localStorage.setItem('insight_student_lead', JSON.stringify(currentUser)); } catch (e) {}
    if (typeof registerActiveDeviceSession === 'function') registerActiveDeviceSession(currentUser);
    if (typeof updateWatermarkEmail === 'function') updateWatermarkEmail(currentUser.email);
    showToast('Facebook দিয়ে সফলভাবে অথেনটিকেশন সম্পন্ন হয়েছে 🎉');
    updateNavUser(currentUser);
    executePostLoginAction();
  }
}

function handleForgotPassword() {
  const msg = 'আসসালামু আলাইকুম, আমি Insight Academia-এর অ্যাকাউন্টের পাসওয়ার্ড রিসেট করতে সহায়তা চাই।';
  window.open('https://wa.me/8801748470620?text=' + encodeURIComponent(msg), '_blank');
}

function updateNavUser(user) {
  const slot = document.getElementById('nav-auth-slot');
  const mSlot = document.getElementById('m-nav-auth-slot');

  if (user) {
    if (slot) {
      slot.innerHTML = '<div id="nav-user-badge" class="bg-blue-50 border border-blue-200/90 text-blue-900 text-xs sm:text-sm font-black px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl flex items-center gap-2 shadow-2xs select-none">' +
        '<div class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">👤</div>' +
        '<span class="max-w-[120px] sm:max-w-[160px] truncate" title="' + user.name + '">' + user.name + '</span>' +
        '</div>' +
        '<button type="button" onclick="logoutUser()" id="nav-logout-btn" class="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs sm:text-sm font-extrabold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer group" title="লগআউট">' +
        '<svg class="w-4 h-4 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' +
        '<polyline points="16 17 21 12 16 7"/>' +
        '<line x1="21" y1="12" x2="9" y2="12"/>' +
        '</svg>' +
        '<span>লগআউট</span>' +
        '</button>';
    }
    if (mSlot) {
      mSlot.innerHTML = '<div class="flex items-center gap-1.5">' +
        '<span class="text-xs font-bold text-blue-900 bg-blue-50 border border-blue-200 px-2 py-1 rounded-xl truncate max-w-[85px]">👤 ' + (user.name ? user.name.split(' ')[0] : 'স্টুডেন্ট') + '</span>' +
        '<button type="button" onclick="logoutUser()" class="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-2 py-1 rounded-xl shadow-xs flex items-center gap-1">' +
        '<span>লগআউট</span>' +
        '</button>' +
        '</div>';
    }
  }
  updateAdminFooterVisibility();
}

function handleNavLoginClick() {
  pendingPostLoginAction = null;
  navigateTo('login');
  switchAuthMode('login');
}

function logoutUser() {
  pendingPostLoginAction = null;
  if (currentUser) {
    try {
      const raw = localStorage.getItem('ia_active_device_session');
      if (raw) {
        const active = JSON.parse(raw);
        if (active && active.deviceId === myDeviceId) {
          localStorage.removeItem('ia_active_device_session');
        }
      }
    } catch (e) {}
  }
  currentUser = null;
  try { localStorage.removeItem('insight_student_lead'); } catch (e) {}
  showToast('আপনি সফলভাবে লগআউট হয়েছেন।', 'info');
  const slot = document.getElementById('nav-auth-slot');
  if (slot) {
    slot.innerHTML = '<button onclick="handleNavLoginClick()" id="nav-login" class="bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs sm:text-sm font-extrabold px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center gap-2 cursor-pointer group">' +
      '<svg class="w-4 h-4 text-white shrink-0 group-hover:translate-x-0.5 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>' +
      '<polyline points="10 16 14 12 10 8"/>' +
      '<line x1="14" y1="12" x2="4" y2="12"/>' +
      '</svg>' +
      '<span id="t-loginBtn">লগ ইন</span>' +
      '</button>';
  }
  const mSlot = document.getElementById('m-nav-auth-slot');
  if (mSlot) {
    mSlot.innerHTML = '<button onclick="handleNavLoginClick()" id="m-nav-login" class="m-nav-btn text-blue-600 font-bold px-2.5 py-1.5 rounded-xl flex items-center gap-1 hover:bg-blue-50 transition whitespace-nowrap shrink-0">' +
      '<svg class="w-3.5 h-3.5 text-blue-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/>' +
      '<polyline points="10 16 14 12 10 8"/>' +
      '<line x1="14" y1="12" x2="4" y2="12"/>' +
      '</svg>' +
      '<span>লগ ইন</span>' +
      '</button>';
  }
  updateAdminFooterVisibility();
  navigateTo('home');
}

function showToast(msg, type) {
  let toast = document.getElementById('siteToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'siteToast';
    document.body.appendChild(toast);
  }
  const isGreen = type === 'success' || (msg && (msg.includes('সফল') || msg.includes('স্বাগতম') || msg.includes('অভিনন্দন')));
  
  toast.className = 'fixed top-6 sm:top-8 left-1/2 -translate-x-1/2 z-[9999] ' +
    (isGreen ? 'bg-[#059669] text-white shadow-emerald-700/40 border border-emerald-400/50' : 'bg-slate-900/95 text-white shadow-slate-900/50 border border-white/20') +
    ' text-sm sm:text-base md:text-lg font-black px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl sm:rounded-full shadow-2xl transition-all duration-300 transform flex items-center gap-3 text-center tracking-wide pointer-events-none';
  
  toast.innerHTML = (isGreen ? '<span class="text-xl sm:text-2xl shrink-0">✅</span>' : '<span class="text-lg shrink-0">ℹ️</span>') +
    '<span>' + msg + '</span>';

  toast.style.transform = 'translate(-50%, -20px)';
  toast.style.opacity = '0';
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translate(-50%, 0)';
  });

  if (toast._timer) clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translate(-50%, -20px)';
  }, 4000);
}

function closeLoginModal() {
  const modal = document.getElementById('loginModal');
  const box = document.getElementById('loginModalBox');
  modal.classList.add('opacity-0', 'pointer-events-none');
  box.classList.remove('scale-100');
  box.classList.add('scale-95');
}

// duplicate submit removed


// Auto-Rotating Carousel Slider Logic
let currentAboutSlide = 0;
let aboutSlideTimer = null;

function showAboutSlide(index) {
  const slides = document.querySelectorAll('.about-slide');
  const dots = document.querySelectorAll('.about-dot');
  if (!slides.length) return;

  currentAboutSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, i) => {
    if (i === currentAboutSlide) {
      slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0');
      slide.classList.add('opacity-100', 'z-10');
    } else {
      slide.classList.remove('opacity-100', 'z-10');
      slide.classList.add('opacity-0', 'pointer-events-none', 'z-0');
    }
  });

  dots.forEach((dot, i) => {
    if (i === currentAboutSlide) {
      dot.className = 'about-dot w-6 h-2 rounded-full bg-blue-500 transition-all duration-300 cursor-pointer';
    } else {
      dot.className = 'about-dot w-2 h-2 rounded-full bg-white/40 hover:bg-white/80 transition-all duration-300 cursor-pointer';
    }
  });
}

function nextAboutSlide() {
  showAboutSlide(currentAboutSlide + 1);
}

function prevAboutSlide() {
  showAboutSlide(currentAboutSlide - 1);
}

function setAboutSlide(idx) {
  showAboutSlide(idx);
}

// -------------------------------------------------------------
// EXAM COUNTDOWN TIMERS (SSC-27 & HSC-27)
// -------------------------------------------------------------
function updateExamCountdowns() {
  const now = Date.now();
  const sscDate = new Date('2027-02-15T10:00:00+06:00').getTime();
  const hscDate = new Date('2027-06-15T10:00:00+06:00').getTime();

  // SSC-27 calculation
  const sscDiff = Math.max(0, sscDate - now);
  const sscDays = Math.floor(sscDiff / (1000 * 60 * 60 * 24));
  const sscHours = Math.floor((sscDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const sscMins = Math.floor((sscDiff % (1000 * 60 * 60)) / (1000 * 60));
  const sscSecs = Math.floor((sscDiff % (1000 * 60)) / 1000);

  const elSscDays = document.getElementById('ssc27Days');
  const elSscHours = document.getElementById('ssc27Hours');
  const elSscMins = document.getElementById('ssc27Mins');
  const elSscSecs = document.getElementById('ssc27Secs');

  if (elSscDays) elSscDays.innerText = String(sscDays).padStart(2, '0');
  if (elSscHours) elSscHours.innerText = String(sscHours).padStart(2, '0');
  if (elSscMins) elSscMins.innerText = String(sscMins).padStart(2, '0');
  if (elSscSecs) elSscSecs.innerText = String(sscSecs).padStart(2, '0');

  // HSC-27 calculation
  const hscDiff = Math.max(0, hscDate - now);
  const hscDays = Math.floor(hscDiff / (1000 * 60 * 60 * 24));
  const hscHours = Math.floor((hscDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const hscMins = Math.floor((hscDiff % (1000 * 60 * 60)) / (1000 * 60));
  const hscSecs = Math.floor((hscDiff % (1000 * 60)) / 1000);

  const elHscDays = document.getElementById('hsc27Days');
  const elHscHours = document.getElementById('hsc27Hours');
  const elHscMins = document.getElementById('hsc27Mins');
  const elHscSecs = document.getElementById('hsc27Secs');

  if (elHscDays) elHscDays.innerText = String(hscDays).padStart(2, '0');
  if (elHscHours) elHscHours.innerText = String(hscHours).padStart(2, '0');
  if (elHscMins) elHscMins.innerText = String(hscMins).padStart(2, '0');
  if (elHscSecs) elHscSecs.innerText = String(hscSecs).padStart(2, '0');
}

function startAboutCarousel() {
  if (aboutSlideTimer) clearInterval(aboutSlideTimer);
  aboutSlideTimer = setInterval(() => {
    nextAboutSlide();
  }, 4000);
}

function pauseAboutCarousel() {
  if (aboutSlideTimer) clearInterval(aboutSlideTimer);
}

function resumeAboutCarousel() {
  startAboutCarousel();
}

window.addEventListener('DOMContentLoaded', () => {
  updateExamCountdowns();
  setInterval(updateExamCountdowns, 1000);
  renderChatHistoryList();
  if (currentUser) updateNavUser(currentUser);
  updateAdminFooterVisibility();
  startAboutCarousel();

  // Support clean pathnames (e.g. /courses, /teachers, /ai-studio) as well as legacy hashes (#courses)
  const pathname = window.location.pathname.split('/').filter(Boolean).join('/').toLowerCase();
  const hash = window.location.hash.replace('#', '').toLowerCase();

  if (pathname === 'ai-studio') {
    navigateTo('home');
    if (typeof openChottoBondhuWithDoorAnimation === 'function') {
      setTimeout(openChottoBondhuWithDoorAnimation, 300);
    }
  } else if (pathname === 'offline') {
    navigateTo('classroom');
  } else if (pathname && document.getElementById('page-' + pathname)) {
    navigateTo(pathname);
  } else if (hash && document.getElementById('page-' + hash)) {
    navigateTo(hash);
  } else {
    navigateTo('home');
  }

  const searchParams = new URLSearchParams(window.location.search);
  const adminParam = searchParams.get('admin');
  if (adminParam) {
    setTimeout(() => {
      if (isAuthorizedAdminUser(currentUser) && typeof openAdminPanel === 'function') {
        openAdminPanel();
      } else {
        showToast('🔐 অ্যাডমিন প্যানেলে প্রবেশ করতে নির্ধারিত অ্যাডমিন অ্যাকাউন্ট দিয়ে লগইন করুন।', 'warning');
      }
    }, 150);
  }

  if (searchParams.get('preview_video')) {
    setTimeout(() => {
      const modal = document.getElementById('classVideoModal');
      const box = document.getElementById('classVideoModalBox');
      if (modal && box) {
        modal.classList.remove('opacity-0', 'pointer-events-none');
        box.classList.remove('scale-95');
        box.classList.add('scale-100');
        const el = document.getElementById('watermarkUserEmail');
        if (el) el.innerText = 'raselvai@gmail.com';
        const iframe = document.getElementById('classVideoIframe');
        if (iframe) iframe.src = 'https://www.youtube-nocookie.com/embed/aikyIPqxKFM?autoplay=1&rel=0';
      }
    }, 400);
  }
});

window.addEventListener('popstate', (e) => {
  const pageId = (e.state && e.state.pageId) || window.location.pathname.split('/').filter(Boolean).join('/') || 'home';
  if (document.getElementById('page-' + pageId)) {
    const pages = document.querySelectorAll('.page-section');
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');
  }
});

window.addEventListener('hashchange', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash && document.getElementById('page-' + hash)) {
    navigateTo(hash);
  }
});

