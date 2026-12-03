/* ==================================================
   THE REXIFT - Main JavaScript (No Minigame, No Sheets)
   ================================================== */

// ========== KONFIGURASI ==========
const DISCORD_WEBHOOK_URL = ''; // Format: https://discord.com/api/webhooks/xxx/yyy
const SERVER_IP = 'rexift-x.mcsh.gg';

// ========== KATALOG RANK ==========
const RANKS = [
    {
        id: 'vip', name: 'RANK VIP', shortName: 'VIP', price: 'Rp 15.000',
        duration: 'Permanen (Lifetime)', badge: 'Starter Rank', theme: 'emerald', icon: 'fa-star',
        perks: ['Prefix [VIP] Eksklusif', 'Maks 3x /sethome', 'Akses /workbench & /hat', 'Bonus +2.500 Claim Blocks', 'Kit VIP (Iron Armor & Tools)']
    },
    {
        id: 'mvp', name: 'RANK MVP', shortName: 'MVP', price: 'Rp 35.000',
        duration: 'Permanen (Lifetime)', badge: 'Populer', theme: 'sky', icon: 'fa-gem',
        perks: ['Prefix [MVP] Biru', 'Maks 5x /sethome', 'Akses /enderchest Virtual', 'Bonus +7.500 Claim Blocks', 'Kit MVP (Diamond Gear)']
    },
    {
        id: 'elite', name: 'RANK ELITE', shortName: 'ELITE', price: 'Rp 65.000',
        duration: 'Permanen (Lifetime)', badge: 'Pro Fighter', theme: 'red', icon: 'fa-fire',
        perks: ['Prefix [ELITE] Merah', 'Maks 10x /sethome', 'Akses /heal & /feed', 'Bonus +15.000 Claim Blocks', 'Kit ELITE + 2x Mythic Key']
    },
    {
        id: 'rexift', name: 'RANK REXIFT (SULTAN)', shortName: 'REXIFT', price: 'Rp 110.000',
        duration: 'Permanen (Lifetime)', badge: 'Sultan Tier', theme: 'gold', featured: true, icon: 'fa-crown',
        perks: ['Prefix [REXIFT] Emas', 'Akses /fly di Survival!', 'Unlimited /sethome & /repair', 'Bonus +40.000 Claim Blocks', 'Kit Netherite Full + 5x Key']
    }
];

let selectedRank = '', selectedPrice = '', selectedDuration = 'Permanen (Lifetime)';
let toastTimer;

// ========== THEME ==========
function initTheme() {
    let theme = 'dark';
    try {
        const saved = localStorage.getItem('rexift_theme');
        if (saved === 'light' || saved === 'dark') theme = saved;
    } catch (_) {}
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('rexift_theme', next); } catch (_) {}
    updateThemeIcon(next);
    showToast('Tema Diganti', `Mode ${next === 'dark' ? 'gelap' : 'terang'} aktif.`, 'fa-palette');
}

function updateThemeIcon(theme) {
    const iconClass = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    const i1 = document.getElementById('theme-toggle-icon');
    const i2 = document.getElementById('theme-toggle-icon-mob');
    if (i1) i1.className = iconClass;
    if (i2) i2.className = iconClass;
}

// ========== NAVIGASI ==========
function navigateTo(pageKey, updateHash = true) {
    const valid = ['home', 'store', 'guide', 'community'];
    const target = valid.includes(pageKey) ? pageKey : 'home';
    valid.forEach(p => {
        const section = document.getElementById('page-' + p);
        if (section) {
            section.classList.toggle('hidden', p !== target);
            section.classList.toggle('block', p === target);
        }
        const navBtn = document.getElementById('nav-' + p);
        if (navBtn) navBtn.className = (p === target)
            ? 'nav-btn px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 bg-rexift-gold text-rexift-black shadow-lg shadow-rexift-gold/20'
            : 'nav-btn px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-300 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2';
        const mobBtn = document.getElementById('mob-nav-' + p);
        if (mobBtn) mobBtn.className = (p === target)
            ? 'w-full text-left px-4 py-3 rounded-xl text-sm font-bold bg-rexift-gold text-rexift-black flex items-center gap-3'
            : 'w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-gray-300 hover:bg-white/5 flex items-center gap-3';
    });
    if (updateHash && window.location.hash !== '#' + target) {
        try { window.history.replaceState(null, '', '#' + target); } catch (_) { window.location.hash = target; }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('mobile-menu-icon');
    if (!menu || !icon) return;
    const isHidden = menu.classList.contains('hidden');
    menu.classList.toggle('hidden', !isHidden);
    icon.classList.toggle('fa-bars', !isHidden);
    icon.classList.toggle('fa-xmark', isHidden);
}

// ========== CLIPBOARD & TOAST ==========
function copyToClipboard(text) {
    const t = document.createElement('textarea');
    t.value = text;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    t.setSelectionRange(0, 99999);
    try { document.execCommand('copy'); } catch (_) {
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).catch(() => {});
    }
    document.body.removeChild(t);
}

