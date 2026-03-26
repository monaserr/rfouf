/**
 * Rfouf — Arabic Online Bookstore
 * Main Application Logic
 * Author: Mohammed (monaserr)
 *
 * Stack: Firebase Auth · Firestore · EmailJS
 * Features: Auth, Book Store, Cart, Checkout, Admin Panel, Client Dashboard
 */

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js";
import {
  getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider,
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  sendPasswordResetEmail, signOut, updateProfile
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import {
  getFirestore, collection, doc, addDoc, setDoc, getDoc, getDocs,
  updateDoc, deleteDoc, query, orderBy, onSnapshot, serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import {
  getStorage, ref as sRef, uploadBytesResumable, getDownloadURL, deleteObject
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

// ── CONFIG ──
const firebaseConfig = {
  apiKey: "AIzaSyBJu3mGV7GDvevXTfKKHS0NzZvy_JDs-bM",
  authDomain: "rfouf-3a313.firebaseapp.com",
  projectId: "rfouf-3a313",
  storageBucket: "rfouf-3a313.firebasestorage.app",
  messagingSenderId: "290785224817",
  appId: "1:290785224817:web:a79f62109986f3a86e13d0",
  measurementId: "G-LJHLCYLJHG"
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);
const stor = getStorage(app);
const gprov = new GoogleAuthProvider();

// ADMIN UID — ثابت في الكود، مش قابل للتغيير
const ADMIN_UID = '0AHOR9WAA7PrlYPrba3inyjqBH92';
const VF_NUM = '01116324950';

// ══════ KASHIER CONFIG ══════
const KASHIER_MERCHANT = 'db6a9da5-c25c-44f8-8520-2b7a46e85b53';
const KASHIER_SECRET   = '7177138e1a74100b4ee32306df5c6d15$a199a3a0a5b356a6127193df6c7c7313c622b28911bddb3b94990cc5262bd72e986e4fb97338f772ebbc4ebca6610cc5';
const KASHIER_MODE     = 'test';

const MD5 = (() => {
  const safe=(n)=>((n&0x7fffffff)+((n>>31)&0x80000000));
  const r=(n,c)=>(n<<c)|(n>>>(32-c));
  const hex=(n)=>{let s='';for(let i=0;i<4;i++)s+=('0'+((n>>>(i*8))&0xff).toString(16)).slice(-2);return s;};
  return (str)=>{
    let msg=[];for(let i=0;i<str.length;i++)msg.push(str.charCodeAt(i));
    msg.push(0x80);while(msg.length%64!==56)msg.push(0);
    const lo=str.length*8,hi=0;
    for(let i=0;i<4;i++)msg.push((lo>>>(i*8))&0xff);
    for(let i=0;i<4;i++)msg.push(0);
    const K=[0xd76aa478,0xe8c7b756,0x242070db,0xc1bdceee,0xf57c0faf,0x4787c62a,0xa8304613,0xfd469501,0x698098d8,0x8b44f7af,0xffff5bb1,0x895cd7be,0x6b901122,0xfd987193,0xa679438e,0x49b40821,0xf61e2562,0xc040b340,0x265e5a51,0xe9b6c7aa,0xd62f105d,0x02441453,0xd8a1e681,0xe7d3fbc8,0x21e1cde6,0xc33707d6,0xf4d50d87,0x455a14ed,0xa9e3e905,0xfcefa3f8,0x676f02d9,0x8d2a4c8a,0xfffa3942,0x8771f681,0x6d9d6122,0xfde5380c,0xa4beea44,0x4bdecfa9,0xf6bb4b60,0xbebfbc70,0x289b7ec6,0xeaa127fa,0xd4ef3085,0x04881d05,0xd9d4d039,0xe6db99e5,0x1fa27cf8,0xc4ac5665,0xf4292244,0x432aff97,0xab9423a7,0xfc93a039,0x655b59c3,0x8f0ccc92,0xffeff47d,0x85845dd1,0x6fa87e4f,0xfe2ce6e0,0xa3014314,0x4e0811a1,0xf7537e82,0xbd3af235,0x2ad7d2bb,0xeb86d391];
    const S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
    let a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
    for(let i=0;i<msg.length;i+=64){
      const M=[];for(let j=0;j<16;j++)M.push(msg[i+j*4]|(msg[i+j*4+1]<<8)|(msg[i+j*4+2]<<16)|(msg[i+j*4+3]<<24));
      let[A,B,C,D]=[a0,b0,c0,d0];
      for(let j=0;j<64;j++){
        let F,g;
        if(j<16){F=(B&C)|(~B&D);g=j;}
        else if(j<32){F=(D&B)|(~D&C);g=(5*j+1)%16;}
        else if(j<48){F=B^C^D;g=(3*j+5)%16;}
        else{F=C^(B|(~D));g=(7*j)%16;}
        const tmp=D;D=C;C=B;
        B=safe(B+r(safe(A+safe(F+safe(K[j]+M[g]))),S[j]));
        A=tmp;
      }
      a0=safe(a0+A);b0=safe(b0+B);c0=safe(c0+C);d0=safe(d0+D);
    }
    return hex(a0)+hex(b0)+hex(c0)+hex(d0);
  };
})();

const kashierPay = (orderId, amount) => {
  const amtStr = parseFloat(amount).toFixed(2);
  const hashStr = KASHIER_MERCHANT + orderId + amtStr + 'EGP' + KASHIER_SECRET;
  const hash = MD5(hashStr);
  const url = `https://checkout.kashier.io/?merchantId=${KASHIER_MERCHANT}&orderId=${encodeURIComponent(orderId)}&amount=${amtStr}&currency=EGP&hash=${hash}&mode=${KASHIER_MODE}&merchantRedirect=${encodeURIComponent(window.location.href)}&allowedMethods=card&display=ar&brandColor=%236b7c3f`;
  const ov = document.createElement('div');
  ov.id = 'kash-ov';
  ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:9999;display:flex;align-items:center;justify-content:center;';
  ov.innerHTML = `<div style="position:relative;width:min(520px,96vw);height:min(680px,92vh);background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.4);">
    <button onclick="document.getElementById('kash-ov').remove()" style="position:absolute;top:10px;left:12px;z-index:10;background:rgba(255,255,255,.9);border:none;font-size:1.3rem;cursor:pointer;border-radius:50%;width:32px;height:32px;line-height:1;">✕</button>
    <iframe src="${url}" style="width:100%;height:100%;border:none;" allow="payment *"></iframe>
  </div>`;
  document.body.appendChild(ov);
  window.addEventListener('message', function kHandler(ev){
    try {
      const d = typeof ev.data === 'string' ? JSON.parse(ev.data) : ev.data;
      if(d && (d.status==='SUCCESS'||d.paymentStatus==='SUCCESS'||d.event==='payment_success')){
        window.removeEventListener('message', kHandler);
        document.getElementById('kash-ov')?.remove();
        window.payMethod = 'بطاقة بنكية';
        window.kashierTxId = d.transactionId || d.orderId || orderId;
        window.checkStep = 3;
        window.renderCheckout();
      }
    } catch(e){}
  });
};


// ── aliases so bare calls inside module work ──
const openMo  = id => document.getElementById(id)?.classList.add('open');
const closeMo = id => document.getElementById(id)?.classList.remove('open');
const toast   = (m,i,d) => window.toast(m,i,d);

// ════════════════════════════════════════
//  STATE
// ════════════════════════════════════════
let books = [];
let orders = [];
let wishlist = [];
let cart = [];
let cartDiscount = 0;

const GOVS = [
  {name:'القاهرة',fee:60},{name:'القليوبية',fee:60},{name:'المنوفية',fee:60},
  {name:'الجيزة',fee:70},{name:'الغربية',fee:70},{name:'الشرقية',fee:70},
  {name:'الإسكندرية',fee:80},{name:'الإسماعيلية',fee:80},{name:'البحيرة',fee:80},
  {name:'الدقهلية',fee:80},{name:'السويس',fee:80},{name:'الفيوم',fee:80},
  {name:'المنيا',fee:80},{name:'بني سويف',fee:80},{name:'بورسعيد',fee:80},
  {name:'دمياط',fee:80},{name:'كفر الشيخ',fee:80},
  {name:'شمال سينا',fee:100},{name:'جنوب سينا',fee:105},{name:'مطروح',fee:105},
  {name:'أسيوط',fee:110},{name:'البحر الأحمر',fee:110},{name:'سوهاج',fee:110},{name:'قنا',fee:110},
  {name:'الأقصر',fee:120},{name:'أسوان',fee:120},{name:'الوادي الجديد',fee:120}
];
let currentUser = null;
let isAdmin = false;
let authMode = 'login';
let authRole = 'c';
let editingBookId = null;
window.checkStep = 1;
window.payMethod = 'vf';
window.deliveryInfo = {name:'',phone:'',gov:'',addr:''};
let nextOrderNum = 1000;
let selectedImgFile = null;
let selectedImgUrl = null;
let booksUnsub = null;
let ordersUnsub = null;

// ════════════════════════════════════════
//  THEME
// ════════════════════════════════════════
let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme();
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => { dark = e.matches; applyTheme(); });
window.toggleTheme = () => { dark = !dark; applyTheme(); };
function applyTheme() {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  document.getElementById('theme-btn').textContent = dark ? '☀️' : '🌙';
}

// ════════════════════════════════════════
//  AUTH STATE
// ════════════════════════════════════════
onAuthStateChanged(auth, async user => {
  if (user) {
    currentUser = user;
    isAdmin = user.uid === ADMIN_UID;
    await ensureUserDoc(user);
    updateNavUser();
    if(!booksUnsub) subscribeBooks();
    if (isAdmin) { subscribeOrders(); loadShippingSettings(); }
  } else {
    currentUser = null; isAdmin = false;
    updateNavUser();
    if(!booksUnsub) subscribeBooks(); // guests can browse
    if (ordersUnsub) { ordersUnsub(); ordersUnsub = null; }
  }
});

async function ensureUserDoc(user) {
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      name: user.displayName || user.email.split('@')[0],
      email: user.email,
      photoURL: user.photoURL || '',
      phone: '',
      address: '',
      createdAt: serverTimestamp(),
      role: user.uid === ADMIN_UID ? 'admin' : 'customer'
    });
  }
}

