/* =====================================================================
   KOVRA STUDIO — INTERACTIVE MOTION & TELEGRAM BRIEF COMPOSER
   Replace TELEGRAM_USERNAME below with your real Telegram @username.
   ===================================================================== */

const STUDIO = {
    telegramUsername: 'fayzulloh_ilhomov', // <-- Your Telegram username (without @)
};

const CASE_STUDIES = {
    apex: {
        tag: 'Case Study • Brand & Showroom (2026)',
        title: 'Apex Automotive',
        summary: 'Editorial digital showroom built to convert automotive enthusiasts into scheduled test-drive bookings.',
        problem: 'An outdated template website felt slow on mobile and buried key vehicle specs and booking actions.',
        solution: 'Designed a calm, Swiss-inspired showroom with instant filtering, crisp specs, and a frictionless booking flow.',
        stats: [
            { v: '+210%', l: 'Test-Drive Leads' },
            { v: '0.8s', l: 'First Paint (LCP)' },
            { v: '99/100', l: 'Lighthouse Score' },
        ],
        stack: ['Editorial UI', 'Responsive Grid', 'Motion', 'Booking UX'],
    },
    atelier: {
        tag: 'Case Study • E-Commerce (2026)',
        title: 'Nordik Home Goods',
        summary: 'Minimalist online store designed around clean photography, clarity, and rapid mobile checkout.',
        problem: 'Shoppers dropped off during checkout due to cluttered product pages and sluggish asset loading.',
        solution: 'Rebuilt the storefront with uncluttered typography, thumb-friendly navigation, and instant cart feedback.',
        stats: [
            { v: '+72%', l: 'Checkout Rate' },
            { v: '14s', l: 'Avg. Order Time' },
            { v: '98/100', l: 'Mobile Speed' },
        ],
        stack: ['E-Commerce', 'Cart Architecture', 'Performance', 'Mobile UX'],
    },
    shajara: {
        tag: 'Case Study • Web Application (2025)',
        title: 'Shajara Platform',
        summary: 'Interactive archival application for browsing and searching multi-generation family records.',
        problem: 'Static files and spreadsheets made exploring large family histories confusing and slow.',
        solution: 'Engineered a clean, responsive web app with instant client-side search and clear relationship views.',
        stats: [
            { v: '1,200+', l: 'Active Profiles' },
            { v: '100/100', l: 'Technical SEO' },
            { v: '0ms', l: 'Search Lag' },
        ],
        stack: ['Web App', 'JavaScript', 'Data UI', 'Search'],
    },
    velvet: {
        tag: 'Case Study • Product Launch (2025)',
        title: 'Meridian FinTech',
        summary: 'High-trust launch site pairing disciplined typography with clear enterprise conversion paths.',
        problem: 'Visitors struggled to grasp the product value quickly, leading to low demo inquiry rates.',
        solution: 'Crafted a sharp positioning hierarchy, clean metric visualizations, and purposeful motion cues.',
        stats: [
            { v: '3.1×', l: 'Qualified Inquiries' },
            { v: '0.9s', l: 'Page Load' },
            { v: '+48%', l: 'Time on Page' },
        ],
        stack: ['Brand Site', 'Typography', 'Analytics', 'Conversion'],
    },
};

// -------------------- Header scroll & reading line --------------------
const siteHeader = document.getElementById('siteHeader');
const scrollLine = document.getElementById('scrollLine');

function onScroll() {
    const y = window.scrollY;
    siteHeader.classList.toggle('scrolled', y > 16);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollLine.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// -------------------- Mobile nav --------------------
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

burgerBtn.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
        mainNav.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
    });
});

// -------------------- Scroll reveals & workflow trigger --------------------
const revealEls = document.querySelectorAll('.reveal');
const workflowCard = document.getElementById('workflowCard');
const wfStatus = document.getElementById('wfStatus');