function showToast(title, desc, iconClass = 'fa-check') {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    document.getElementById('toast-title').textContent = title;
    document.getElementById('toast-desc').textContent = desc;
    document.getElementById('toast-icon').className = `fa-solid ${iconClass} text-lg`;
    toast.classList.remove('translate-y-28', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove('translate-y-0', 'opacity-100');
        toast.classList.add('translate-y-28', 'opacity-0');
    }, 4200);
}

function copyServerIP() {
    copyToClipboard(SERVER_IP);
    showToast('IP Server Disalin!', `Tempel ${SERVER_IP} di Minecraft.`, 'fa-check');
}

function copyCommand(cmd) {
    copyToClipboard(cmd);
    showToast('Perintah Disalin!', `Tempel ${cmd} di chat game.`, 'fa-terminal');
}

// ========== SERVER STATUS ==========
async function fetchServerStatus() {
    const navDot = document.getElementById('nav-status-dot');
    const navCount = document.getElementById('nav-player-count');
    const heroStatus = document.getElementById('hero-status-text');
    const heroPlayers = document.getElementById('hero-players-text');
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

    try {
        const res = await fetch(`https://api.mcsrvstat.us/2/${encodeURIComponent(SERVER_IP)}`, { signal: controller?.signal });
        if (timeoutId) clearTimeout(timeoutId);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data?.online) {
            const on = data.players?.online || 0;
            const max = data.players?.max || 100;
            if (navDot) navDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse';
            if (navCount) navCount.textContent = `${on}/${max} Online`;
            if (heroStatus) { heroStatus.textContent = 'SERVER ONLINE'; heroStatus.className = 'text-xs sm:text-sm font-extrabold text-emerald-400'; }
            if (heroPlayers) heroPlayers.textContent = `${on}/${max} Pemain Aktif`;
        } else throw new Error();
    } catch (_) {
        if (timeoutId) clearTimeout(timeoutId);
        if (navDot) navDot.className = 'w-2.5 h-2.5 rounded-full bg-amber-400';
        if (navCount) navCount.textContent = SERVER_IP;
        if (heroStatus) { heroStatus.textContent = 'SERVER READY'; heroStatus.className = 'text-xs sm:text-sm font-extrabold text-rexift-gold'; }
        if (heroPlayers) heroPlayers.textContent = `Hubungkan ke ${SERVER_IP}`;
    }
}