function toggleMobNav() {
  const drawer = document.getElementById('mob-drawer');
  if (!drawer) return;
  drawer.classList.toggle('open');
}
function closeMobNav() {
  const drawer = document.getElementById('mob-drawer');
  if (!drawer) return;
  drawer.classList.remove('open');
}

function updateNavUser() {
  const wrap = document.getElementById('nav-user');
  document.getElementById('nl-dashboard').style.display = (!currentUser || isAdmin) ? 'none' : '';
  document.getElementById('nl-admin').style.display = isAdmin ? '' : 'none';
  // Mobile drawer items
  const mobDash = document.getElementById('mob-nl-dashboard');
  const mobWish = document.getElementById('mob-nl-wish');
  const mobProf = document.getElementById('mob-nl-prof');
  const mobAdmin = document.getElementById('mob-nl-admin');
  const mobLogout = document.getElementById('mob-nl-logout');
  if(mobDash) mobDash.style.display = (currentUser && !isAdmin) ? '' : 'none';
  if(mobWish) mobWish.style.display = (currentUser && !isAdmin) ? '' : 'none';
  if(mobProf) mobProf.style.display = (currentUser && !isAdmin) ? '' : 'none';
  if(mobAdmin) mobAdmin.style.display = isAdmin ? '' : 'none';
  if(mobLogout) mobLogout.style.display = currentUser ? '' : 'none';
  if (!currentUser) {
    wrap.innerHTML = `<button class="btn-g" style="font-size:.8rem;" data-action="goPg" data-arg="auth">تسجيل الدخول</button>`;
    return;
  }
  const photo = currentUser.photoURL;
  const initials = (currentUser.displayName || currentUser.email)[0].toUpperCase();
  const dest = isAdmin ? 'admin' : 'dashboard';
  wrap.innerHTML = `
    <div class="user-chip" data-action="goPg" data-arg="${dest}">
      <div class="u-av">${photo ? `<img src="${photo}" alt="">` : initials}</div>
      <div class="u-name">${(currentUser.displayName||currentUser.email).split(' ')[0].substring(0,12)}</div>
    </div>`;
}

// ════════════════════════════════════════
//  AUTH ACTIONS
// ════════════════════════════════════════
window.signInGoogle = async () => {
  if (authRole === 'a') { showErr('auth-err','Google غير مدعوم لحساب الأدمن'); return; }
  try {
    await signInWithPopup(auth, gprov);
    toast('تم تسجيل الدخول بنجاح 👋','✅');
    goPg('dashboard');
  } catch(e) {
    showErr('auth-err', googleErrMsg(e.code));
  }
};

window.doAuth = async () => {
  const email = document.getElementById('auth-email').value.trim();
  const pass  = document.getElementById('auth-pass').value;
  const name  = document.getElementById('auth-name').value.trim();
  const errEl = document.getElementById('auth-err');
  hideErr('auth-err');

  if (!email || !pass) { showErr('auth-err','يرجى ملء جميع الحقول'); return; }
  if (authMode === 'signup' && !name) { showErr('auth-err','أدخل اسمك الكامل'); return; }
  // admin check happens after login via UID

  setBtnLoading(true);
  try {
    if (authMode === 'signup') {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      await updateProfile(cred.user, { displayName: name });
      toast(`أهلاً ${name}! 🌿`,'✅');
      goPg('dashboard');
    } else {
      await signInWithEmailAndPassword(auth, email, pass);
      const loggedUid = auth.currentUser?.uid;
      if (authRole === 'a' && loggedUid !== ADMIN_UID) {
        await signOut(auth);
        showErr('auth-err','هذا الحساب ليس مدير');
        setBtnLoading(false);
        return;
      }
      toast(`أهلاً بعودتك! 👋`,'✅');
      goPg(loggedUid === ADMIN_UID ? 'admin' : 'dashboard');
    }
  } catch(e) {
    showErr('auth-err', authErrMsg(e.code));
  } finally { setBtnLoading(false); }
};

window.sendReset = async () => {
  const email = document.getElementById('auth-email').value.trim();
  if (!email) { showErr('auth-err','أدخل بريدك أولاً ثم اضغط نسيت كلمة المرور'); return; }
  try {
    await sendPasswordResetEmail(auth, email);
    toast('تم إرسال رابط إعادة التعيين على بريدك 📧','📧');
  } catch(e) { showErr('auth-err', authErrMsg(e.code)); }
};

window.doLogout = async () => {
  await signOut(auth);
  cart = []; wishlist = []; cartDiscount = 0;
  updateCartNav();
  toast('تم تسجيل الخروج','👋');
  goPg('store');
};
window.cancelOrder = async (orderId) => {
  if (!currentUser) return;
  if (!confirm('هل تريد إلغاء هذا الطلب؟')) return;
  try {
    const ref = doc(db, 'orders', orderId);
    const snap = await getDoc(ref);
    if (!snap.exists()) return;
    const o = snap.data();
    // Restore stock
    for (const item of (o.items || [])) {
      const bRef = doc(db, 'books', item.id);
      await updateDoc(bRef, { stock: increment(item.qty) });
    }
    await updateDoc(ref, { status: 'cancelled' });
    toast('تم إلغاء الطلب', '✅');
  } catch(e) {
    toast('حدث خطأ: ' + e.message, '❌');
  }
};


window.setRole = (r, btn) => {
  authRole = r;
  hideErr('auth-err');
  document.querySelectorAll('.rt').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const isA = r === 'a';
  document.getElementById('google-btn-wrap').style.display = isA ? 'none' : '';
  document.getElementById('or-div').style.display = isA ? 'none' : '';
  document.getElementById('forgot-wrap').style.display = isA ? 'none' : '';
};

window.toggleAuthMode = () => {
  authMode = authMode === 'login' ? 'signup' : 'login';
  const s = authMode === 'signup';
  document.getElementById('auth-t').textContent = s ? 'إنشاء حساب جديد' : 'مرحباً بعودتك';
  document.getElementById('auth-s').textContent = s ? 'انضم إلى رفوف اليوم' : 'سجّل دخولك للوصول لحسابك';
  document.getElementById('auth-btn-txt').textContent = s ? 'إنشاء الحساب' : 'تسجيل الدخول';
  document.getElementById('af-txt').textContent = s ? 'عندك حساب؟' : 'مش عندك حساب؟';
  document.getElementById('af-btn').textContent = s ? 'تسجيل الدخول' : 'إنشاء حساب';
  document.getElementById('auth-name-row').style.display = s ? 'block' : 'none';
  document.getElementById('forgot-wrap').style.display = s ? 'none' : '';
  hideErr('auth-err');
};

function setBtnLoading(on) {
  document.getElementById('auth-submit').disabled = on;
  document.getElementById('auth-btn-txt').style.display = on ? 'none' : '';
  document.getElementById('auth-spin').style.display = on ? 'block' : 'none';
}

// ════════════════════════════════════════
//  FIRESTORE — BOOKS
// ════════════════════════════════════════
function subscribeBooks() {
  const q = query(collection(db, 'books'), orderBy('createdAt', 'desc'));
  booksUnsub = onSnapshot(q, snap => {
    books = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    // Build genres dynamically from books
    const genreSet = new Set(books.map(b => b.genre?.trim()).filter(Boolean));
    GENRES = ['الكل', ...Array.from(genreSet)];
    renderGenreChips();
    filterBks();
    // Update datalist for book form
    const dl = document.getElementById('genres-list');
    if(dl) dl.innerHTML = Array.from(genreSet).map(g=>`<option value="${g}">`).join('');
    if (isAdmin) { renderAdminBooksTable(); updateAdminStats(); }
    nextOrderNum = 1000 + snap.size;
  });
}

function subscribeOrders() {
  const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
  ordersUnsub = onSnapshot(q, snap => {
    orders = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    updateAdminStats();
    renderAdminOrdersTable();
    renderAdminRecentOrders();
  });
}

// ════════════════════════════════════════
//  STORE
// ════════════════════════════════════════
let GENRES = ['الكل']; // dynamic — built from books
let activeGenre = 'الكل';

function renderGenreChips() {
  document.getElementById('gchips').innerHTML = GENRES.map(g =>
    `<button class="gchip${g===activeGenre?' on':''}" onclick="setGenre('${g}')">${g}</button>`
  ).join('');
}

window.setGenre = g => { activeGenre = g; renderGenreChips(); filterBks(); };