if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('in');
            if (entry.target === workflowCard) {
                workflowCard.classList.add('run');
                wfStatus.textContent = 'Running…';
                setTimeout(() => {
                    wfStatus.textContent = 'Completed';
                    wfStatus.classList.add('done');
                }, 1400);
            }
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.14 });

    revealEls.forEach((el) => io.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add('in'));
    workflowCard.classList.add('run');
}

// -------------------- Interactive Draggable Toolbar (vercel-previews inspired) --------------------
const arena = document.getElementById('toolbarArena');
const toolbar = document.getElementById('studioToolbar');
const tags = arena.querySelectorAll('.float-tag');
const tbButtons = toolbar.querySelectorAll('.tb-btn');

tbButtons.forEach((btn) => {
    const key = btn.dataset.tag;
    const color = btn.dataset.color || '#111111';

    btn.addEventListener('mouseenter', () => {
        arena.classList.add('has-focus');
        tags.forEach((tag) => {
            const match = tag.dataset.tag === key;
            tag.classList.toggle('active', match);
            tag.style.background = match ? color : '';
        });
    });

    btn.addEventListener('mouseleave', () => {
        arena.classList.remove('has-focus');
        tags.forEach((tag) => {
            tag.classList.remove('active');
            tag.style.background = '';
        });
    });
});

// Pointer drag with smooth spring return
let dragging = false;
let startX = 0;
let startY = 0;

toolbar.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.tb-btn')) return; // Keep hover/click crisp on buttons
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    toolbar.classList.add('dragging');
    arena.classList.add('is-dragging');
    toolbar.setPointerCapture(e.pointerId);
});

toolbar.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = Math.max(-180, Math.min(180, e.clientX - startX));
    const dy = Math.max(-75, Math.min(75, e.clientY - startY));
    toolbar.style.transform = `translate(${dx}px, ${dy}px)`;
});

function releaseToolbar() {
    if (!dragging) return;
    dragging = false;
    toolbar.classList.remove('dragging');
    arena.classList.remove('is-dragging');
    toolbar.style.transform = 'translate(0px, 0px)';
}
toolbar.addEventListener('pointerup', releaseToolbar);
toolbar.addEventListener('pointercancel', releaseToolbar);

// -------------------- Spring Performance Speedometer (turborepo-gauge inspired) --------------------
const gaugeCard = document.getElementById('gaugeCard');
const gaugeNeedle = document.getElementById('gaugeNeedle');
const gaugeValue = document.getElementById('gaugeValue');

let needleAngle = 52;   // Resting angle (degrees)
let needleVel = 0;
let needleTarget = 52;
let springRaf = null;

function stepGaugeSpring() {
    const stiffness = 0.085;
    const damping = 0.78;
    const force = (needleTarget - needleAngle) * stiffness;
    needleVel = (needleVel + force) * damping;
    needleAngle += needleVel;

    gaugeNeedle.setAttribute('transform', `rotate(${needleAngle.toFixed(2)} 120 122)`);
    const score = Math.round(92 + ((needleAngle - 52) / (86 - 52)) * 8);
    gaugeValue.textContent = String(Math.max(88, Math.min(100, score)));

    if (Math.abs(needleTarget - needleAngle) > 0.08 || Math.abs(needleVel) > 0.08) {
        springRaf = requestAnimationFrame(stepGaugeSpring);
    } else {
        springRaf = null;
    }
}

function setGaugeTarget(angle) {
    needleTarget = angle;
    if (!springRaf) springRaf = requestAnimationFrame(stepGaugeSpring);
}

gaugeCard.addEventListener('mouseenter', () => setGaugeTarget(86));
gaugeCard.addEventListener('mouseleave', () => setGaugeTarget(52));

// -------------------- Case study filtering & modal --------------------
const filterBtns = document.querySelectorAll('.fp');
const workCards = document.querySelectorAll('.work-card');

filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        workCards.forEach((card) => {
            card.classList.toggle('hidden', f !== 'all' && card.dataset.cat !== f);
        });
    });
});

const modal = document.getElementById('caseModal');
const csClose = document.getElementById('csClose');
const csCta = document.getElementById('csCta');