// ========== VOTE TRACKER ==========
function getDateKey(offset = 0) {
    const d = new Date(Date.now() + offset * 86400000);
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

function loadVoteState() {
    const today = getDateKey(0);
    try {
        const raw = localStorage.getItem('rexift_vote_v2');
        const state = raw ? JSON.parse(raw) : { date: today, slots: [], streak: 0, lastStreakDate: '' };
        if (state.date !== today) { state.date = today; state.slots = []; }
        return state;
    } catch (_) { return { date: today, slots: [], streak: 0, lastStreakDate: '' }; }
}

function renderVoteUI() {
    const state = loadVoteState();
    const badge = document.getElementById('vote-streak-badge');
    if (badge) badge.innerHTML = `<i class="fa-solid fa-fire mr-1"></i> Streak: ${state.streak || 0} Hari`;
    for (let i = 0; i < 4; i++) {
        const statusEl = document.getElementById('vote-status-' + i);
        const btnEl = document.getElementById('vote-slot-' + i);
        const voted = Array.isArray(state.slots) && state.slots.includes(i);
        if (statusEl && btnEl) {
            if (voted) {
                statusEl.textContent = 'Sudah Vote';
                statusEl.className = 'text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30';
                btnEl.classList.add('border-emerald-500/35');
            } else {
                statusEl.textContent = 'Vote';
                statusEl.className = 'text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/5 text-gray-300';
                btnEl.classList.remove('border-emerald-500/35');
            }
        }
    }
}

function claimVoteSlot(index, siteName, rewardText) {
    const state = loadVoteState();
    const today = getDateKey(0);
    const yesterday = getDateKey(-1);
    if (!state.slots.includes(index)) {
        state.slots.push(index);
        if (state.lastStreakDate !== today) {
            state.streak = (state.lastStreakDate === yesterday) ? (state.streak || 0) + 1 : 1;
            state.lastStreakDate = today;
        }
        try { localStorage.setItem('rexift_vote_v2', JSON.stringify(state)); } catch (_) {}
    }
    renderVoteUI();
    copyToClipboard('/vote');
    showToast(`${siteName} Tercatat!`, `Reward: ${rewardText}. /vote disalin!`, 'fa-key');
}

// ========== RANK CARDS ==========
function getThemeStyles(theme, featured) {
    const map = {
        emerald: { border: 'border-emerald-500/35', badge: 'bg-emerald-500/20 text-emerald-400', icon: 'text-emerald-400', price: 'text-emerald-400', check: 'text-emerald-400', btn: 'bg-emerald-600 hover:bg-emerald-500 text-white' },
        sky: { border: 'border-sky-500/40', badge: 'bg-sky-500/20 text-sky-400', icon: 'text-sky-400', price: 'text-sky-400', check: 'text-sky-400', btn: 'bg-sky-600 hover:bg-sky-500 text-white' },
        red: { border: 'border-rexift-red/60', badge: 'bg-rexift-red/30 text-red-400', icon: 'text-red-400', price: 'text-red-400', check: 'text-red-400', btn: 'bg-rexift-red hover:bg-red-600 text-white' },
        gold: { border: 'border-2 border-rexift-gold gold-glow', badge: 'bg-rexift-gold/20 text-rexift-gold', icon: 'text-rexift-gold', price: 'text-white', check: 'text-rexift-gold', btn: 'bg-gradient-to-r from-rexift-gold to-amber-500 hover:from-yellow-300 hover:to-rexift-gold text-rexift-black font-extrabold shadow-lg shadow-rexift-gold/25' }
    };
    const base = map[theme] || map.emerald;
    if (featured && theme !== 'gold') base.border = 'border-2 border-rexift-gold';
    return base;
}

function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderRankCards() {
    const grid = document.getElementById('rank-cards-grid');
    if (!grid) return;
    grid.innerHTML = RANKS.map(rank => {
        const isSultan = rank.theme === 'gold' || rank.featured;
        const st = getThemeStyles(rank.theme, rank.featured);
        const cardBg = isSultan ? 'bg-gradient-to-b from-rexift-navy to-rexift-card' : 'bg-rexift-card';
        const ribbon = isSultan ? `<div class="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-rexift-gold text-rexift-black text-[11px] font-black uppercase tracking-wider shadow">BEST VALUE</div>` : '';
        const perks = (rank.perks || []).map(p => `<li class="flex items-start gap-2.5"><i class="fa-solid fa-check ${st.check} text-xs mt-1 shrink-0"></i><span>${escapeHtml(p)}</span></li>`).join('');
        return `
            <div class="${cardBg} border ${st.border} rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1.5 transition-all shadow-xl relative">
                ${ribbon}
                <div>
                    <div class="flex items-center justify-between mb-4 ${isSultan ? 'mt-1' : ''}">
                        <span class="px-3 py-1 rounded-lg ${st.badge} text-xs font-extrabold uppercase">${escapeHtml(rank.badge || 'RANK')}</span>
                        <i class="fa-solid ${escapeHtml(rank.icon || 'fa-crown')} ${st.icon} text-xl"></i>
                    </div>
                    <h3 class="font-display font-black text-2xl ${isSultan ? 'text-rexift-gold' : 'text-white'}">${escapeHtml(rank.shortName || rank.name)}</h3>
                    <p class="text-2xl font-black ${st.price} mt-2 mb-5">${escapeHtml(rank.price)} <span class="text-xs font-normal text-gray-400">/ permanen</span></p>
                    <ul class="space-y-2.5 text-sm text-gray-300 mb-6">${perks}</ul>
                </div>
                <button onclick="openRankModal('${escapeHtml(rank.name)}','${escapeHtml(rank.price)}','${escapeHtml(rank.duration || 'Permanen')}','Checkout Rank Store')" class="w-full py-3.5 rounded-xl ${st.btn} font-bold text-sm transition-all">Beli ${escapeHtml(rank.shortName || rank.name)}</button>
            </div>
        `;
    }).join('');
}

// ========== WEBHOOK ==========
function getActiveWebhookUrl() {
    try {
        const saved = localStorage.getItem('rexift_webhook_url');
        if (saved && saved.startsWith('https://discord.com/api/webhooks/')) return saved;
    } catch (_) {}
    return (DISCORD_WEBHOOK_URL || '').trim();
}

function saveWebhookUrl(inputId) {
    const input = document.getElementById(inputId);
    const val = input ? input.value.trim() : '';
    if (!val) {
        try { localStorage.removeItem('rexift_webhook_url'); } catch (_) {}
        updateWebhookStatus();
        showToast('Webhook Direset', 'Notifikasi Discord dinonaktifkan.', 'fa-rotate-left');
        return;
    }
    if (!val.startsWith('https://discord.com/api/webhooks/')) {
        showToast('URL Salah', 'Harus diawali https://discord.com/api/webhooks/', 'fa-triangle-exclamation');
        return;
    }
    try { localStorage.setItem('rexift_webhook_url', val); } catch (_) {}
    updateWebhookStatus();
    showToast('Webhook Tersimpan!', 'Order akan otomatis dicatat ke Discord.', 'fa-brands fa-discord');
}

function updateWebhookStatus() {
    const url = getActiveWebhookUrl();
    const statusEl = document.getElementById('webhook-status-text');
    const input = document.getElementById('webhook-url-input');
    if (input && !input.value && url) input.value = url;
    if (statusEl) {
        if (url) {
            statusEl.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-400 mr-1"></i>Terhubung';
        } else {
            statusEl.innerHTML = '<i class="fa-solid fa-circle-xmark text-amber-400 mr-1"></i>Belum dikonfigurasi';
        }
    }
}

async function sendToDiscordWebhook(embedData) {
    const url = getActiveWebhookUrl();
    if (!url) return false;
    try {
        await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(embedData)
        });
        return true;
    } catch (_) { return false; }
}

