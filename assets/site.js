const NAV_LINKS = [
    { id: 'collection', label: 'Collection' },
    { id: 'features', label: 'Features' },
    { id: 'technology', label: 'Technology' },
    { id: 'about', label: 'About' }
];

const COLLECTION = [
    { name: 'Midnight Black', model: 'Aether Pro', labelClass: 'text-gray-400', specs: ['Ultra-thin 12.8mm', '18hr Battery'], overlay: true },
    { name: 'Lunar Silver', model: 'Aether Pro', labelClass: 'text-gray-400', imageClass: 'grayscale-[0.3]' },
    { name: 'Solar Gold', model: 'Aether Pro', labelClass: 'text-amber-300', imageStyle: 'filter: sepia(0.4) hue-rotate(30deg);' },
    { name: 'Astral Blue', model: 'Aether Pro', labelClass: 'text-blue-300', imageStyle: 'filter: hue-rotate(210deg) saturate(1.2);' }
];

const FEATURES = [
    { icon: '🪶', title: 'Ultra-Thin Design', copy: '12.8mm chassis crafted from aerospace-grade aluminum.' },
    { icon: '🔋', title: 'All-Day Battery', copy: 'Up to 20 hours of continuous use.' },
    { icon: '⚡', title: 'Peak Performance', copy: 'Next-gen silicon for effortless multitasking.' },
    { icon: '💎', title: 'Premium Craftsmanship', copy: 'Meticulous attention to every detail.' }
];

const COLLECTION_IMAGE = 'collection-laptops.png';

function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function renderList(containerId, items, template) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = items.map(template).join('');
}

function navLinkTemplate({ id, label }) {
    return `<a href="#${id}" class="hover:text-[#C5B5A3] transition-colors">${label}</a>`;
}

function collectionCardTemplate(item) {
    const imageClass = ['w-full h-auto transition-all group-hover:scale-110 duration-700', item.imageClass].filter(Boolean).join(' ');
    const imageStyle = item.imageStyle ? ` style="${item.imageStyle}"` : '';
    const overlay = item.overlay
        ? '<div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>'
        : '';
    const specs = (item.specs ?? []).map((spec) => `<div>${spec}</div>`).join('');
    const specsBlock = specs ? `<div class="mt-6 grid grid-cols-2 gap-4 text-sm">${specs}</div>` : '';

    return `
        <div class="group relative bg-zinc-950 rounded-3xl overflow-hidden">
            <div class="h-80 flex items-center justify-center p-8 bg-[#111] relative">
                <img src="${COLLECTION_IMAGE}" alt="${item.name}" class="${imageClass}"${imageStyle}>
                ${overlay}
            </div>
            <div class="p-8">
                <div class="text-sm ${item.labelClass}">${item.name.toUpperCase()}</div>
                <div class="text-2xl mt-1">${item.model}</div>
                ${specsBlock}
            </div>
        </div>`;
}

function featureCardTemplate({ icon, title, copy }) {
    return `
        <div class="feature-card p-8 border border-white/10 rounded-3xl hover:border-white/30 transition-all group">
            <div class="w-12 h-12 flex items-center justify-center bg-white/10 rounded-2xl mb-8 group-hover:rotate-12 transition-transform">
                ${icon}
            </div>
            <h3 class="text-2xl font-semibold mb-3">${title}</h3>
            <p class="text-gray-400">${copy}</p>
        </div>`;
}

function createStars(containerId, count = 300) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 3 + 1;
        star.className = 'star';
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `-${Math.random() * 4}s`;
        fragment.appendChild(star);
    }
    container.appendChild(fragment);
}

function fadeUp(target, { y = 60, duration = 1, delay = 0, ...rest } = {}) {
    return gsap.from(target, { opacity: 0, y, duration, delay, ...rest });
}

function revealOnScroll(target, { start = 'top 85%', trigger, ...vars } = {}) {
    return fadeUp(target, { ...vars, scrollTrigger: { trigger: trigger ?? target, start } });
}

function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('#navbar', {
        backgroundColor: 'rgba(10,10,10,0.95)',
        backdropFilter: 'blur(12px)',
        scrollTrigger: { trigger: 'body', start: 'top top', end: 'top+=300', scrub: true }
    });

    const heroReveals = [
        { target: '#logo-symbol', y: 50, duration: 1.2, delay: 0.5 },
        { target: '#brand-name', y: 80, duration: 1.4, delay: 0.8 },
        { target: '#tagline', y: 60, duration: 1, delay: 1.2 },
        { target: '#subtag', y: 0, duration: 1, delay: 1.5 }
    ];
    heroReveals.forEach(({ target, ...vars }) => fadeUp(target, vars));

    gsap.to('#hero-laptop', { y: -30, rotation: 8, duration: 8, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    revealOnScroll('#collection-grid > div', { y: 100, stagger: 0.15, duration: 1, start: 'top 70%', trigger: '#collection' });

    gsap.utils.toArray('.feature-card').forEach((card, i) => {
        revealOnScroll(card, { duration: 0.8, delay: i * 0.1 });
    });
}

window.addEventListener('load', () => {
    renderList('nav-links', NAV_LINKS, navLinkTemplate);
    renderList('collection-grid', COLLECTION, collectionCardTemplate);
    renderList('features-grid', FEATURES, featureCardTemplate);
    createStars('stars');
    initAnimations();
});