document.addEventListener('DOMContentLoaded', () => {
  const srch = document.getElementById('srch');
  if(srch) srch.addEventListener('input', filterBks);
});

window.filterBks = () => {
  const q = (document.getElementById('srch')?.value||'').toLowerCase();
  const s = document.getElementById('sort-s')?.value||'def';
  let list = books.filter(b => {
    const gOk = activeGenre==='الكل' || b.genre===activeGenre;
    const qOk = !q || b.title?.includes(q) || b.author?.toLowerCase().includes(q);
    return gOk && qOk;
  });
  if(s==='pa') list.sort((a,b)=>a.price-b.price);
  if(s==='pd') list.sort((a,b)=>b.price-a.price);
  if(s==='nm') list.sort((a,b)=>a.title?.localeCompare(b.title,'ar'));
  renderGrid(list);
};

function renderGrid(list) {
  const g = document.getElementById('bgrid');
  if (!list.length) {
    g.innerHTML = `<div class="empty-store"><div class="ei">📚</div>
      <h3>${books.length===0?'المتجر فارغ حالياً':'لا توجد نتائج'}</h3>
      <p>${books.length===0?'سيقوم الأدمن بإضافة الكتب قريباً!':'جرب بحثاً مختلفاً'}</p></div>`;
    return;
  }
  g.innerHTML = list.map(b => {
    const img = b.imageUrl
      ? `<img src="${b.imageUrl}" alt="${b.title}" loading="lazy" style="width:100%;height:100%;object-fit:cover;">`
      : `<div class="bk-img-placeholder c${b.color||0}">${b.title}</div>`;
    return `<div class="bk" onclick="openBkDetail('${b.id}')">
      <div class="bk-img">${img}</div>
      <div class="bk-body">
        <div class="bk-title">${b.title}</div>
        <div class="bk-author">${b.author}</div>
        <div class="bk-foot">
          <div><div class="bk-price">${fmt(b.price)}</div></div>
          <button class="add-btn" onclick="event.stopPropagation();addCart('${b.id}')">+ سلة</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

window.openBkDetail = id => {
  const b = books.find(x => x.id===id); if(!b) return;
  const img = b.imageUrl
    ? `<img src="${b.imageUrl}" alt="${b.title}" style="width:130px;height:185px;object-fit:cover;border-radius:12px;flex-shrink:0;box-shadow:6px 8px 24px var(--sh);">`
    : `<div class="c${b.color||0}" style="width:130px;height:185px;border-radius:12px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:.85rem;font-weight:800;text-align:center;padding:14px;box-shadow:6px 8px 24px var(--sh);">${b.title}</div>`;
  document.getElementById('mo-bk-c').innerHTML = `
    <div class="mhdr"><div></div><button class="mclose" data-action="closeMo" data-arg="mo-bk">✕</button></div>
    <div style="display:flex;gap:22px;flex-wrap:wrap;">
      ${img}
      <div style="flex:1;min-width:200px;">
        <div style="font-size:1.35rem;font-weight:800;margin-bottom:3px;">${b.title}</div>
        <div style="font-size:.83rem;color:var(--txt3);margin-bottom:12px;">بقلم ${b.author} · ${b.genre}</div>
        <div style="font-size:.84rem;color:var(--txt2);line-height:1.8;margin-bottom:14px;">${b.desc||'لا يوجد وصف.'}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span style="background:var(--bg2);border:1px solid var(--bdr);border-radius:100px;font-size:.73rem;color:var(--txt2);padding:4px 11px;">📂 ${b.genre}</span>
        </div>
        <div style="font-size:1.85rem;font-weight:800;color:var(--olive);margin-bottom:18px;">${fmt(b.price)}</div>
        <div style="display:flex;gap:9px;">
          <button class="btn" onclick="addCart('${b.id}');closeMo('mo-bk')">🛒 أضف للسلة</button>
          <button class="btn-g" onclick="addWish('${b.id}');closeMo('mo-bk')">❤️ الأمنيات</button>
        </div>
      </div>
    </div>`;
  openMo('mo-bk');
};

// ════════════════════════════════════════
//  CART
// ════════════════════════════════════════
window.addCart = id => {
  const b = books.find(x=>x.id===id); if(!b) return;
  const ex = cart.find(x=>x.id===id);
  if(ex) ex.qty++; else cart.push({id:b.id,qty:1});
  updateCartNav();
  toast(`${b.title} أُضيف للسلة`,'📚');
};

window.addWish = id => {
  const b = books.find(x=>x.id===id); if(!b) return;
  if(!wishlist.find(x=>x.id===id)){wishlist.push(b);toast('أُضيف للأمنيات ❤️','❤️');}
  else toast('موجود في الأمنيات','💬');
};

function updateCartNav() {
  const n = cart.reduce((a,x)=>a+x.qty,0);
  document.getElementById('cc').textContent = n;
  const bd = document.getElementById('cb');
  bd.textContent = n; bd.style.display = n>0?'flex':'none';
}

window.renderCart = () => {
  const items = cart.map(ci=>({...ci,book:books.find(b=>b.id===ci.id)})).filter(ci=>ci.book);
  const sub = items.reduce((a,ci)=>a+ci.book.price*ci.qty,0);
  document.getElementById('c-cnt-badge').textContent = items.length+' عناصر';
  if(!items.length){
    document.getElementById('cart-body').innerHTML=`<div class="empty-cart"><div class="ei">🛒</div>
      <h3 style="font-size:1.15rem;font-weight:700;margin-bottom:7px;color:var(--txt2);">السلة فارغة</h3>
      <p style="font-size:.85rem;color:var(--txt3);margin-bottom:18px;">أضف كتباً من المتجر</p>
      <button class="btn" data-action="goPg" data-arg="store">تصفح المتجر</button></div>`;
    return;
  }
  document.getElementById('cart-body').innerHTML=`<div class="cart-layout">
    <div class="cart-items">${items.map(ci=>{
      const b=ci.book;
      const img = b.imageUrl
        ? `<img class="ci-img" src="${b.imageUrl}" alt="">`
        : `<div class="ci-img-ph c${b.color||0}">${b.title}</div>`;
      return `<div class="ci">
        ${img}
        <div class="ci-info">
          <div class="ci-title">${b.title}</div>
          <div class="ci-auth">${b.author}</div>
          <div class="qty-row">
            <button class="q-btn" onclick="chgQty('${ci.id}',-1)">−</button>
            <span class="q-n">${ci.qty}</span>
            <button class="q-btn" onclick="chgQty('${ci.id}',1)">+</button>
            <button class="rm-btn" onclick="rmCart('${ci.id}')">🗑 حذف</button>
          </div>
        </div>
        <div class="ci-price">${fmt(b.price*ci.qty)}</div>
      </div>`;}).join('')}</div>
    <div class="cart-sum">
      <div class="sum-h">ملخص الطلب</div>
      <div class="sr"><span>المجموع الفرعي</span><span>${fmt(sub)}</span></div>
      <div class="sr"><span>الشحن</span><span style="color:var(--txt3);font-size:.82rem;">يُحدد حسب المحافظة</span></div>
      <div class="sr" style="color:var(--olive)"><span>الخصم</span><span>− ${fmt(cartDiscount)}</span></div>
      <div class="promo-row">
        <input class="promo-inp" id="promo-inp" placeholder="كود الخصم">
        <button class="promo-go" data-action="applyPromo">تطبيق</button>
      </div>
      <div class="sr tot"><span>الإجمالي</span><span>${fmt(Math.max(0,sub-cartDiscount))}</span></div>
      <button class="btn full" style="margin-top:14px;" data-action="startCheckout">إتمام الشراء →</button>
    </div>
  </div>`;
};

window.chgQty = (id,d) => {
  const ci=cart.find(x=>x.id===id); if(!ci) return;
  ci.qty+=d; if(ci.qty<=0) cart=cart.filter(x=>x.id!==id);
  updateCartNav(); renderCart();
};
window.rmCart = id => { cart=cart.filter(x=>x.id!==id); updateCartNav(); renderCart(); };

window.applyPromo = () => {
  const code = document.getElementById('promo-inp')?.value?.trim().toUpperCase();
  if(code==='RFOUF20'){cartDiscount=50;toast('خصم 50 ج.م ✓','🎉');}
  else if(code==='KUTUB10'){cartDiscount=30;toast('خصم 30 ج.م ✓','🎉');}
  else toast('كود غير صحيح','❌');
  renderCart();
};

// ════════════════════════════════════════
//  CHECKOUT
// ════════════════════════════════════════
window.startCheckout = () => {
  if(!cart.length){toast('السلة فارغة','⚠️');return;}
  if(!currentUser){toast('سجّل دخولك أولاً','⚠️');goPg('auth');return;}
  window.checkStep=1; window.payMethod='vf'; window.deliveryInfo={name:'',phone:'',gov:'',addr:''}; window.renderCheckout(); openMo('mo-co');
};

window.goStep = (n) => {
  window.checkStep = n;
  window.renderCheckout();
};

window.nextToPayment = () => {
  document.getElementById('co-next1')?.click();
};

window.renderCheckout = () => {
  const items=cart.map(ci=>({...ci,book:books.find(b=>b.id===ci.id)})).filter(ci=>ci.book);
  const sub=items.reduce((a,ci)=>a+ci.book.price*ci.qty,0);
  const shipFee=window.deliveryInfo.gov?((GOVS.find(g=>g.name===window.deliveryInfo.gov)||{fee:60}).fee):60;
  const total=Math.max(0,sub+shipFee-cartDiscount);
  const c=document.getElementById('mo-co-c');

  if(window.checkStep===1){
    c.innerHTML=`
      <div class="mhdr"><div class="mtitle">إتمام الشراء</div><button id="co-close" class="mclose">✕</button></div>
      <div class="steps"><div class="stp on">١. التوصيل</div><div class="stp">٢. الدفع</div><div class="stp">٣. التأكيد</div></div>
      <div class="fg">
        <label>الاسم الكامل <span style="color:var(--rose);">*</span></label>
        <input class="fi" id="co-name" value="${window.deliveryInfo.name||currentUser?.displayName||''}" placeholder="الاسم بالكامل">
        <div id="err-name" style="color:var(--rose);font-size:.75rem;margin-top:3px;display:none;">⚠️ الاسم مطلوب</div>
      </div>
      <div class="fg">
        <label>رقم الهاتف <span style="color:var(--rose);">*</span></label>
        <input class="fi" id="co-phone" value="${window.deliveryInfo.phone||''}" placeholder="01XXXXXXXXX" maxlength="11" type="tel">
        <div id="err-phone" style="color:var(--rose);font-size:.75rem;margin-top:3px;display:none;">⚠️ رقم غير صحيح — 11 رقم يبدأ بـ 01</div>
      </div>
      <div class="fg">
        <label>المحافظة <span style="color:var(--rose);">*</span></label>
        <select class="fi" id="co-gov" style="cursor:pointer;">
          <option value="" disabled ${!window.deliveryInfo.gov?'selected':''}>— اختر المحافظة —</option>
          ${GOVS.map(g=>`<option value="${g.name}" ${window.deliveryInfo.gov===g.name?'selected':''}>${g.name} — ${g.fee} ج.م</option>`).join('')}
        </select>
        <div id="err-gov" style="color:var(--rose);font-size:.75rem;margin-top:3px;display:none;">⚠️ اختر المحافظة</div>
      </div>
      <div class="fg">
        <label>عنوان التوصيل <span style="color:var(--rose);">*</span></label>
        <input class="fi" id="co-addr" value="${window.deliveryInfo.addr||''}" placeholder="الشارع، الحي، المدينة">
        <div id="err-addr" style="color:var(--rose);font-size:.75rem;margin-top:3px;display:none;">⚠️ العنوان مطلوب</div>
      </div>
      <button id="co-next1" class="btn full">التالي: الدفع →</button>`;
    document.getElementById('co-close').addEventListener('click',()=>closeMo('mo-co'));
    document.getElementById('co-next1').addEventListener('click',()=>{
      const name  = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const gov   = document.getElementById('co-gov').value;
      const addr  = document.getElementById('co-addr').value.trim();
      // Validate
      let valid = true;
      const show = (id, err) => {
        document.getElementById(id).style.borderColor = err ? 'var(--rose)' : '';
        document.getElementById(id).style.background  = err ? 'rgba(184,92,74,.07)' : '';
        document.getElementById('err-'+id.replace('co-','')).style.display = err ? 'block' : 'none';
        if(err) valid = false;
      };
      show('co-name',  !name);
      show('co-phone', !phone || !/^01[0-9]{9}$/.test(phone));
      show('co-gov',   !gov);
      show('co-addr',  !addr);
      if(!valid){
        if(!name) document.getElementById('co-name').focus();
        else if(!/^01[0-9]{9}$/.test(phone)) document.getElementById('co-phone').focus();
        else if(!gov) document.getElementById('co-gov').focus();
        else document.getElementById('co-addr').focus();
        return;
      }
      window.deliveryInfo = {name, phone, gov, addr, contact: window.deliveryInfo?.contact||''};
      window.checkStep=2; window.renderCheckout();
    });
  } else if(window.checkStep===2){
    const selPay = window.payMethod||'card';
    c.innerHTML=`
      <div class="mhdr"><div class="mtitle">طريقة الدفع</div><button id="co-close" class="mclose">✕</button></div>
      <div class="steps"><div class="stp done">✓ التوصيل</div><div class="stp on">٢. الدفع</div><div class="stp">٣. التأكيد</div></div>
      <div style="margin:12px 0 8px;font-size:.82rem;color:var(--txt3);text-align:center;">الإجمالي: <strong style="color:var(--olive);font-size:1rem;">${fmt(total)}</strong></div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;">
        <label id="pay-card-lbl" style="display:flex;align-items:center;gap:12px;padding:14px 16px;border:2px solid ${selPay==='card'?'var(--olive)':'var(--brd)'};border-radius:12px;cursor:pointer;background:${selPay==='card'?'var(--card)':'transparent'};transition:.2s;">
          <input type="radio" name="paysel" value="card" ${selPay==='card'?'checked':''} style="accent-color:var(--olive);width:18px;height:18px;">
          <div><div style="font-weight:800;font-size:.93rem;">💳 بطاقة بنكية</div><div style="font-size:.78rem;color:var(--txt3);margin-top:2px;">Visa / Mastercard — آمن عبر Kashier</div></div>
        </label>
        <label id="pay-vf-lbl" style="display:flex;align-items:center;gap:12px;padding:14px 16px;border:2px solid ${selPay==='vf'?'var(--olive)':'var(--brd)'};border-radius:12px;cursor:pointer;background:${selPay==='vf'?'var(--card)':'transparent'};transition:.2s;">
          <input type="radio" name="paysel" value="vf" ${selPay==='vf'?'checked':''} style="accent-color:var(--olive);width:18px;height:18px;">
          <div><div style="font-weight:800;font-size:.93rem;">📱 فودافون كاش</div><div style="font-size:.78rem;color:var(--txt3);margin-top:2px;">تحويل يدوي على رقم المحل</div></div>
        </label>
      </div>
      <div id="vf-details" style="display:${selPay==='vf'?'block':'none'};">
        <div class="vf-box" style="margin-bottom:10px;">
          <div style="font-size:.82rem;color:var(--txt2);line-height:2.1;">
            ١. أرسل <strong style="color:var(--olive);">${fmt(total)}</strong> إلى الرقم:<br>
            <div style="font-size:1.2rem;font-weight:900;color:var(--olive);letter-spacing:2px;margin:4px 0;">${VF_NUM}</div>
            ٢. أدخل رقم فودافون الخاص بك أدناه<br>
            ٣. سيتم تأكيد طلبك بعد استلام الدفع
          </div>
        </div>
        <div class="fg"><label>رقمك على فودافون <span style="color:var(--rose);">*</span></label><input class="fi" id="co-vf" placeholder="01XXXXXXXXX" maxlength="11" type="tel"></div>
      </div>
      <div style="display:flex;gap:9px;margin-top:6px;">
        <button id="co-back2" class="btn-g">→ رجوع</button>
        <button id="co-next2" class="btn" style="flex:1;">${selPay==='card'?'💳 ادفع الآن':'التالي →'}</button>
      </div>`;
    document.getElementById('co-close').addEventListener('click',()=>closeMo('mo-co'));
    document.getElementById('co-back2').addEventListener('click',()=>{window.checkStep=1;window.renderCheckout();});
    // Toggle radio styling
    c.querySelectorAll('input[name="paysel"]').forEach(radio=>{
      radio.addEventListener('change',()=>{
        window.payMethod = radio.value;
        window.renderCheckout();
      });
    });
    document.getElementById('co-next2').addEventListener('click',()=>{
      const chosen = c.querySelector('input[name="paysel"]:checked')?.value||'card';
      if(chosen==='card'){
        const tempOid = 'RF-'+(Date.now().toString(36).toUpperCase());
        kashierPay(tempOid, total);
      } else {
        const vfEl = document.getElementById('co-vf');
        const vfVal = vfEl?.value.trim()||'';
        if(!vfVal || !/^01[0-9]{9}$/.test(vfVal)){
          if(vfEl){
            vfEl.style.borderColor='var(--rose)';
            vfEl.style.background='rgba(184,92,74,.07)';
            vfEl.focus();
          }
          toast('من فضلك أدخل رقم فودافون صحيح — 11 رقم يبدأ بـ 01','⚠️');
          return;
        }
        window.deliveryInfo.vfPhone = vfVal;
        window.payMethod='فودافون كاش';
        window.checkStep=3; window.renderCheckout();
      }
    });
  } else if(window.checkStep===3){
    const isVF3 = (window.payMethod||'').includes('فودافون');
    c.innerHTML=`
      <div class="mhdr"><div class="mtitle">مراجعة الطلب</div><button id="co-close" class="mclose">✕</button></div>
      <div class="steps"><div class="stp done">✓ التوصيل</div><div class="stp done">✓ الدفع</div><div class="stp on">٣. التأكيد</div></div>
      ${items.map(ci=>`<div class="oci"><span>${ci.book.title} × ${ci.qty}</span><span style="color:var(--olive);font-weight:700;">${fmt(ci.book.price*ci.qty)}</span></div>`).join('')}
      <div class="oci"><span style="color:var(--txt3);">الشحن (${window.deliveryInfo.gov||'القاهرة'})</span><span style="color:var(--txt3);">${fmt(shipFee)}</span></div>
      ${cartDiscount?`<div class="oci"><span style="color:var(--olive);">خصم</span><span style="color:var(--olive);">− ${fmt(cartDiscount)}</span></div>`:''}
      <div class="oci" style="font-weight:800;font-size:.97rem;"><span>الإجمالي</span><span style="color:var(--olive);">${fmt(total)}</span></div>
      ${isVF3?`
      <div style="background:rgba(200,169,110,.12);border:1.5px solid var(--warm);border-radius:11px;padding:12px 14px;margin:10px 0;">
        <div style="font-size:.8rem;font-weight:800;color:var(--warm);margin-bottom:8px;">📱 للتواصل معك بعد التحويل</div>
        <div class="fg" style="margin:0;"><label style="font-size:.78rem;">رقم واتساب أو بريد إلكتروني</label>
          <input class="fi" id="co-contact" placeholder="01X XXX XXXX أو email@..." value="${window.deliveryInfo.contact||''}">
        </div>
      </div>`:''}
      <div style="display:flex;gap:9px;margin-top:8px;">
        <button id="co-back3" class="btn-g">→ رجوع</button>
        <button id="co-confirm" class="btn" style="flex:1;">${isVF3?'📋 تأكيد الطلب':'🎉 تأكيد الطلب'}</button>
      </div>`;
    document.getElementById('co-close').addEventListener('click',()=>closeMo('mo-co'));
    document.getElementById('co-back3').addEventListener('click',()=>{window.checkStep=2;window.renderCheckout();});
    document.getElementById('co-confirm').addEventListener('click',()=>{
      const contactEl = document.getElementById('co-contact');
      if(contactEl){
        const val = contactEl.value.trim();
        if(!val){
          contactEl.style.borderColor='var(--rose)';
          contactEl.style.background='rgba(184,92,74,.07)';
          contactEl.focus();
          toast('من فضلك أدخل رقم واتساب أو بريد إلكتروني للتواصل','⚠️');
          return;
        }
        contactEl.style.borderColor=''; contactEl.style.background='';
        window.deliveryInfo.contact = val;
      }
      placeOrder(total);
    });
  } else if(window.checkStep===4){
    const oid = c.dataset.oid||'';
    const isCard = (window.payMethod||'').includes('بطاقة');
    const vfBox = isCard ? '' : `
      <div style="background:var(--card);border:1.5px solid var(--warm);border-radius:12px;padding:14px;margin-bottom:16px;text-align:right;">
        <div style="font-weight:800;font-size:.88rem;margin-bottom:8px;color:var(--warm);">📱 لإتمام الدفع:</div>
        <div style="font-size:.82rem;color:var(--txt2);line-height:2.1;">
          ١. أرسل <strong style="color:var(--olive);">${fmt(total)}</strong> عبر فودافون كاش إلى:<br>
          <span style="font-size:1.2rem;font-weight:900;color:var(--olive);letter-spacing:2px;">${VF_NUM}</span><br>
          ٢. أرسل صورة الإيصال على الواتساب أو انتظر التأكيد<br>
          <span style="color:var(--warm);font-weight:700;">⏳ وجاري مراجعة طلبك</span>
        </div>
      </div>`;
    const cardBox = isCard ? `
      <div style="background:var(--card);border:1.5px solid var(--olive);border-radius:12px;padding:14px;margin-bottom:16px;text-align:center;">
        <div style="font-size:1.5rem;margin-bottom:6px;">✅</div>
        <div style="font-weight:800;font-size:.9rem;">تم الدفع بنجاح بالبطاقة</div>
        <div style="font-size:.78rem;color:var(--txt3);margin-top:4px;">سيتم شحن طلبك قريباً</div>
      </div>` : '';
    c.innerHTML=`<div class="success-sc">
      <div class="s-icon">${isCard?'🎉':'📋'}</div>
      <div style="font-size:1.35rem;font-weight:800;margin-bottom:7px;">${isCard?'تم استلام طلبك!':'تم تسجيل طلبك!'}</div>
      <div style="font-size:.82rem;color:var(--txt3);margin-bottom:${isCard?'10':'4'}px;">رقم الطلب: <strong style="color:var(--olive);">#RF-${oid}</strong></div>
      ${!isCard?`<div style="font-size:.8rem;color:var(--warm);font-weight:700;margin-bottom:10px;">⏳ وجاري مراجعة طلبك</div>`:''}
      ${vfBox}${cardBox}
      <button id="co-done" class="btn">متابعة التسوق</button>
    </div>`;
    document.getElementById('co-done').addEventListener('click',()=>{closeMo('mo-co');goPg('store');});
  }
}


// ══════ EMAILJS NOTIFICATION ══════
// Setup: emailjs.com → create account → add Gmail service → create template
// Replace these with your real IDs from emailjs.com dashboard
const EJS_SERVICE = 'service_ulrf2r9';
const EJS_TEMPLATE = 'template_x4yohcd';
const EJS_PUBLIC = 'ru2Q7wt2a8QFeC-eg';

const sendOrderEmail = (order) => {
  if(EJS_SERVICE === 'YOUR_SERVICE_ID') return; // not configured yet
  emailjs.init(EJS_PUBLIC);
  const itemsList = order.items.map(i=>`${i.title} × ${i.qty} = ${i.price*i.qty} ج.م`).join('\n');
  const isVF = (order.payment||'').includes('فودافون');
  emailjs.send(EJS_SERVICE, EJS_TEMPLATE, {
    to_email: 'rfoufbookstore@gmail.com',
    order_id: order.id,
    customer_name: order.customer,
    customer_phone: order.phone||'—',
    customer_gov: order.governorate||'—',
    customer_addr: order.address||'—',
    items_list: itemsList,
    total: order.total + ' ج.م',
    shipping: order.shippingFee + ' ج.م',
    payment_method: order.payment||'—',
    payment_note: isVF ? '⚠️ طلب يدوي — بانتظار تأكيد التحويل على فودافون كاش' : '✅ تم الدفع إلكترونياً عبر Kashier',
    contact_info: order.contact||'—',
  }).catch(e=>console.log('Email error:',e));
};

window.placeOrder = async total => {
  const items = cart.map(ci=>({...ci,book:books.find(b=>b.id===ci.id)})).filter(ci=>ci.book);
  const shipFee = window.deliveryInfo.gov ? ((GOVS.find(g=>g.name===window.deliveryInfo.gov)||{fee:60}).fee) : 60;
  // Deduct stock in Firestore
  await Promise.all(items.map(async ci=>{
    const ref=doc(db,'books',ci.id);
    const snap=await getDoc(ref);
    if(snap.exists()){
      const newStock=Math.max(0,(snap.data().stock||0)-ci.qty);
      await updateDoc(ref,{stock:newStock});
    }
  }));
  // Save order
  const isVFPay = (window.payMethod||'').includes('فودافون');
  const ordRef = await addDoc(collection(db,'orders'),{
    customer: window.deliveryInfo.name||currentUser.displayName||currentUser.email,
    customerUid: currentUser.uid,
    customerEmail: currentUser.email,
    phone: window.deliveryInfo.phone||'',
    address: window.deliveryInfo.addr||'',
    governorate: window.deliveryInfo.gov||'',
    contactInfo: window.deliveryInfo.contact||'',
    shippingFee: shipFee,
    items: items.map(ci=>({id:ci.id,title:ci.book.title,qty:ci.qty,price:ci.book.price,imageUrl:ci.book.imageUrl||'',color:ci.book.color||0})),
    total, payment: window.payMethod||'فودافون كاش',
    status: isVFPay ? 'pending_payment' : 'processing',
    createdAt: serverTimestamp(),
    date: new Date().toLocaleDateString('ar-EG',{year:'numeric',month:'short',day:'numeric'})
  });
  document.getElementById('mo-co-c').dataset.oid = ordRef.id.substring(0,8).toUpperCase();
  cart=[]; cartDiscount=0; updateCartNav();
  sendOrderEmail({
    id: ordRef.id.substring(0,8).toUpperCase(),
    customer: window.deliveryInfo.name||currentUser.displayName||currentUser.email,
    phone: window.deliveryInfo.phone||'—',
    governorate: window.deliveryInfo.gov||'—',
    address: window.deliveryInfo.addr||'—',
    items: items.map(ci=>({title:ci.book.title,qty:ci.qty,price:ci.book.price})),
    total, shippingFee: shipFee,
    payment: window.payMethod||'فودافون كاش',
    contact: window.deliveryInfo.contact||'—'
  });
  closeMo('mo-co');
  const isVFOrder = (window.payMethod||'').includes('فودافون');
  toast(isVFOrder ? 'شكراً لثقتكم! 🌿 جاري مراجعة طلبك' : 'شكراً لثقتكم! 🎉 تم استلام طلبك', '✅', 5000);
};

// ════════════════════════════════════════
//  CLIENT DASHBOARD
// ════════════════════════════════════════
window.renderClientDash = async () => {
  if(!currentUser){goPg('auth');return;}
  const fn=(currentUser.displayName||currentUser.email).split(' ')[0];
  document.getElementById('dash-gr').textContent=`مرحباً، ${fn}!`;
  const photo=currentUser.photoURL;
  const initials=(currentUser.displayName||currentUser.email)[0].toUpperCase();
  document.getElementById('sb-av').innerHTML=photo?`<img src="${photo}" alt="">`:`<span>${initials}</span>`;
  document.getElementById('sb-nm').textContent=currentUser.displayName||currentUser.email;

  // Load user orders
  const q=query(collection(db,'orders'));
  const snap=await getDocs(q);
  const myOrds=snap.docs.map(d=>({id:d.id,...d.data()})).filter(o=>o.customerUid===currentUser.uid);
  const totalSpend=myOrds.reduce((a,o)=>a+o.total,0);
  document.getElementById('cl-o').textContent=myOrds.length;
  document.getElementById('cl-s').textContent=totalSpend.toLocaleString('ar-EG');
  document.getElementById('cl-w').textContent=wishlist.length;

  const makeRow=(o,full)=>`<tr style="${o.status==='pending_payment'?'background:rgba(184,92,74,.05);':''}">
    <td><strong>#${o.id.substring(0,8).toUpperCase()}</strong>${o.status==='pending_payment'?`<br><span style="font-size:.67rem;color:var(--rose);">⏳ وجاري مراجعة طلبك</span>`:''}${o.status==='processing'&&(o.payment||'').includes('فودافون')?`<br><span style="font-size:.67rem;color:var(--teal);">✅ تم التأكيد — سنتواصل معك</span>`:''}</td>
    <td style="font-size:.77rem;color:var(--txt3);">${o.items?.map(i=>i.title).join('، ')||'—'}</td>
    <td style="color:var(--olive);font-weight:700;">${fmt(o.total)}</td>
    ${full?`<td style="font-size:.77rem;">${o.payment||'—'}</td>`:''}
    <td><span class="badge b-${o.status||'proc'}">${statusAr(o.status)}</span></td>
    <td style="color:var(--txt3);font-size:.76rem;">${o.date||'—'}</td>
  </tr>`;
  document.getElementById('cl-ords').innerHTML=myOrds.slice(0,5).map(o=>makeRow(o,false)).join('')||noRows(5);
  document.getElementById('cl-ords-all').innerHTML=myOrds.map(o=>makeRow(o,true)).join('')||noRows(6);

  // Wishlist
  document.getElementById('wish-g').innerHTML=wishlist.length?wishlist.map(b=>{
    const img=b.imageUrl?`<img class="wc-img" src="${b.imageUrl}" alt="">`:`<div class="wc-img-ph c${b.color||0}">${b.title}</div>`;
    return `<div class="wc">${img}
      <div class="wc-t">${b.title}</div>
      <div class="wc-p">${fmt(b.price)}</div>
      <button class="add-btn" onclick="addCart('${b.id}')">+ سلة</button>
    </div>`;}).join(''):'<div style="color:var(--txt3);font-size:.85rem;">قائمة الأمنيات فارغة</div>';

  // Profile
  const uSnap=await getDoc(doc(db,'users',currentUser.uid));
  const ud=uSnap.data()||{};
  document.getElementById('pf-name').value=ud.name||currentUser.displayName||'';
  document.getElementById('pf-email').value=currentUser.email;
  document.getElementById('pf-phone').value=ud.phone||'';
  document.getElementById('pf-addr').value=ud.address||'';
  const pa=document.getElementById('p-av-big');
  pa.innerHTML=currentUser.photoURL?`<img src="${currentUser.photoURL}" alt="">`:(currentUser.displayName||'م')[0].toUpperCase();
  document.getElementById('p-nm-big').textContent=currentUser.displayName||'—';
  document.getElementById('p-em-big').textContent=currentUser.email;
};

window.saveProfile = async () => {
  const name=document.getElementById('pf-name').value;
  const phone=document.getElementById('pf-phone').value;
  const address=document.getElementById('pf-addr').value;
  await updateDoc(doc(db,'users',currentUser.uid),{name,phone,address});
  toast('تم حفظ الملف الشخصي ✓','✅');
};

window.showDs = (sec,btn) => {
  document.querySelectorAll('#pg-dashboard .ds').forEach(s=>s.classList.remove('on'));
  document.getElementById('ds-'+sec).classList.add('on');
  document.querySelectorAll('#pg-dashboard .sb-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  renderClientDash();
};

// ════════════════════════════════════════
//  ADMIN
// ════════════════════════════════════════
window.renderAdmin = () => {
  if(!currentUser||!isAdmin){goPg('auth');return;}
  document.getElementById('adm-sb-nm').textContent=currentUser.displayName||currentUser.email;
  const photo=currentUser.photoURL;
  document.getElementById('adm-sb-av').innerHTML=photo?`<img src="${photo}" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`:'أ';
  updateAdminStats();
  renderAdminBooksTable();
  renderAdminOrdersTable();
  renderAdminUsersTable();
  renderAdminRecentOrders();
  renderRevChart();
};

function updateAdminStats() {
  const rev=orders.reduce((a,o)=>a+o.total,0);
  const low=books.filter(b=>b.stock>0&&b.stock<=5).length;
  const vfPend=orders.filter(o=>o.status==='pending_payment').length;
  document.getElementById('a-rev').textContent=rev.toLocaleString('ar-EG');
  document.getElementById('a-ords').textContent=orders.length;
  document.getElementById('a-bks').textContent=books.length;
  document.getElementById('a-low').textContent=low;
  document.getElementById('a-vf-pend').textContent=vfPend;
  document.getElementById('a-rev-t').textContent=orders.length>0?`↑ ${orders.length} طلب منجز`:'';
  document.getElementById('a-low-t').textContent=low>0?`⚠️ ${low} كتاب يحتاج تجديد`:'✓ المخزون جيد';
  const el=document.getElementById('a-vf-t');
  if(el) el.textContent=vfPend>0?`⚠️ ${vfPend} بانتظار مراجعتك`:'✓ لا يوجد معلق';
}

function renderAdminBooksTable() {
  const t=document.getElementById('a-bks-tbl');
  if(!books.length){
    t.innerHTML=`<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--txt3);">لا توجد كتب بعد — أضف أول كتاب!</td></tr>`;
    return;
  }
  t.innerHTML=books.map(b=>{
    const img=b.imageUrl
      ?`<img class="bk-thumb" src="${b.imageUrl}" alt="">`
      :`<div class="bk-thumb-ph c${b.color||0}">${b.title}</div>`;
    return `<tr>
      <td>${img}</td>
      <td><strong>${b.title}</strong></td>
      <td style="color:var(--txt3);font-size:.81rem;">${b.author}</td>
      <td><span style="background:var(--bg2);border:1px solid var(--bdr);border-radius:100px;font-size:.7rem;color:var(--txt2);padding:3px 9px;">${b.genre}</span></td>
      <td style="color:var(--olive);font-weight:700;">${fmt(b.price)}</td>
      <td><div class="act-row">
        <button class="be" onclick="openEditBook('${b.id}')">✏️ تعديل</button>
        <button class="bd" onclick="deleteBook('${b.id}')">🗑 حذف</button>
      </div></td>
    </tr>`;}).join('');
}