async function testWebhook() {
    const url = getActiveWebhookUrl();
    if (!url) {
        showToast('Webhook Kosong', 'Simpan URL webhook terlebih dahulu.', 'fa-triangle-exclamation');
        return;
    }
    const ok = await sendToDiscordWebhook({
        username: 'The Rexift Store',
        avatar_url: 'https://i.ibb.co.com/ZpynSKG1/IMG-20261105-WA0227.jpg',
        embeds: [{
            title: '✅ Test Webhook Berhasil',
            description: 'Koneksi antara website dan Discord sudah aktif!',
            color: 0x10b981,
            footer: { text: 'The Rexift Store' },
            timestamp: new Date().toISOString()
        }]
    });
    if (ok) showToast('Test Terkirim!', 'Cek channel Discord kamu.', 'fa-check');
    else showToast('Test Gagal', 'Periksa kembali URL webhook.', 'fa-triangle-exclamation');
}

// ========== MODAL CHECKOUT ==========
function buildOrderMessage() {
    const user = (document.getElementById('buyer-username')?.value || '').trim() || '<Username_MC>';
    const platform = document.getElementById('buyer-platform')?.value || 'Java Edition (PC)';
    const payment = document.getElementById('buyer-payment')?.value || 'QRIS';
    const note = (document.getElementById('buyer-note')?.value || '').trim();
    let msg = `Halo Admin The Rexift! Saya ingin membeli paket:\n`;
    msg += `• Username MC: ${user}\n• Platform: ${platform}\n• Paket: ${selectedRank}\n• Harga: ${selectedPrice}\n• Metode Bayar: ${payment}`;
    if (note) msg += `\n• Catatan: ${note}`;
    msg += `\nMohon info nomor tujuan pembayaran. Terima kasih!`;
    return msg;
}

function updateOrderPreview() {
    const el = document.getElementById('order-live-preview');
    if (el) el.textContent = buildOrderMessage();
}