function openCase(id) {
    const d = CASE_STUDIES[id];
    if (!d) return;
    document.getElementById('csTag').textContent = d.tag;
    document.getElementById('csTitle').textContent = d.title;
    document.getElementById('csSummary').textContent = d.summary;
    document.getElementById('csProblem').textContent = d.problem;
    document.getElementById('csSolution').textContent = d.solution;
    document.getElementById('csStats').innerHTML = d.stats
        .map((s) => `<div class="modal-stat"><strong>${s.v}</strong><span>${s.l}</span></div>`)
        .join('');
    document.getElementById('csStack').innerHTML = d.stack.map((t) => `<span>${t}</span>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeCase() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

workCards.forEach((card) => card.addEventListener('click', () => openCase(card.dataset.id)));
csClose.addEventListener('click', closeCase);
csCta.addEventListener('click', closeCase);
modal.addEventListener('click', (e) => { if (e.target === modal) closeCase(); });
window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeCase(); });

// -------------------- Telegram Direct Brief Composer --------------------
const cleanHandle = STUDIO.telegramUsername.replace(/^@/, '');
const tgDirectLink = document.getElementById('tgDirectLink');
const tgHandleText = document.getElementById('tgHandleText');
const tgSendBtn = document.getElementById('tgSendBtn');
const tgName = document.getElementById('tgName');
const tgBrief = document.getElementById('tgBrief');
const tgPreview = document.getElementById('tgPreview');
const typeChips = document.querySelectorAll('.tc');
const copyTgBtn = document.getElementById('copyTgBtn');
const copyBriefBtn = document.getElementById('copyBriefBtn');

let selectedType = 'Business Website';

tgHandleText.textContent = `@${cleanHandle}`;
tgDirectLink.href = `https://t.me/${cleanHandle}`;

function buildTelegramMessage() {
    const name = tgName.value.trim();
    const details = tgBrief.value.trim();
    const greeting = name ? `Hi! I'm ${name}.` : 'Hi!';
    const body = details
        ? `\nProject details: ${details}`
        : '\nI would like to discuss my goals, timeline, and a quote.';
    return `${greeting} I'd like to build a ${selectedType}.${body}`;
}

function updateTelegramComposer() {
    const msg = buildTelegramMessage();
    tgPreview.textContent = msg;
    tgSendBtn.href = `https://t.me/${cleanHandle}?text=${encodeURIComponent(msg)}`;
}

typeChips.forEach((chip) => {
    chip.addEventListener('click', () => {
        selectedType = chip.dataset.type;
        typeChips.forEach((c) => c.classList.toggle('active', c === chip));
        updateTelegramComposer();
    });
});

tgName.addEventListener('input', updateTelegramComposer);
tgBrief.addEventListener('input', updateTelegramComposer);
updateTelegramComposer();

// Pricing buttons -> jump to Telegram composer pre-filled with that package
document.querySelectorAll('.pick-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
        const label = btn.dataset.project;
        selectedType = label;
        typeChips.forEach((c) => c.classList.remove('active'));
        updateTelegramComposer();
        document.getElementById('telegram').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => tgName.focus(), 450);
    });
});

async function copyText(text, button, resetLabel) {
    try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied!';
    } catch {
        button.textContent = 'Select & copy';
    }
    setTimeout(() => { button.textContent = resetLabel; }, 1800);
}

copyTgBtn.addEventListener('click', () => copyText(`@${cleanHandle}`, copyTgBtn, 'Copy @handle'));
copyBriefBtn.addEventListener('click', () => copyText(buildTelegramMessage(), copyBriefBtn, 'Copy message text'));

// -------------------- FAQ accordion --------------------
document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
        const open = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach((other) => {
            other.classList.remove('open');
            other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
            other.querySelector('.faq-a').style.maxHeight = null;
        });
        if (!open) {
            item.classList.add('open');
            q.setAttribute('aria-expanded', 'true');
            a.style.maxHeight = `${a.scrollHeight}px`;
        }
    });
});

// -------------------- Year --------------------
document.getElementById('year').textContent = new Date().getFullYear();