function renderAdminOrdersTable() {
  const t=document.getElementById('a-ords-tbl');
  if(!orders.length){t.innerHTML=`<tr><td colspan="7" style="text-align:center;padding:26px;color:var(--txt3);">لا توجد طلبات بعد</td></tr>`;return;}
  // Sort: VF pending first
  const sorted = [...orders].sort((a,b)=>{
    const aP = a.status==='pending_payment';
    const bP = b.status==='pending_payment';
    return bP - aP;
  });
  t.innerHTML=sorted.map(o=>{
    const vfPending = o.status==='pending_payment';
    return `<tr style="${vfPending?'background:rgba(200,169,110,.13);border-right:3px solid var(--warm);':''}">
    <td><strong>#${o.id.substring(0,8).toUpperCase()}</strong>${vfPending?` <span style="font-size:.68rem;background:var(--warm);color:#fff;padding:1px 5px;border-radius:4px;vertical-align:middle;">يدوي</span>`:''}</td>
    <td>${o.customer}</td>
    <td style="font-size:.77rem;color:var(--txt3);">${o.items?.map(i=>i.title).join('، ')||'—'}</td>
    <td style="color:var(--olive);font-weight:700;">${fmt(o.total)}</td>
    <td style="font-size:.77rem;">${o.payment||'—'}</td>
    <td><span class="badge b-${o.status||'proc'}">${statusAr(o.status)}</span>${vfPending?`<br><span style="font-size:.68rem;color:var(--warm);">⏳ بانتظار التحويل</span>`:''}</td>
    <td><button class="be" onclick="openOrdDetail('${o.id}')">تفاصيل</button>${vfPending?` <button class="btn" style="font-size:.72rem;padding:4px 8px;background:var(--teal);" onclick="confirmVFOrder('${o.id}')">✅ تأكيد</button>`:''}</td>
  </tr>`;}).join('');
}