function openRankModal(rankName, rankPrice, duration = 'Permanen (Lifetime)', category = 'Checkout Rank Store') {
    selectedRank = rankName;
    selectedPrice = rankPrice;
    selectedDuration = duration;
    document.getElementById('modal-item-category').textContent = category;
    document.getElementById('modal-rank-name').textContent = rankName;
    document.getElementById('modal-rank-price').textContent = rankPrice;
    document.getElementById('modal-rank-duration').textContent = duration;
    const buyerInput = document.getElementById('buyer-username');
    if (buyerInput && !buyerInput.value) {
        try { const s = localStorage.getItem('rexift_last_username'); if (s) buyerInput.value = s; } catch (_) {}
    }
    updateOrderPreview();
    const modal = document.getElementById('rank-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeRankModal() {
    const modal = document.getElementById('rank-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function openWebhookModal() {
    updateWebhookStatus();
    const modal = document.getElementById('webhook-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeWebhookModal() {
    const modal = document.getElementById('webhook-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function handleBackdropClick(event, modalId, closeFn) {
    if (event.target.id === modalId) closeFn();
}

function copyCurrentOrderOnly() {
    copyToClipboard(buildOrderMessage());
    showToast('Format Order Disalin!', 'Siap untuk referensi.', 'fa-check');
}

// ========== ORDER HISTORY ==========
function saveOrderToHistory(entry) {
    try {
        const raw = localStorage.getItem('rexift_order_history');
        const list = raw ? JSON.parse(raw) : [];
        list.unshift(entry);
        localStorage.setItem('rexift_order_history', JSON.stringify(list.slice(0, 8)));
    } catch (_) {}
    renderOrderHistory();
}

function clearOrderHistory() {
    try { localStorage.removeItem('rexift_order_history'); } catch (_) {}
    renderOrderHistory();
    showToast('Riwayat Dibersihkan', 'Pesanan lokal dikosongkan.', 'fa-trash-can');
}

function renderOrderHistory() {
    const container = document.getElementById('order-history-list');
    if (!container) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem('rexift_order_history') || '[]'); } catch (_) {}
    if (!Array.isArray(list) || !list.length) {
        container.innerHTML = `<p class="text-xs sm:text-sm text-gray-400">Belum ada pesanan tercatat. Pilih paket rank di atas.</p>`;
        return;
    }
    container.innerHTML = list.map((item, i) => `
        <div class="p-4 rounded-2xl bg-rexift-black/80 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
                <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-white text-sm">${escapeHtml(item.rank)}</span>
                    <span class="px-2 py-0.5 rounded bg-rexift-gold/15 text-rexift-gold text-xs font-extrabold">${escapeHtml(item.price)}</span>
                    <span class="text-[11px] text-gray-500">${escapeHtml(item.time)}</span>
                </div>
                <p class="text-xs text-gray-400 mt-1">Username: <span class="text-gray-200 font-semibold">${escapeHtml(item.username)}</span> • ${escapeHtml(item.payment)}</p>
            </div>
            <button onclick="copyHistoryOrder(${i})" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-gray-200 text-xs font-bold shrink-0"><i class="fa-regular fa-copy mr-1"></i>Salin</button>
        </div>
    `).join('');
}

function copyHistoryOrder(i) {
    try {
        const list = JSON.parse(localStorage.getItem('rexift_order_history') || '[]');
        if (list[i]?.text) {
            copyToClipboard(list[i].text);
            showToast('Order Disalin!', 'Siap untuk referensi.', 'fa-check');
        }
    } catch (_) {}
}

// ========== PROCESS ORDER (Kirim ke Webhook saja) ==========
async function processOrder() {
    const username = document.getElementById('buyer-username').value.trim();
    const mcPlatform = document.getElementById('buyer-platform').value;
    const payment = document.getElementById('buyer-payment').value;
    const note = document.getElementById('buyer-note').value.trim();

    if (!username) {
        showToast('Username Kosong!', 'Masukkan username Minecraft dulu.', 'fa-triangle-exclamation');
        document.getElementById('buyer-username').focus();
        return;
    }

    const webhookUrl = getActiveWebhookUrl();
    if (!webhookUrl) {
        showToast('Webhook Belum Diset', 'Buka Setup Webhook di halaman Store dulu.', 'fa-triangle-exclamation');
        closeRankModal();
        openWebhookModal();
        return;
    }

    try { localStorage.setItem('rexift_last_username', username); } catch (_) {}

    const orderText = buildOrderMessage();
    const nowStr = new Date().toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });

    // Kirim ke Discord Webhook
    const ok = await sendToDiscordWebhook({
        username: 'The Rexift Store',
        avatar_url: 'https://i.ibb.co.com/ZpynSKG1/IMG-20261105-WA0227.jpg',
        embeds: [{
            title: '🛒 Order Baru - The Rexift Store',
            color: 0xf5b935,
            fields: [
                { name: '👤 Username MC', value: username, inline: true },
                { name: '🎮 Platform', value: mcPlatform, inline: true },
                { name: '📦 Paket', value: selectedRank, inline: true },
                { name: '💰 Harga', value: selectedPrice, inline: true },
                { name: '💳 Metode', value: payment, inline: true },
                { name: '⏳ Durasi', value: selectedDuration, inline: true },
                { name: '📝 Catatan', value: note || '-', inline: false }
            ],
            footer: { text: 'Order otomatis • ' + nowStr },
            timestamp: new Date().toISOString()
        }]
    });

    if (ok) {
        saveOrderToHistory({ username, rank: selectedRank, price: selectedPrice, payment, text: orderText, time: nowStr });
        closeRankModal();
        showToast('Pesanan Terkirim!', 'Order kamu tercatat di Discord. Admin akan menghubungi segera.', 'fa-check');
        // Reset form catatan
        document.getElementById('buyer-note').value = '';
    } else {
        showToast('Gagal Kirim', 'Periksa koneksi internet atau URL webhook.', 'fa-triangle-exclamation');
    }
}

