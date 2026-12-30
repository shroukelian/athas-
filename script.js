const ext = 'jpeg';      
const total = 27;
const PHONE_WA = '966502513515';

window.addEventListener('load', () => setTimeout(() => document.getElementById('loader').classList.add('hide'), 700));

const header = document.getElementById('header'), bar = document.getElementById('progress');
addEventListener('scroll', () => {
    header.classList.toggle('sc', scrollY > 50);
    bar.style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
});

const nav = document.getElementById('nav');
document.getElementById('burger').onclick = () => nav.classList.toggle('open');
nav.querySelectorAll('a').forEach(a => a.onclick = () => nav.classList.remove('open'));
document.getElementById('yr').textContent = new Date().getFullYear();

const items = ['مكيفات', 'ثلاجات', 'مطابخ', 'غرف نوم', 'مجالس عربية', 'أثاث مستعمل', 'نقل عفش'];
document.getElementById('track').innerHTML = [...items, ...items, ...items].map(t => `<span>${t} ◆</span>`).join('');

const fl = document.getElementById('floaters');
['🛋️', '❄️', '🧊', '🛏️', '🍳', '🚚', '🪑'].forEach((e, i) => {
    for (let k = 0; k < 2; k++) {
        const s = document.createElement('span');
        s.textContent = e;
        s.style.left = Math.random() * 95 + '%';
        s.style.animationDuration = (12 + Math.random() * 14) + 's';
        s.style.animationDelay = (-Math.random() * 20) + 's';
        fl.appendChild(s);
    }
});

const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) {
        e.target.classList.add('in');
        const c = e.target.querySelector('[data-count]');
        if (c && !c.done) {
            c.done = 1;
            const t = +c.dataset.count; let n = 0;
            const id = setInterval(() => {
                n += Math.ceil(t / 40);
                if (n >= t) { n = t; clearInterval(id); }
                c.textContent = n + (n == t ? c.dataset.plus : '');
            }, 35);
        }
        io.unobserve(e.target);
    }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * .1 + 's'; io.observe(el); });

const words = ['أثاثك المستعمل', 'مكيفاتك', 'ثلاجاتك', 'غرف نومك', 'مجالسك'];
let w = 0, ch = 0, del = false;
const ty = document.getElementById('typed');
(function tick() {
    const s = words[w];
    ch += del ? -1 : 1;
    ty.textContent = s.slice(0, ch);
    let d = del ? 60 : 120;
    if (!del && ch == s.length) { del = true; d = 1500; }
    else if (del && ch == 0) { del = false; w = (w + 1) % words.length; d = 400; }
    setTimeout(tick, d);
})();

const grid = document.getElementById('galleryGrid');
for (let i = 1; i <= total; i++) {
    const f = document.createElement('figure');
    f.className = 'reveal';
    f.innerHTML = `<img src="imgs/${i}.${ext}" alt="أثاث مستعمل ${i}" loading="lazy">`;
    grid.appendChild(f);
    io.observe(f);
}
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = '<img>';
document.body.appendChild(lb);
grid.addEventListener('click', e => {
    const img = e.target.closest('figure')?.querySelector('img');
    if (img) { lb.querySelector('img').src = img.src; lb.classList.add('on'); }
});
lb.onclick = () => lb.classList.remove('on');

document.querySelectorAll('.qa button').forEach(b => b.onclick = () => {
    const q = b.parentElement, a = q.querySelector('.ans');
    const o = q.classList.toggle('open');
    a.style.maxHeight = o ? a.scrollHeight + 'px' : 0;
});

document.getElementById('form').onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const t = `السلام عليكم، أنا ${f.get('name')}.\nالطلب: ${f.get('type')}\n${f.get('msg') || ''}`;
    open(`https://wa.me/${PHONE_WA}?text=${encodeURIComponent(t)}`, '_blank');
};
(function () {
    const steps = [...document.querySelectorAll('.wz-step')], dots = [...document.querySelectorAll('.wz-dots span')];
    const fill = document.getElementById('wzFill'), back = document.getElementById('wzBack'), next = document.getElementById('wzNext');
    const err = document.getElementById('wzErr'), area = document.getElementById('wzArea');
    const data = { service: '', items: [], area: '' }; let cur = 0;
    document.querySelectorAll('.chips').forEach(box => {
        const multi = box.classList.contains('multi');
        box.querySelectorAll('button').forEach(b => b.onclick = () => {
            if (multi) { b.classList.toggle('sel'); data.items = [...box.querySelectorAll('.sel')].map(x => x.dataset.v) }
            else { box.querySelectorAll('button').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); data.service = b.dataset.v }
            err.textContent = ''
        })
    });
    function show(n) {
        cur = n; steps.forEach((s, i) => s.classList.toggle('on', i === n));
        dots.forEach((d, i) => { d.classList.toggle('on', i === n); d.classList.toggle('done', i < n) });
        fill.style.width = ((n + 1) / steps.length * 100) + '%'; back.style.visibility = n === 0 ? 'hidden' : 'visible';
        next.style.display = n === steps.length - 1 ? 'none' : 'inline-block'; if (n === steps.length - 1) summary()
    }
    function summary() {
        const msg = `السلام عليكم، أريد عرضًا:\nالخدمة: ${data.service}\nنوع الأثاث: ${data.items.join('، ')}\nالموقع: ${data.area}`;
        document.getElementById('wzSum').innerHTML = `الخدمة: ${data.service}<br>الأثاث: ${data.items.join('، ')}<br>الموقع: ${data.area}`;
        document.getElementById('wzSend').href = `https://wa.me/966502513515?text=${encodeURIComponent(msg)}`
    }
    next.onclick = () => {
        if (cur === 0 && !data.service) return err.textContent = 'اختر الخدمة أولًا';
        if (cur === 1 && !data.items.length) return err.textContent = 'اختر نوع أثاث واحد على الأقل';
        if (cur === 2) { data.area = area.value.trim(); if (!data.area) return err.textContent = 'اكتب موقعك' }
        err.textContent = ''; show(cur + 1)
    };
    back.onclick = () => show(cur - 1); show(0)
})();
document.getElementById('toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