function renderAdminRecentOrders() {
  const t=document.getElementById('a-rec-ords');
  if(!orders.length){t.innerHTML=`<tr><td colspan="5" style="text-align:center;padding:22px;color:var(--txt3);">لا توجد طلبات</td></tr>`;return;}
  t.innerHTML=orders.slice(0,5).map(o=>`<tr>
    <td><strong>#${o.id.substring(0,8).toUpperCase()}</strong></td>
    <td>${o.customer}</td>
    <td style="font-size:.77rem;color:var(--txt3);">${o.items?.map(i=>i.title).join('، ')||'—'}</td>
    <td style="color:var(--olive);font-weight:700;">${fmt(o.total)}</td>
    <td><span class="badge b-${o.status||'proc'}">${statusAr(o.status)}</span></td>
  </tr>`).join('');
}

async function renderAdminUsersTable() {
  const t=document.getElementById('a-users-tbl');
  try {
    const snap=await getDocs(collection(db,'users'));
    const usrs=snap.docs.map(d=>({id:d.id,...d.data()})).filter(u=>u.role!=='admin');
    if(!usrs.length){t.innerHTML=`<tr><td colspan="5" style="text-align:center;padding:22px;color:var(--txt3);">لا يوجد مستخدمون</td></tr>`;return;}
    t.innerHTML=usrs.map(u=>{
      const uOrds=orders.filter(o=>o.customerUid===u.id);
      const spend=uOrds.reduce((a,o)=>a+o.total,0);
      return `<tr>
        <td><div style="display:flex;align-items:center;gap:9px;">
          <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,var(--olive),var(--warm));
            display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#fff;flex-shrink:0;">
            ${u.photoURL?`<img src="${u.photoURL}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`:u.name?.[0]||'م'}
          </div><strong>${u.name||'—'}</strong></div></td>
        <td style="color:var(--txt3);font-size:.8rem;">${u.email}</td>
        <td>${uOrds.length}</td>
        <td style="color:var(--olive);font-weight:700;">${fmt(spend)}</td>
        <td style="color:var(--txt3);font-size:.77rem;">${u.createdAt?.toDate?.()?.toLocaleDateString('ar-EG')||'—'}</td>
      </tr>`;}).join('');
  } catch(e){t.innerHTML=`<tr><td colspan="5" style="text-align:center;padding:22px;color:var(--txt3);">تعذّر التحميل</td></tr>`;}
}

function renderRevChart(){
  const days=['السبت','الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة'];
  const vals=orders.length>0?days.map(()=>Math.floor(Math.random()*5000+300)):[0,0,0,0,0,0,0];
  const mx=Math.max(...vals,1);
  document.getElementById('rv-bars').innerHTML=vals.map(v=>`<div class="bar" style="height:${(v/mx)*82}px" title="${fmt(v)}"></div>`).join('');
  document.getElementById('rv-lbls').innerHTML=days.map(d=>`<div class="bl">${d}</div>`).join('');
}

window.showAs = (sec,btn) => {
  document.querySelectorAll('#pg-admin .ds').forEach(s=>s.classList.remove('on'));
  document.getElementById('as-'+sec).classList.add('on');
  document.querySelectorAll('#pg-admin .sb-btn').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  if(sec==='shipping') renderShippingList();
  renderAdmin();
};

function renderShippingList() {
  const el = document.getElementById('shipping-list');
  if(!el) return;
  el.innerHTML = GOVS.map((g,i) => `
    <div style="display:flex;align-items:center;gap:10px;background:var(--bg2);border:1px solid var(--bdr);border-radius:10px;padding:10px 14px;">
      <span style="flex:1;font-weight:600;color:var(--txt);">${g.name}</span>
      <input type="number" min="0" value="${g.fee}"
        style="width:90px;background:var(--bg);border:1px solid var(--bdr);border-radius:8px;padding:6px 10px;color:var(--txt);font-size:.9rem;text-align:center;"
        id="sf-${i}">
      <span style="color:var(--txt3);font-size:.85rem;">ج.م</span>
    </div>`).join('');
}

window.saveShipping = async () => {
  GOVS.forEach((g,i) => {
    const val = parseInt(document.getElementById('sf-'+i)?.value);
    if(!isNaN(val) && val >= 0) g.fee = val;
  });
  // Save to Firestore
  try {
    await setDoc(doc(db,'settings','shipping'), { govs: GOVS });
    toast('تم حفظ أسعار الشحن ✓','✅');
  } catch(e) { toast('خطأ في الحفظ','❌'); }
};

async function loadShippingSettings() {
  try {
    const snap = await getDoc(doc(db,'settings','shipping'));
    if(snap.exists()) {
      const saved = snap.data().govs;
      saved.forEach(sg => {
        const g = GOVS.find(x=>x.name===sg.name);
        if(g) g.fee = sg.fee;
      });
    }
  } catch(e) {}
}

// ══ ADD / EDIT BOOK ══
window.openAddBook = () => {
  editingBookId=null; selectedImgFile=null; selectedImgUrl=null;
  document.getElementById('bf-title-hdr').textContent='إضافة كتاب';
  document.getElementById('bf-save-txt').textContent='إضافة الكتاب';
  ['bf-t','bf-a','bf-d'].forEach(id=>document.getElementById(id).value='');
  document.getElementById('bf-p').value='';
  document.getElementById('bf-g').value='روايات';
  document.getElementById('bf-c').value='0';
  resetImgUpload();
  openMo('mo-bf');
};

window.openEditBook = id => {
  const b=books.find(x=>x.id===id); if(!b) return;
  editingBookId=id; selectedImgFile=null; selectedImgUrl=b.imageUrl||null;
  document.getElementById('bf-title-hdr').textContent='تعديل الكتاب';
  document.getElementById('bf-save-txt').textContent='حفظ التعديلات';
  document.getElementById('bf-t').value=b.title;
  document.getElementById('bf-a').value=b.author;
  document.getElementById('bf-g').value=b.genre;
  document.getElementById('bf-c').value=b.color||0;
  document.getElementById('bf-p').value=b.price;
  document.getElementById('bf-d').value=b.desc||'';
  if(b.imageUrl) showImgPreview(b.imageUrl); else resetImgUpload();
  openMo('mo-bf');
};

window.handleImgSelect = input => {
  const file=input.files[0]; if(!file) return;
  if(file.size>5*1024*1024){toast('الصورة أكبر من 5MB','⚠️');return;}
  selectedImgFile=file;
  const reader=new FileReader();
  reader.onload=e=>showImgPreview(e.target.result);
  reader.readAsDataURL(file);
};

function showImgPreview(url) {
  const area=document.getElementById('img-upload-area');
  document.getElementById('img-upload-inner').innerHTML=`<img src="${url}" alt="preview">`;
  area.classList.add('has-img');
}

function resetImgUpload() {
  const area=document.getElementById('img-upload-area');
  area.classList.remove('has-img');
  document.getElementById('img-upload-inner').innerHTML=`
    <div class="img-upload-icon">🖼️</div>
    <div class="img-upload-txt">اضغط لرفع صورة الغلاف<br><span style="font-size:.7rem;opacity:.6;">JPG, PNG, WEBP — حد أقصى 5MB</span></div>`;
  document.getElementById('img-file-inp').value='';
  selectedImgFile=null;
}

window.saveBook = async () => {
  const title=document.getElementById('bf-t').value.trim();
  const author=document.getElementById('bf-a').value.trim();
  const genre=document.getElementById('bf-g').value.trim();
  const color=parseInt(document.getElementById('bf-c').value);
  const price=parseInt(document.getElementById('bf-p').value);
  const stock=parseInt(document.getElementById('bf-s')?.value)||0;
  const desc=document.getElementById('bf-d').value.trim();

  let ok=true;
  [['bfe-t',!title],['bfe-a',!author],['bfe-p',!price||price<1]].forEach(([id,err])=>{
    document.getElementById(id).classList.toggle('on',err); if(err) ok=false;
  });
  if(!ok) return;

  // Show loading
  document.getElementById('bf-save-btn').disabled=true;
  document.getElementById('bf-save-txt').style.display='none';
  document.getElementById('bf-spin').style.display='block';

  try {
    let imageUrl=selectedImgUrl||'';

    // Convert image to Base64 instead of uploading to Storage
    if(selectedImgFile){
      const prog=document.getElementById('up-prog');
      const bar=document.getElementById('up-bar');
      prog.style.display='block';
      bar.style.width='50%';
      imageUrl = await new Promise((res,rej)=>{
        const reader=new FileReader();
        reader.onload=e=>{ bar.style.width='100%'; res(e.target.result); };
        reader.onerror=rej;
        reader.readAsDataURL(selectedImgFile);
      });
    }

    const data={title,author,genre,color,price,stock,desc,imageUrl,updatedAt:serverTimestamp()};

    if(editingBookId){
      await updateDoc(doc(db,'books',editingBookId),data);
      toast('تم تعديل الكتاب ✓','✅');
    } else {
      await addDoc(collection(db,'books'),{...data,createdAt:serverTimestamp()});
      toast('تم إضافة الكتاب ✓','📚');
    }
    closeMo('mo-bf');
  } catch(e){
    toast('حدث خطأ: '+e.message,'❌');
  } finally {
    document.getElementById('bf-save-btn').disabled=false;
    document.getElementById('bf-save-txt').style.display='';
    document.getElementById('bf-spin').style.display='none';
  }
};

window.deleteBook = async id => {
  const b=books.find(x=>x.id===id); if(!b) return;
  if(!confirm(`هل تريد حذف "${b.title}"؟`)) return;
  try {
    if(b.imageUrl){
      try{const r=sRef(stor,b.imageUrl);await deleteObject(r);}catch(_){}
    }
    await deleteDoc(doc(db,'books',id));
    toast('تم حذف الكتاب','🗑');
  } catch(e){toast('خطأ في الحذف','❌');}
};

window.openOrdDetail = id => {
  const o=orders.find(x=>x.id===id); if(!o) return;
  const c=document.getElementById('mo-ord-c');
  c.innerHTML=`
    <div class="mhdr">
      <div><div class="mtitle">#${o.id.substring(0,8).toUpperCase()}</div>
      <div style="font-size:.78rem;color:var(--txt3);margin-top:1px;">${o.customer} · ${o.date||'—'}</div></div>
      <button class="mclose" data-action="closeMo" data-arg="mo-ord">✕</button>
    </div>
    ${(o.items||[]).map(i=>{
      const img=i.imageUrl?`<img class="odi-img" src="${i.imageUrl}" alt="">`:`<div class="odi-img c${i.color||0}" style="display:flex;align-items:center;justify-content:center;font-size:.4rem;font-weight:800;text-align:center;padding:4px;flex-shrink:0;">${i.title}</div>`;
      return `<div class="odi">${img}
        <div style="flex:1;font-size:.85rem;font-weight:700;">${i.title}</div>
        <div style="font-size:.78rem;color:var(--txt3);">× ${i.qty}</div>
        <div style="font-size:.9rem;font-weight:800;color:var(--olive);">${fmt(i.price*i.qty)}</div>
      </div>`;}).join('')}
    <div style="display:flex;justify-content:space-between;align-items:center;padding:13px;background:var(--bg2);border-radius:9px;margin-bottom:18px;">
      <span style="font-weight:800;">الإجمالي</span>
      <span style="font-size:1.05rem;font-weight:800;color:var(--olive);">${fmt(o.total)}</span>
    </div>
    <div style="font-size:.82rem;color:var(--txt3);margin-bottom:6px;">طريقة الدفع: <strong style="color:var(--txt);">${o.payment||'—'}</strong></div>
    ${o.contactInfo?`<div style="font-size:.82rem;color:var(--txt3);margin-bottom:6px;">📱 للتواصل: <strong style="color:var(--olive);">${o.contactInfo}</strong></div>`:''}
    ${o.phone?`<div style="font-size:.82rem;color:var(--txt3);margin-bottom:6px;">هاتف: <strong style="color:var(--txt);">${o.phone}</strong></div>`:''}
    ${o.address?`<div style="font-size:.82rem;color:var(--txt3);margin-bottom:10px;">عنوان: ${o.governorate||''} — ${o.address}</div>`:''}
    ${o.status==='pending_payment'?`
    <div style="background:rgba(200,169,110,.15);border:1.5px solid var(--warm);border-radius:10px;padding:12px;margin-bottom:12px;">
      <div style="font-weight:800;color:var(--warm);font-size:.85rem;margin-bottom:8px;">⏳ بانتظار تأكيد التحويل</div>
      <div style="font-size:.79rem;color:var(--txt2);margin-bottom:10px;">بعد التأكيد سيظهر للعميل أن طلبه مقبول وسيتم التواصل معه.</div>
      <button class="btn" style="width:100%;background:var(--teal);" onclick="confirmVFOrder('${o.id}')">✅ تأكيد استلام التحويل</button>
    </div>`:''}
    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:4px;">
      <div style="font-size:.84rem;font-weight:700;">تغيير الحالة:</div>
      <select class="status-sel" id="os-${o.id}">
        <option value="pending_payment" ${o.status==='pending_payment'?'selected':''}>بانتظار التحويل</option>
        <option value="processing" ${o.status==='processing'?'selected':''}>جاري المعالجة</option>
        <option value="shipped"    ${o.status==='shipped'?'selected':''}>تم الشحن</option>
        <option value="delivered"  ${o.status==='delivered'?'selected':''}>تم التوصيل</option>
        <option value="cancelled"  ${o.status==='cancelled'?'selected':''}>ملغي</option>
      </select>
      <button class="btn" onclick="updOrdStatus('${o.id}')">حفظ</button>
      <button class="bd" onclick="delOrd('${o.id}')">🗑 حذف الطلب</button>
    </div>`;
  openMo('mo-ord');
};

window.updOrdStatus = async id => {
  const sel=document.getElementById('os-'+id); if(!sel) return;
  await updateDoc(doc(db,'orders',id),{status:sel.value});
  toast(`تم تحديث الحالة إلى: ${statusAr(sel.value)}`,'✅');
  closeMo('mo-ord');
};

window.confirmVFOrder = async id => {
  await updateDoc(doc(db,'orders',id),{status:'processing'});
  toast('✅ تم تأكيد الطلب — العميل سيرى التحديث فوراً','✅');
  closeMo('mo-ord');
};

window.delOrd = async id => {
  if(!confirm('هل تريد حذف هذا الطلب؟')) return;
  await deleteDoc(doc(db,'orders',id));
  toast('تم حذف الطلب','🗑');
  closeMo('mo-ord');
};

// ════════════════════════════════════════
//  PAGE NAVIGATION
// ════════════════════════════════════════
window.goPg = pg => {
  if(pg==='dashboard'&&(!currentUser||isAdmin)){window.goPg('auth');return;}
  if(pg==='admin'&&(!currentUser||!isAdmin)){window.goPg('auth');return;}
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.nl').forEach(b=>b.classList.remove('on'));
  document.getElementById('pg-'+pg).classList.add('on');
  const nl=document.getElementById('nl-'+pg); if(nl) nl.classList.add('on');
  if(pg==='store'){renderGenreChips();filterBks();}
  if(pg==='cart') renderCart();
  if(pg==='dashboard') renderClientDash();
  if(pg==='admin') renderAdmin();
  window.scrollTo(0,0);
};

// ════════════════════════════════════════
//  MODAL HELPERS
// ════════════════════════════════════════
window.openMo  = id => document.getElementById(id).classList.add('open');
window.closeMo = id => document.getElementById(id).classList.remove('open');

// ════════════════════════════════════════
//  HELPERS
// ════════════════════════════════════════
// ══════ GLOBAL CLICK DELEGATION ══════
document.addEventListener('click', e => {
  // Handle data-closenav (mobile nav links)
  const closenav = e.target.closest('[data-closenav]');
  if (closenav) closeMobNav();

  const t = e.target.closest('[data-action]');
  if (!t) return;
  const action = t.dataset.action;
  const arg    = t.dataset.arg || '';
  switch(action){
    case 'goPg':            goPg(arg); break;
    case 'toggleTheme':     toggleTheme(); break;
    case 'toggleMobNav':    toggleMobNav(); break;
    case 'closeMobNav':     closeMobNav(); break;
    case 'closeMo':         closeMo(arg); break;
    case 'doLogout':        doLogout(); break;
    case 'signInGoogle':    signInGoogle(); break;
    case 'doAuth':          doAuth(); break;
    case 'sendReset':       sendReset(); break;
    case 'toggleAuthMode':  toggleAuthMode(); break;
    case 'startCheckout':   window.startCheckout(); break;
    case 'applyPromo':      applyPromo(); break;
    case 'saveProfile':     saveProfile(); break;
    case 'openAddBook':     openAddBook(); break;
    case 'saveBook':        saveBook(); break;
    case 'saveShipping':    saveShipping(); break;
    case 'triggerImgUpload': document.getElementById('img-file-inp').click(); break;
    case 'setRole':         setRole(arg, t); break;
    case 'showDs':          showDs(arg, t); break;
    case 'showAs':          showAs(arg, t); break;
  }
});

window.toast = (msg,icon='✅',dur=3000) => {
  const t=document.getElementById('toast');
  document.getElementById('t-msg').textContent=msg;
  document.getElementById('t-icon').textContent=icon;
  t.classList.add('on');
  clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove('on'),dur);
};

function fmt(n){return (n||0).toLocaleString('ar-EG')+' ج.م';}
function statusAr(s){return{pending_payment:'بانتظار التحويل',processing:'جاري المعالجة',shipped:'تم الشحن',delivered:'تم التوصيل',cancelled:'ملغي'}[s]||'معالجة';}
function noRows(c){return `<tr><td colspan="${c}" style="text-align:center;padding:22px;color:var(--txt3);">لا توجد بيانات بعد</td></tr>`;}
function showErr(id,msg){const e=document.getElementById(id);if(msg)e.textContent=msg;e.classList.add('on');}
function hideErr(id){document.getElementById(id).classList.remove('on');}

function authErrMsg(code){
  const m={
    'auth/user-not-found':'هذا البريد غير مسجل',
    'auth/wrong-password':'كلمة المرور غير صحيحة',
    'auth/email-already-in-use':'هذا البريد مسجل مسبقاً',
    'auth/invalid-email':'صيغة البريد غير صحيحة',
    'auth/weak-password':'كلمة المرور ضعيفة (٦ أحرف على الأقل)',
    'auth/too-many-requests':'محاولات كثيرة — انتظر قليلاً',
    'auth/popup-closed-by-user':'تم إغلاق نافذة Google',
    'auth/invalid-credential':'بيانات غير صحيحة',
  };
  return m[code]||'حدث خطأ: '+code;
}
function googleErrMsg(code){
  if(code==='auth/popup-closed-by-user') return 'تم إغلاق نافذة Google';
  return authErrMsg(code);
}

// ════════════════════════════════════════
//  INIT
// ════════════════════════════════════════
document.querySelectorAll('.mo').forEach(mo=>{
  mo.addEventListener('click',e=>{ if(e.target===mo) mo.classList.remove('open'); });
});
document.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&document.getElementById('pg-auth').classList.contains('on')) doAuth();
});
renderGenreChips();
filterBks();