// ========== FAQ ==========
function toggleFaq(id) {
    const ans = document.getElementById('faq-ans-' + id);
    const icon = document.getElementById('faq-icon-' + id);
    if (!ans || !icon) return;
    const hidden = ans.classList.contains('hidden');
    ans.classList.toggle('hidden', !hidden);
    icon.style.transform = hidden ? 'rotate(180deg)' : '';
}

// ========== SUPPORT FORM (Kirim ke Webhook) ==========
async function submitSupportForm() {
    const user = document.getElementById('support-user').value.trim();
    const type = document.getElementById('support-type').value;
    const msg = document.getElementById('support-msg').value.trim();

    if (!user || !msg) {
        showToast('Data Belum Lengkap', 'Isi username & detail laporan.', 'fa-triangle-exclamation');
        return;
    }

    const webhookUrl = getActiveWebhookUrl();
    if (!webhookUrl) {
        showToast('Webhook Belum Diset', 'Buka Setup Webhook di halaman Store dulu.', 'fa-triangle-exclamation');
        return;
    }

    const colorMap = { 'Bug': 0xef4444, 'Cheater': 0xef4444, 'Staff': 0xf5b935, 'Ban': 0xef4444, 'Saran': 0x3b82f6 };
    let color = 0x3b82f6;
    for (const k in colorMap) if (type.includes(k)) { color = colorMap[k]; break; }

    const ok = await sendToDiscordWebhook({
        username: 'The Rexift Report',
        avatar_url: 'https://i.ibb.co.com/ZpynSKG1/IMG-20261105-WA0227.jpg',
        embeds: [{
            title: '📩 Laporan Baru - The Rexift',
            color,
            fields: [
                { name: '👤 Username', value: user, inline: true },
                { name: '📋 Kategori', value: type, inline: true },
                { name: '📝 Detail', value: msg.substring(0, 1000), inline: false }
            ],
            footer: { text: 'The Rexift Report System' },
            timestamp: new Date().toISOString()
        }]
    });

    if (ok) {
        document.getElementById('support-user').value = '';
        document.getElementById('support-msg').value = '';
        showToast('Laporan Terkirim!', 'Tim akan menindaklanjuti segera.', 'fa-check');
    } else {
        showToast('Gagal Kirim', 'Periksa koneksi atau URL webhook.', 'fa-triangle-exclamation');
    }
}

// ========== INIT ==========
function handleHashRouting() {
    const hash = window.location.hash.replace('#', '');
    if (['home', 'store', 'guide', 'community'].includes(hash)) navigateTo(hash, false);
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    handleHashRouting();
    renderRankCards();
    renderVoteUI();
    renderOrderHistory();
    updateWebhookStatus();
    fetchServerStatus();
    setInterval(fetchServerStatus, 60000);

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeRankModal();
            closeWebhookModal();
        }
    });
});

window.addEventListener('hashchange', handleHashRouting);