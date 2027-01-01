import '@fontsource/noto-sans-thai/400.css';
import '@fontsource/noto-sans-thai/500.css';
import '@fontsource/noto-sans-thai/600.css';
import '@fontsource/noto-sans-thai/700.css';
import './style.css';
import './home-reference.css';
import './arrows.css';
import './hero-estimate.css';
import './navigation.css';
import './typography.css';
import './photo-frames.css';
import './footer.css';
import './premium-theme.css';
import './services-paired.css';
import './projects-paired.css';
import './page-hero.css';
import './company-location.css';
import './contact-improvements.css';
import './professional-details.css';
import './surface-theme.css';
import './depth-frames.css';
import './home-portfolio.css';
import './home-gallery.css';
import { initializeHomePortfolio } from './home-portfolio.js';
import { initializeHomeGallery } from './home-gallery.js';
import { responsivePhotoAttributes, setResponsivePhoto } from './responsive-photos.js';
import { initializeSlider } from './slider.js';
import { createGalleryThumbnails } from './gallery-thumbnails.js';
import { applySocialMetadata } from './social-meta.js';
import { business as b, services, servicesPageServices, projects } from './data.js';
const escape = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeURL = s => { try { const u = new URL(s); return ['https:', 'http:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
const phone = b.phone.replace(/[^\d+]/g, '');
const line = safeURL(b.lineUrl);
const base = import.meta.env.BASE_URL;
const siteURL = import.meta.env.VITE_SITE_URL || b.siteUrl;
const localPaths = html => html.replace(/(href|src)="\/(?!\/)/g, `$1="${base}`);
const page = document.body.dataset.page;
const nav = [['index','หน้าแรก'],['services','บริการของเรา'],['projects','ผลงานของเรา'],['contact','ติดต่อเรา']];
const shapes = {
 shield: '<path d="M12 2l8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8 11l3 3 5-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 worker: '<path d="M5 9a7 7 0 0 1 14 0H5zM3 11h18v2H3zM4 23v-4c0-3 4-5 8-5s8 2 8 5v4z"/><path d="M12 2v6" fill="none" stroke="white" stroke-width="1.5"/>',
 gear: '<path d="M10 2h4l1 3 3-1 3 3-1 3 3 1v4l-3 1 1 3-3 3-3-1-1 3h-4l-1-3-3 1-3-3 1-3-3-1v-4l3-1-1-3 3-3 3 1z"/><circle cx="12" cy="13" r="4" fill="white"/>',
 clock: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 6v6l4 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 helmet: '<path d="M3 16a9 9 0 0 1 18 0H3z"/><path d="M2 18h20v3H2z"/><path d="M12 3v10" stroke="white" stroke-width="2"/>',
 handshake: '<path d="M2 8l5-4 5 2 5-2 5 4-4 10-4 3-6-2-5-5z"/><path d="M8 8l4-2 5 5-3 3-4-3-2 2" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round"/>',
 phone: '<path d="M6 3l4 4-2 3c2 3 3 4 6 6l3-2 4 4-2 3C11 23 1 13 3 6z"/>',
 'phone-outline': '<path d="M5.1 3.2h3.1l1.5 4.2-2.3 1.8a15.2 15.2 0 0 0 7.4 7.4l1.8-2.3 4.2 1.5v3.1a1.8 1.8 0 0 1-2 1.8A19.5 19.5 0 0 1 3.3 5.2a1.8 1.8 0 0 1 1.8-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
 road: '<path d="M7 2h10l6 20H1z"/><path d="M12 3v4m0 3v4m0 3v4" stroke="white" stroke-width="2"/>',
 gravel: '<circle cx="12" cy="5" r="4"/><circle cx="6" cy="13" r="4"/><circle cx="18" cy="13" r="4"/><circle cx="2" cy="21" r="3"/><circle cx="12" cy="21" r="4"/><circle cx="22" cy="21" r="3"/>',
 bump: '<path d="M1 20C1 1 23 1 23 20z"/><path d="M8 5v15M16 5v15" stroke="white" stroke-width="1.5"/>',
 camera: '<path d="M2 7h5l2-4h6l2 4h5v15H2z"/><circle cx="12" cy="14" r="5" fill="white"/><circle cx="12" cy="14" r="3"/>',
 mail: '<path d="M2 4h20v16H2zM3 5l9 8 9-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 pin: '<path d="M12 1C0 1 0 14 12 23 24 14 24 1 12 1z"/><circle cx="12" cy="9" r="4" fill="white"/>',
 work: '<path d="M2 18h20v4H2zM4 17V8h9v9M10 8V2h9v5l-5 6h-4M18 7l4 4-2 6h-4"/>',
 check: '<path d="M2 12l6 6L22 3" fill="none" stroke="currentColor" stroke-width="3"/>',
 arrow: '<path d="M4 12h16M14 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
 'arrow-up': '<path d="M12 20V4M6 10l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
 'chevron-right': '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
 'chevron-left': '<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
};
const icon = name => `<svg class="icon icon-${name}" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="currentColor">${shapes[name] || shapes.work}</svg>`;
const arrow = icon('arrow');
const chevron = icon('chevron-right');
const serviceIcon = s => icon(['asphalt','marking','gravel-road'].includes(s.id)?'road':s.id==='speed-bump'?'bump':'gravel');
const lineBadgeIcon = '<svg class="contact-line-symbol" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.5 3 2 6.5 2 10.8c0 3.9 3.6 7.1 8.3 7.7l-.5 2.5c-.1.5.3.6.7.4 3.2-1.7 11.5-6 11.5-10.6C22 6.5 17.5 3 12 3Z"/><text x="12" y="12.6" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.1" font-weight="700" fill="#fff">LINE</text></svg>';
const lineVisibleCopy = label => `<span class="line-button-copy"><span class="contact-badge line-badge">${lineBadgeIcon}</span><span class="line-button-label">${label.replace(/^LINE\s+(?=@)/,'')}</span></span>`;
const phoneButtonContent = (label, phoneIcon='phone', framed=true) => `${icon(phoneIcon)}<span class="phone-button-measure" aria-hidden="true">${label}</span><span class="phone-button-copy">${framed ? `<span class="contact-badge phone-badge">${icon('phone')}</span>` : icon(phoneIcon)}<span class="phone-button-number">${escape(b.phone)}</span> <span class="phone-button-name">ช่างหมู</span></span>`;
const phoneInlineContent = label => `<span class="phone-inline-label"><span class="phone-inline-measure" aria-hidden="true">${label}</span><span class="phone-inline-copy"><span class="phone-button-number">${label}</span> <span class="phone-button-name">ช่างหมู</span></span></span>`;
const call = (cls='button primary',label='',phoneIcon='phone') => phone ? `<a class="${cls} phone-contact-button" href="tel:${phone}" aria-label="โทร ${escape(b.phone)} ช่างหมู">${phoneButtonContent(label || escape(b.phone),phoneIcon)}</a>` : `<a class="${cls}" href="/contact.html">สอบถามช่องทางโทร</a>`;
const lineButton = (label='คุยกับช่างหมู',cls='button line') => line ? `<a class="${cls} line-contact-button" href="${escape(line)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(label.includes('LINE') ? label : `LINE ${b.lineId} ${label===b.lineId?'':label}`.trim())}"><span class="line-symbol line-measure-icon" aria-hidden="true">LINE</span><span class="line-measure-text" aria-hidden="true">${label}</span>${lineVisibleCopy(label)}</a>` : '<a class="button line" href="/contact.html">สอบถามช่องทาง LINE</a>';
const urgentWorkMessage = 'งานด่วนโทรได้เลย เครื่องจักรครบ เริ่มงานไว';
const urgentWorkMarkup = urgentWorkMessage.split(' ').map(phrase=>`<span>${escape(phrase)}</span>`).join(' ');
const heroQuote = `<div class="hero-quote"><p class="urgent-work-note">${urgentWorkMarkup}</p><div class="hero-primary-actions">${call('button primary hero-call',`โทร ${escape(b.phone)}`)}${lineButton('คุยกับช่างหมู','button line hero-line')}</div><p class="hero-quote-note">ฟรี! เข้าดูหน้างาน ประเมินเบื้องต้น</p></div>`;
const floatingContact = `<div class="floating-contact" aria-label="ติดต่อด่วน">
 <a class="float-button float-call" href="${phone?`tel:${phone}`:'/contact.html'}" aria-label="โทร ${escape(b.phone)} ช่างหมู"><span class="float-face">${icon('phone-outline')}</span></a>
 <a class="float-button float-line" href="${escape(line || '/contact.html')}" ${line?'target="_blank" rel="noopener noreferrer"':''} aria-label="คุยกับช่างหมูทาง LINE ${escape(b.lineId)}"><span class="float-face"><svg class="float-line-symbol" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.5 3 2 6.5 2 10.8c0 3.9 3.6 7.1 8.3 7.7l-.5 2.5c-.1.5.3.6.7.4 3.2-1.7 11.5-6 11.5-10.6C22 6.5 17.5 3 12 3z"/><text x="12" y="12.6" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.1" font-weight="700" fill="#007a2d">LINE</text></svg></span></a>
</div>`;
const brand = `<a class="brand footer-brand" href="/index.html" aria-label="${escape(b.name)} หน้าแรก"><img src="/images/logo.webp" srcset="${base}images/responsive/logo-128.webp 128w, ${base}images/responsive/logo-256.webp 256w, ${base}images/logo.webp 1254w" sizes="60px" alt="" width="60" height="60" loading="lazy" decoding="async" fetchpriority="low"><span class="footer-wordmark"><b class="footer-title">TRS <span class="footer-name">${escape(b.name.replace(/^TRS\s*/, ''))}</span></b><small>CONSTRUCTION</small></span></a>`;
const headerBrand = `<a class="brand" href="/index.html" aria-label="${escape(b.name)} หน้าแรก"><img src="/images/logo.webp" srcset="${base}images/responsive/logo-128.webp 128w, ${base}images/responsive/logo-256.webp 256w, ${base}images/logo.webp 1254w" sizes="64px" alt="" width="64" height="64" decoding="async" fetchpriority="low"><span class="brand-wordmark"><span class="brand-trs">TRS</span><span class="brand-name">${escape(b.name.replace(/^TRS\s*/, ''))}</span><small>CONSTRUCTION</small></span></a>`;
const headerLineIcon = `<svg class="icon header-line-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 3C6.5 3 2 6.5 2 10.8c0 3.9 3.6 7.1 8.3 7.7l-.5 2.5c-.1.5.3.6.7.4 3.2-1.7 11.5-6 11.5-10.6C22 6.5 17.5 3 12 3z"/><text x="12" y="12.6" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.1" font-weight="700" fill="var(--line-ink, #fff)">LINE</text></svg>`;
const headerContacts = `<div class="header-contact"><a class="button header-call${phone ? ' phone-contact-button' : ''}" href="${phone ? `tel:${phone}` : '/contact.html'}" aria-label="${phone ? `โทร ${escape(b.phone)} ช่างหมู` : 'สอบถามช่องทางโทร'}">${phone ? phoneButtonContent(escape(b.phone),'phone-outline',false) : `${icon('phone-outline')}<span>สอบถามโทร</span>`}</a><a class="button header-line" href="${escape(line || '/contact.html')}" ${line ? 'target="_blank" rel="noopener noreferrer"' : ''} aria-label="${line ? `LINE ${escape(b.lineId)}` : 'สอบถามช่องทาง LINE'}">${headerLineIcon}<span>${line ? escape(b.lineId) : 'สอบถาม LINE'}</span></a></div>`;
const siteHeader = `<header class="site-header">
 <div class="header-brand-band"><div class="container header-inner">${headerBrand}<p class="header-tagline">งานถนนคุณภาพ ครบจบในทีมเดียว</p></div></div>
 <div class="header-nav-band"><div class="container header-nav-inner"><nav id="main-nav" aria-label="เมนูหลัก">${nav.map(([id,t])=>`<a class="nav-link" href="/${id}.html" ${id===page?'aria-current="page"':''}><span>${t}</span></a>`).join('')}</nav></div></div>
 <div class="header-contact-band"><div class="container header-contact-inner">${headerContacts}</div></div>
</header>`;
const scene = (n,alt,cls='') => `<div class="scene scene-${n} ${cls}"><img src="/images/work-scenes.webp" alt="${escape(alt)}" width="1536" height="1024" loading="lazy"></div>`;
const cardSizes = '(max-width: 760px) calc(100vw - 32px), (max-width: 1100px) calc((100vw - 80px) / 2), 380px';
const workPhoto = (photo,cls='',responsive=true,sizes) => `<div class="scene work-photo ${cls}"><img src="${escape(photo.src)}" ${responsive ? responsivePhotoAttributes(photo.src, sizes || (page==='index' || (page==='contact' && cls!=='contact-photo') ? cardSizes : undefined), base) : ''} alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}"${photo.position ? ` style="object-position:${escape(photo.position)}"` : ''} loading="lazy"></div>`;
const serviceImage = (s,cls='',responsive=true,sizes) => {
 const photo = (page==='services' && s.servicesPageImage) || {
  src: (page==='index' && s.homepageImage) || s.homeImage || s.image,
  alt: s.imageAlt || `${s.homeImage?'ภาพหน้างาน':'ภาพประกอบ'}${s.title}`,
  width: s.homeImage?1280:1536, height: s.homeImage?960:1024,
 };
 return workPhoto(photo,cls,responsive,sizes);
};
const homepageCardImage = (s,type='service') => page==='index' && s.homepageCards?.[type] ? workPhoto(s.homepageCards[type]) : serviceImage(s);
const categoryTitle = s => s.id === 'gravel' ? 'งานหินคลุก' : s.title;
const homeTitle = s => ({gravel:'ลานหินคลุก',stone:'หินเกล็ด','speed-bump':'ลูกระนาด'})[s.id] || s.title;
const homeDescription = s => ({asphalt:'ถนน ลานจอดรถ และพื้นที่ใช้งาน',gravel:'เกลี่ยและบดอัดลานจอดรถ ทางเข้าออก',stone:'ปรับพื้นลานและพื้นที่ใช้งาน','speed-bump':'ชะลอความเร็วภายในพื้นที่',marking:'ตีเส้นถนนและช่องจอดรถ','gravel-road':'เกลี่ยปรับระดับและบดอัดถนน ทางเข้าออก'})[s.id];
const projectLink = s => {
 const project = projects.find(p => (s.projectId ? p.id === s.projectId : p.category === s.id) && p.images?.length);
 return project ? `/projects.html#${encodeURIComponent(project.id)}` : '/projects.html';
};
const projectFacts = p => {
 const facts = [
  ['ลักษณะพื้นที่',p.siteTypes], ['งานที่แสดง',p.workScope],
  ['ขนาดพื้นที่',p.area], ['ปีที่ดำเนินงาน',p.completedYear],
 ].filter(([,value])=>value);
 return facts.length ? `<dl class="project-facts">${facts.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>` : '';
};
const card = s => `<a class="service-card" href="${s.id==='asphalt'?'/asphalt/':s.id==='speed-bump'?'/speed-bump/':s.id==='marking'?'/traffic-marking/':s.id==='gravel'?'/gravel-parking/':s.id==='stone'?'/stone-chips/':s.id==='gravel-road'?'/gravel-road/':`/services.html#${escape(s.id)}`}">${homepageCardImage(s)}<div class="card-content"><span class="service-icon">${serviceIcon(s)}</span><div><h3>${page==='index'?homeTitle(s):s.title}</h3><p>${page==='index'?homeDescription(s):s.description}</p></div><span class="card-arrow">${chevron}</span></div></a>`;
const sectionHead = (title,copy='',action='') => `<div class="section-heading"><h2>${title}</h2>${copy?`<p>${copy}</p>`:''}${action}</div>`;
const pageHero = ({name,title,accent,copy,image,imageAlt,width,height}) => `<section class="${name}-hero page-hero">
 <img class="${name}-hero-image page-hero-image" src="${escape(image)}" ${responsivePhotoAttributes(image, '100vw', base)} alt="${escape(imageAlt)}" width="${width}" height="${height}" fetchpriority="high">
 <div class="container"><span class="page-hero-eyebrow">${escape(b.name)} CONSTRUCTION</span><h1>${escape(title)}<span>${escape(accent)}</span></h1><p>${copy.map(escape).join('<br>')}</p></div>
</section>`;
const heroBenefits = `<div class="hero-benefits">${[['shield','งานคุณภาพ','ได้มาตรฐาน'],['worker','ทีมงานมืออาชีพ','ประสบการณ์จริง'],['gear','เครื่องจักรพร้อม','รองรับทุกขนาดงาน'],['clock','ส่งมอบงาน','ตรงเวลา']].map(([i,t,d])=>`<div class="hero-benefit">${icon(i)}<div><strong>${t}</strong><span>${d}</span></div></div>`).join('')}</div>`;
const banner = (title,text,home=false) => `<section class="hero ${home?'hero-home hero-estimate':''}"><img class="hero-image" src="${home?'/images/hero-asphalt-paving-20261025.jpg':'/images/hero-sharp.webp'}" ${responsivePhotoAttributes(home?'/images/hero-asphalt-paving-20261025.jpg':'/images/hero-sharp.webp', '100vw', base)} alt="${home?'ภาพหน้างานทีมงานและเครื่องปูยางมะตอยใต้หลังคาบริเวณลานโรงเรียน':'ภาพประกอบเครื่องจักรและทีมงานลาดยางมะตอย'}" width="${home?1280:1536}" height="${home?960:1024}" fetchpriority="high"><div class="hero-overlay"></div><div class="container hero-content">${home?'<div class="hero-kicker"><span>TRS TAMRONGSAK CONSTRUCTION</span><span class="slide-count" aria-label="สไลด์ปัจจุบัน">01 / 05</span></div>':''}<h1>${title}</h1><p class="${home?'hero-copy':'hero-subtitle'}">${text}</p>${home?`${heroQuote}${heroBenefits}`:''}</div>${home?`<div class="hero-scene" hidden></div><div class="slider-controls" aria-label="ควบคุมสไลด์หน้าแรก"><button class="slide-prev" aria-label="สไลด์ก่อนหน้า">${icon('chevron-left')}</button><button class="slide-next" aria-label="สไลด์ถัดไป">${chevron}</button><button class="slide-play" aria-label="หยุดสไลด์อัตโนมัติ"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg></button></div>`:''}</section>`;
const cta = `<section class="cta"><div class="container cta-inner"><div><h2>งานด่วนโทรได้เลย</h2><p>เครื่องจักรครบ เริ่มงานไว<br>ส่งรูปหน้างานเพื่อขอประเมินราคา</p></div><div class="cta-phone">${icon('phone')}<div><span>โทรเลย</span><a href="tel:${phone}" aria-label="โทร ${escape(b.phone)} ช่างหมู">${phoneInlineContent(escape(b.phone))}</a></div></div>${lineButton('คุยกับช่างหมู')}</div></section>`;
const samples = (large=false) => `<div class="sample-grid ${large?'large':''}">${projects.filter(p=>p.images?.length && services.some(s=>s.id===p.category)).map(p=>{
 const s=services.find(s=>s.id===p.category), href=`/projects.html#${encodeURIComponent(p.id)}`;
 const sample=projectLink(s)===href?s:{title:p.title,homeImage:p.images[0].src,imageAlt:p.images[0].alt};
 const photo=page==='index' && p.homepagePhoto;
 return `<a class="sample-card" href="${href}" data-home-album="${escape(p.id)}">${photo?workPhoto(photo):homepageCardImage(sample,'project')}<div>${icon('pin')}<h3>${escape(sample.title)}</h3>${chevron}</div></a>`;
}).join('')}</div>`;
const portfolioExamples = servicesPageServices.map(service => {
 const project = projects.find(project => (service.projectId ? project.id === service.projectId : project.category === service.id) && project.images?.length);
 return project ? { ...project, portfolioCover:(service.projectId && project.homepagePhoto) || project.images[0] } : null;
}).filter(Boolean);
const portfolioLabels = {
 'asphalt-road':['งานลาดยางมะตอย','ปูยางแอสฟัลท์'],
 'gravel-yard':['ลานจอดรถหินคลุก','บดอัดแน่น'],
 'stone-yard':['งานหินเกล็ด','ปรับพื้นลาน'],
 'speed-bump-work':['งานลูกระนาด','ยางมะตอย'],
 'parking-marking':['งานตีเส้นจราจร','และสัญลักษณ์'],
 'gravel-road':['งานถนนหินคลุก','บดอัดแน่น'],
};
const portfolioMobileLabels = {
 'asphalt-road':['ลาดยางมะตอย','ปูยางแอสฟัลท์'],
 'gravel-yard':['ลานจอดรถหินคลุก'],
 'stone-yard':['งานหินเกล็ด'],
 'speed-bump-work':['ลูกระนาดยางมะตอย'],
 'parking-marking':['ตีเส้นจราจร'],
 'gravel-road':['ถนนหินคลุก บดอัด'],
};
const portfolioImageSizes = '(max-width: 760px) calc((100vw - 48px) / 3), (min-width: 1248px) 392px, calc((100vw - 72px) / 3)';
const portfolioFeaturedImageSizes = '(max-width: 760px) calc((100vw - 36px) * 2 / 3), (min-width: 1248px) 796px, calc((100vw - 54px) * 2 / 3)';
const portfolioWideImageSizes = '(max-width: 760px) calc((100vw - 40px) / 2), (min-width: 1248px) 594px, calc((100vw - 60px) / 2)';
const portfolioFeaturedPhotos = {
 'asphalt-road':{src:'/asphalt/assets/images/panda-watcharaphon-paver.webp',position:'50% 60%'},
 'gravel-yard':{src:'/images/home-gravel-parking-blue-building-20261031.jpg',position:'50% 55%'},
 'stone-yard':{src:'/images/home-stone-chips-garden-02-20261031.jpg',position:'50% 80%'},
 'speed-bump-work':{src:'/speed-bump/assets/images/bang-pu-finish.webp',position:'50% 55%'},
 'parking-marking':{src:'/images/home-traffic-marking-road-04-20261031.jpg',position:'50% 70%'},
 'gravel-road':{src:'/images/home-gravel-road-open-area-04-20261031.jpg',position:'50% 15%'},
};
const portfolioPhotos = project => {
 const photos = project.images.map((photo,index) => ({photo,index}));
 const featuredIndex = photos.findIndex(({photo}) => photo.src === portfolioFeaturedPhotos[project.id]?.src);
 if (featuredIndex > 0) photos.unshift(...photos.splice(featuredIndex,1));
 const remainder = (photos.length - 3) % 3;
 const wideCount = remainder === 1 ? 4 : remainder === 2 ? 2 : 0;
 return photos.map((entry,position) => ({...entry,isWide:wideCount > 0 && position >= photos.length - wideCount}));
};
const homePortfolio = `<section id="home-portfolio" class="home-portfolio-section" aria-labelledby="home-portfolio-title"><div class="container home-portfolio-content">
 <div class="home-portfolio-heading"><div><span class="home-portfolio-eyebrow">TRS PROJECT GALLERY</span><h2 id="home-portfolio-title">ผลงานหน้างานจริงของเรา</h2><p><a href="/asphalt-paving/#panda-market" style="display:inline-block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานปูยางแอสฟัลท์ ตลาดนัดแพนด้า วัชระพล</a></p></div><a class="home-portfolio-all" href="/projects.html">ดูผลงานทั้งหมด ${arrow}</a></div>
 <nav class="home-portfolio-tabs" aria-label="เลือกประเภทผลงาน">${portfolioExamples.map((project,index) => `<a id="home-portfolio-card-${escape(project.id)}" class="home-portfolio-tab${index===0?' is-active':''}" href="/projects.html#${encodeURIComponent(project.id)}" data-home-category="${escape(project.id)}" data-home-category-label="${escape(portfolioLabels[project.id].join(''))}" aria-label="${escape(portfolioLabels[project.id].join(''))} ${project.images.length} ภาพ"><span class="home-portfolio-tab-label" aria-hidden="true"><span class="home-portfolio-label-desktop">${portfolioLabels[project.id].map(escape).join('<br>')}</span><span class="home-portfolio-label-mobile">${portfolioMobileLabels[project.id].map(line=>`<span>${escape(line)}</span>`).join('')}</span></span><span class="home-portfolio-count" aria-hidden="true">${project.images.length}</span></a>`).join('')}</nav>
 <div id="home-portfolio-status" class="home-portfolio-status" role="status" aria-live="polite"></div>
 ${portfolioExamples.map((project,albumIndex) => {
  const photos = portfolioPhotos(project);
  return `<div id="home-portfolio-panel-${escape(project.id)}" class="home-portfolio-panel"${albumIndex>0?' hidden':''}><div class="home-portfolio-grid">${photos.map(({photo,index,isWide},position) => `<a id="home-portfolio-photo-${escape(project.id)}-${index+1}" class="home-portfolio-photo${position===0?' is-featured':isWide?' is-wide':''}" href="/projects.html#${encodeURIComponent(project.id)}" data-home-album="${escape(project.id)}" data-home-photo-index="${position}" aria-label="ดูภาพที่ ${position+1} จาก ${project.images.length}: ${escape(photo.alt || project.title)}" aria-haspopup="dialog" aria-controls="home-gallery"><img src="${escape(photo.src)}" ${responsivePhotoAttributes(photo.src,position===0?portfolioFeaturedImageSizes:isWide?portfolioWideImageSizes:portfolioImageSizes,base)}${position===0?` style="object-position:${escape(portfolioFeaturedPhotos[project.id]?.position || '50% 50%')}"`:''} alt="${escape(photo.alt || project.title)}" width="${photo.width || 1280}" height="${photo.height || 960}" loading="lazy" decoding="async"><span class="home-portfolio-number" aria-hidden="true">${position+1}</span>${position===0?`<span class="home-portfolio-caption" aria-hidden="true">${portfolioLabels[project.id].map(escape).join(' ')}</span>`:''}</a>`).join('')}</div><div class="home-portfolio-return"><a class="home-portfolio-back" href="#home-portfolio-photo-${escape(project.id)}-${photos[0].index+1}" data-home-return>กลับไปรูปแรก ${icon('arrow-up')}</a></div></div>`;
 }).join('')}
 <p class="home-portfolio-hint">แตะรูปเพื่อดูขนาดใหญ่ · เลื่อนชมภาพผลงานได้ในหน้านี้</p>
</div></section>`;
const homeGallery = `<dialog id="home-gallery" aria-labelledby="home-gallery-title" aria-describedby="home-gallery-caption">
 <div class="home-gallery-header"><h2 id="home-gallery-title">ภาพผลงาน</h2><button type="button" id="home-gallery-close" aria-label="ปิดภาพ" autofocus>✕</button></div>
 <div id="home-gallery-image"><img alt="" draggable="false" decoding="async" loading="eager" hidden><span class="home-gallery-message" role="status" hidden></span></div>
 <p id="home-gallery-caption"></p>
 <div id="home-gallery-thumbnails"></div>
 <div class="home-gallery-navigation"><button type="button" id="home-gallery-prev" aria-label="ภาพก่อนหน้า">${icon('chevron-left')}</button><span id="home-gallery-count" role="status" aria-label="ลำดับภาพ"></span><button type="button" id="home-gallery-next" aria-label="ภาพถัดไป">${chevron}</button></div>
</dialog>`;
const home = `${banner('<span class="hero-title-primary"><span class="hero-title-word">รับเหมา</span><wbr><span class="hero-title-word">ลาดยางมะตอย</span></span><span class="hero-title-secondary">และงานหินคลุกครบวงจร</span>','<span class="hero-copy-line">ถนน ลานจอดรถ ไซต์งาน โครงการภาครัฐและเอกชน</span> <span class="hero-copy-line">โดยทีมงานมืออาชีพ เครื่องจักรพร้อม ได้มาตรฐาน</span> <span class="hero-copy-line">งานเสร็จตรงเวลา</span>',true)}<section class="trust-strip"><div class="container trust-grid">${[['helmet','สำรวจหน้างานฟรี','ประเมินพื้นที่ก่อนเริ่มงาน'],['work','เครื่องจักรพร้อม','วางแผนเครื่องจักรให้เหมาะกับงาน'],['handshake','ดูแลตั้งแต่ต้นจนจบ','ให้คำปรึกษาและวางแผนงาน']].map(([i,t,d])=>`<div>${icon(i)}<div><h3>${t}</h3><p>${d}</p></div></div>`).join('')}</div></section><section class="container section home-services-section">${sectionHead('บริการของเรา','งานถนนและพื้นที่ใช้งาน สำหรับบ้าน ธุรกิจ และโครงการ',`<a class="button outline home-services-more" href="/services.html">ดูบริการทั้งหมด ${arrow}</a>`)}<div class="service-grid home-services">${servicesPageServices.map(card).join('')}</div></section><section class="blue-section"><div class="container section">${sectionHead('ผลงานที่ผ่านมา','ภาพหน้างานหินคลุก หินเกล็ด ลูกระนาด และตีเส้น',`<a class="button outline" href="/projects.html">ดูผลงานทั้งหมด ${arrow}</a>`)}${samples()}</div></section>${homePortfolio}${homeGallery}`;
const serviceCheckMark = '<span class="paired-check-mark" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" focusable="false"><path d="m2.5 8.2 3.5 3.5 7.5-7.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';
const serviceArticles = {
 asphalt: { href: '/article/', text: 'วิธีเตรียมพื้นและเลือกความหนายางมะตอย' },
 gravel: { href: '/article/gravel-parking/', text: 'ขั้นตอนทำลานจอดรถหินคลุกพร้อมบดอัด' }
};
const servicePage = `
<section class="paired-hero">
 <img class="paired-hero-image" src="/images/services-hero.webp" ${responsivePhotoAttributes('/images/services-hero.webp', '100vw', base)} alt="ภาพหน้างานถนนลาดยางมะตอยรอบอาคารสีขาวและแนวต้นไม้" width="1280" height="960" fetchpriority="high">
 <div class="container"><span class="paired-eyebrow">${escape(b.name)} CONSTRUCTION</span><h1>บริการ<span>ของเรา</span></h1><p>งานถนนและพื้นลานครบวงจร<br>เลือกบริการให้เหมาะกับพื้นที่ของคุณ</p></div>
</section>
<section class="paired-content"><div class="container">
 <div class="paired-heading"><div><span class="paired-eyebrow">บริการงานพื้นและถนน</span><h2>งานถนนและพื้นลานครบวงจร</h2></div><p>เลือกงานให้เหมาะกับพื้นที่<br>พร้อมให้คำปรึกษาก่อนเริ่มงาน</p></div>
 <nav class="service-jump-nav" aria-label="เลือกบริการ"><p class="service-jump-label">เลือกบริการที่ต้องการ</p><div class="service-jump-links">${servicesPageServices.map(s=>`<a href="#${escape(s.id)}">${escape(s.title)}</a>`).join('')}</div></nav>
 <div class="paired-services">${servicesPageServices.map(s=>{
  const article = serviceArticles[s.id];
  return `
  <article id="${escape(s.id)}" class="paired-service">
   ${serviceImage(s,'paired-photo')}
   <div class="paired-copy"><span class="paired-number">${escape(s.number)} / ${escape(s.subtitle)}</span><h2>${escape(s.title)}</h2><p>${escape(s.description)}</p>
    <ul class="paired-checks">${s.details.map(d=>`<li>${serviceCheckMark}<span>${escape(d)}</span></li>`).join('')}</ul>
    <div class="paired-actions">${s.id==='asphalt'?`<a class="asphalt-detail-link" href="/asphalt/">รายละเอียดงานลาดยางมะตอย ${arrow}</a><a class="asphalt-paving-detail-link" href="/asphalt-paving/">รายละเอียดงานปูยางแอสฟัลท์ ${arrow}</a>`:''}${s.id==='speed-bump'?`<a class="speed-bump-detail-link" href="/speed-bump/">รายละเอียดงานลูกระนาด ${arrow}</a>`:''}${s.id==='marking'?`<a class="traffic-marking-detail-link" href="/traffic-marking/">รายละเอียดงานตีเส้นจราจรและสัญลักษณ์ ${arrow}</a>`:''}${s.id==='gravel'?`<a class="gravel-parking-detail-link" href="/gravel-parking/">รายละเอียดงานลานจอดรถหินคลุก ${arrow}</a>`:''}${s.id==='stone'?`<a class="stone-chips-detail-link" href="/stone-chips/">รายละเอียดงานหินเกล็ด ${arrow}</a>`:''}${s.id==='gravel-road'?`<a class="gravel-road-detail-link" href="/gravel-road/">รายละเอียดงานถนนหินคลุก บดอัด ${arrow}</a>`:''}<a class="text-link" href="${projectLink(s)}" aria-label="ดูผลงาน: ${escape(s.title)}">ดูผลงาน ${arrow}</a></div>
    ${article ? `<a class="service-article-link" href="${article.href}">${escape(article.text)}</a>` : ''}
   </div>
  </article>`;
 }).join('')}
 </div>
</div></section>
<section class="paired-process"><div class="container"><span class="paired-eyebrow">ขั้นตอนการให้บริการ</span><h2>ดูแลตั้งแต่สำรวจจนจบงาน</h2>
 <div class="paired-process-grid">${[['01','สำรวจหน้างาน','ตรวจพื้นที่และวางแผนงาน'],['02','เสนอราคา','ระบุขอบเขตงาน วัสดุ และราคา'],['03','ดำเนินงาน','ทำงานตามแผนที่ตกลง']].map(([n,t,d])=>`<article><span>${n}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div>
</div></section>
<section class="paired-cta"><div class="container paired-cta-inner"><div><h2>งานด่วนโทรได้เลย</h2><p>เครื่องจักรครบ เริ่มงานไว<br>ส่งรูปหน้างานเพื่อปรึกษาและประเมินเบื้องต้น</p></div>
 <div class="paired-actions">${call('button primary paired-phone',`โทร ${escape(b.phone)}`)}${lineButton(`LINE ${escape(b.lineId)}`,'button line paired-line')}</div>
</div></section>`;
const projectPage = `
${pageHero({name:'projects',title:'ผลงาน',accent:'ของเรา',copy:['งานถนนและพื้นที่ใช้งาน','ชมภาพงานตามประเภทที่คุณสนใจ'],image:'/images/marking-job.webp',imageAlt:'ภาพหน้างานลานจอดรถและเส้นจราจร',width:1280,height:960})}
<section class="projects-filter-band"><div class="container">
 <div class="filters" aria-label="กรองประเภทผลงาน"><button type="button" class="filter active" data-filter="all" aria-pressed="true" aria-controls="project-grid">ทั้งหมด</button>${services.map(s=>`<button type="button" class="filter" data-filter="${s.id}" aria-pressed="false" aria-controls="project-grid">${escape(categoryTitle(s))}</button>`).join('')}</div>
 <p id="project-filter-status" class="visually-hidden" role="status"></p>
</div></section>
<section class="projects-content"><div class="container">
 <div class="projects-heading"><div><span class="projects-eyebrow">งานถนนและพื้นที่ใช้งาน</span><h2>ผลงานที่ผ่านมา</h2></div><p>ลาดยางมะตอย หินคลุก หินเกล็ด<br>ลูกระนาด และตีเส้นจราจร</p></div>
 <p id="empty-projects" hidden>ยังไม่มีชุดภาพในหมวดนี้</p><div id="project-grid" class="projects-paired"></div>
</div></section>
${cta}
<dialog id="lightbox" aria-labelledby="lightbox-title">
 <div class="lightbox-header"><h2 id="lightbox-title"></h2><button type="button" id="close-lightbox" class="close-button" aria-label="ปิดภาพ">✕</button></div>
 <div id="lightbox-image"></div>
 <div id="gallery-thumbnails" class="gallery-thumbnails" role="group" aria-label="เลือกภาพหน้างาน"></div>
 <div class="lightbox-navigation"><button type="button" id="lightbox-prev" aria-label="ภาพก่อนหน้า">${icon('chevron-left')}</button><span id="image-count" role="status" aria-label="ลำดับภาพ"></span><button type="button" id="lightbox-next" aria-label="ภาพถัดไป">${chevron}</button></div>
 <p id="image-caption"></p>
</dialog>`;
const estimateForm = `<section class="container section"><div id="estimate" class="estimate"><div><p class="eyebrow">REQUEST AN ESTIMATE</p><h2>ขอประเมินราคา</h2><p>กรอกข้อมูล แล้วส่งข้อความผ่าน LINE หรืออีเมล</p><p class="form-note">หลังสร้างข้อความ เลือกส่งผ่าน LINE หรืออีเมล</p></div><div><form id="estimate-form"><div class="form-row"><div><label for="customer">ชื่อผู้ติดต่อ <span>*</span></label><input id="customer" name="customer" autocomplete="name" maxlength="100" required></div><div><label for="phone">เบอร์โทรติดต่อกลับ <span>*</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="เช่น 062-248-4089" maxlength="20" required></div></div><label for="service">บริการที่สนใจ <span>*</span></label><select id="service" name="service" required><option value="">เลือกบริการ</option>${servicesPageServices.map(s=>`<option value="${s.id}">${s.title}</option>`).join('')}</select><div class="form-row"><div><label for="location">จังหวัด / พื้นที่หน้างาน <span>*</span></label><input id="location" name="location" maxlength="150" required></div><div><label for="area">ขนาดพื้นที่โดยประมาณ</label><input id="area" name="area" placeholder="เช่น 200 ตร.ม." maxlength="100"></div></div><label for="details">รายละเอียดเพิ่มเติม</label><textarea id="details" name="details" rows="3" maxlength="2000" placeholder="สภาพพื้นเดิมและช่วงเวลาที่ต้องการ"></textarea><button class="button primary" type="submit">สร้างข้อความขอประเมินราคา ${arrow}</button></form><div id="estimate-result" hidden><h3>ข้อความพร้อมส่ง</h3><textarea id="message" rows="9" readonly aria-label="ข้อความขอประเมินราคา"></textarea><div class="actions"><button class="button primary" id="copy-message">คัดลอกข้อความ</button>${lineButton('เปิด LINE')}${b.email?'<a class="button outline" id="email-message">ส่งทางอีเมล</a>':''}</div><p id="copy-status" role="status"></p></div></div></div></section>`;
const companyMapQuery = encodeURIComponent(b.mapLocation);
const companyMapURL = `https://www.google.com/maps/dir/?api=1&destination=${companyMapQuery}`;
const companyMapEmbed = `https://www.google.com/maps?q=${companyMapQuery}&output=embed&hl=th&z=17`;
const companyLocation = `<section class="container section company-location" aria-labelledby="company-location-title">
 <div class="company-location-shell">
  <div class="company-location-layout">
   <div class="company-location-card">
    <header class="company-location-heading"><h2 id="company-location-title">ที่ตั้งและการนัดหมาย</h2><p>${escape(b.serviceArea)}</p></header>
    <div class="company-location-row company-location-address-row">
     <span class="company-location-icon">${icon('pin')}</span>
     <div class="company-location-address"><h3>ที่ตั้ง</h3><div class="company-address-text"><address id="company-address">${escape(b.address)}</address></div><button class="company-location-copy" type="button" aria-label="คัดลอกที่อยู่บริษัท"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" focusable="false"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h3"/></svg>คัดลอกที่อยู่</button></div>
    </div>
    <div class="company-location-row company-location-phone-row">
     <span class="company-location-icon">${icon('phone')}</span>
     <div><h3>สอบถามเส้นทางและนัดหมาย</h3><a class="company-location-phone" href="tel:${phone}" aria-label="โทร ${escape(b.phone)} ช่างหมู">${phoneInlineContent(`โทร ${escape(b.phone)}`)}</a></div>
    </div>
    <p class="company-location-status" role="status" aria-live="polite"></p>
   </div>
   <div class="company-location-map">
    <iframe src="${escape(companyMapEmbed)}" title="แผนที่${escape(b.mapLocation)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    <div class="company-map-actions"><a class="company-location-open" href="${escape(companyMapURL)}" target="_blank" rel="noopener noreferrer" aria-label="เปิดเส้นทางไป ${escape(b.mapLocation)} ใน Google Maps">${icon('pin')}<span>เปิดเส้นทางใน Google Maps</span>${arrow}</a></div>
   </div>
  </div>
 </div>
</section>`;
const contactPage = `${pageHero({name:'contact',title:'ติดต่อ',accent:'เรา',copy:['ปรึกษาฟรี','พร้อมประเมินหน้างาน'],image:'/images/hero-sharp.webp',imageAlt:'ภาพประกอบเครื่องจักรและทีมงานลาดยางมะตอย',width:1536,height:1024})}<section class="container section contact-grid"><div class="contact-panel"><header class="contact-identity"><p class="contact-eyebrow">ปรึกษางานถนนและผิวทาง</p><h2>ติดต่อ<span>ช่างหมู</span></h2><p class="contact-business"><strong>TRS</strong> <span>ทำรงศักดิ์ คอนสตรัคชั่น</span></p></header><p class="urgent-work-note">${urgentWorkMarkup}</p><p>ปรึกษาฟรี ส่งรูปหน้างานเพื่อขอประเมินราคา</p><div class="actions">${call('button primary contact-call',`โทร ${escape(b.phone)}`)}${lineButton('คุยกับช่างหมู')}</div><div class="contact-box"><span class="contact-icon">${icon('phone')}</span><div><h3>โทรศัพท์</h3><a href="tel:${phone}" aria-label="โทร ${escape(b.phone)} ช่างหมู">${phoneInlineContent(escape(b.phone))}</a></div></div><div class="contact-box"><span class="contact-icon green"><span class="line-symbol">LINE</span></span><div><h3>LINE</h3><a href="${escape(line)}" target="_blank" rel="noopener noreferrer">${escape(b.lineId || 'เพิ่มเพื่อน')}</a></div></div><div class="contact-box contact-email"><span class="contact-icon">${icon('mail')}</span><div><h3>อีเมล</h3><a href="mailto:${escape(b.email)}">${escape(b.email)}</a></div></div>${b.hours && !b.hours.startsWith('กรุณา') ? `<p class="contact-hours">เวลาติดต่อ: ${escape(b.hours)}</p>` : ''}</div>${workPhoto(b.contactPhotos.main,'contact-photo')}</section><section class="blue-section"><div class="container section">${sectionHead('ข้อมูลสำหรับประเมินราคา','แจ้งประเภทงาน ขนาดพื้นที่ และรูปหน้างาน')}<div class="info-grid">${[['road','ประเภทงาน','เลือกบริการที่ต้องการ',0],['gravel','ขนาดพื้นที่','แจ้งกว้าง × ยาว หรือพื้นที่รวม',1],['camera','สถานที่และรูปหน้างาน','ส่งตำแหน่งและภาพพื้นเดิม',2]].map(([i,t,d,n])=>`<article class="info-card"><div>${icon(i)}<div><h3>${t}</h3><p>${d}</p></div></div>${workPhoto(b.contactPhotos.info[n])}</article>`).join('')}</div></div></section><section class="service-area"><div class="container">${icon('pin')}<h2>พื้นที่ให้บริการ</h2><p>${escape(b.serviceArea)}</p></div></section><details id="estimate" class="estimate-disclosure container"><summary>ส่งรายละเอียดขอประเมินราคา ${arrow}</summary>${estimateForm.replace('id="estimate"','id="estimate-panel"')}</details>${companyLocation}`;
document.getElementById('app').innerHTML = localPaths(`<a class="skip-link" href="#main">ข้ามไปเนื้อหา</a>${siteHeader}<main id="main">${({index:home,services:servicePage,projects:projectPage,contact:contactPage})[page] || home}</main><div class="footer-shell"><footer class="site-footer"><div class="footer-content"><div class="footer-top">${brand}<div class="footer-tagline"><strong>งานถนนคุณภาพ</strong><p>ครบจบในทีมเดียว</p></div><div class="footer-contact">${call('button primary footer-phone')}${lineButton(escape(b.lineId),'button line footer-line')}</div></div><div class="footer-secondary"><nav class="footer-nav" aria-label="เมนูส่วนท้าย">${nav.map(([id,t])=>`<a href="/${id}.html" ${id===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><p class="footer-area">${escape(b.serviceArea).replace('กรุงเทพฯ และปริมณฑล','กรุงเทพฯ–ปริมณฑล').replaceAll(' • ',' · ')}</p></div><div class="footer-legal"><span>© ${new Date().getFullYear()} ${escape(b.name)} CONSTRUCTION</span><span>งานถนนคุณภาพ ครบจบในทีมเดียว</span></div></div><div class="footer-stripes" aria-hidden="true"></div></footer></div>${floatingContact}`);
// Keep in-page destinations below the shared sticky header at every viewport and zoom level.
const siteHeaderElement = document.querySelector('.site-header');
const updateHeaderHeight = () => {
 const height = Math.ceil(siteHeaderElement.getBoundingClientRect().height);
 if (height > 0) document.documentElement.style.setProperty('--site-header-height', `${height}px`);
};
updateHeaderHeight();
if ('ResizeObserver' in window) new ResizeObserver(updateHeaderHeight).observe(siteHeaderElement);
else window.addEventListener('resize', updateHeaderHeight);
document.fonts?.ready.then(updateHeaderHeight);
if(page==='index' && typeof initializeSlider==='function'){initializeSlider({scene: (n,alt)=>localPaths(scene(n,alt)), image: s=>localPaths(serviceImage({...s, homeImage: s.slideImage || s.homeImage, imageAlt: s.slideImageAlt || s.imageAlt},'',true,'100vw')), services});}
if(page==='index' && typeof initializeHomePortfolio==='function'){initializeHomePortfolio();}
if(page==='index' && typeof initializeHomeGallery==='function'){initializeHomeGallery({projects:portfolioExamples.map(project=>({...project,images:portfolioPhotos(project).map(({photo})=>photo)})),base});}
if(page==='contact') {
 const copyAddressButton=document.querySelector('.company-location-copy');
 copyAddressButton.addEventListener('click',async()=>{
  const status=document.querySelector('.company-location-status');
  try {
   await navigator.clipboard.writeText(b.address);
   status.textContent='คัดลอกที่อยู่แล้ว';
  } catch {
   const field=document.createElement('textarea');
   field.value=b.address;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:-9999px;top:0';
   document.body.append(field);field.select();
   let copied=false;
   try {copied=document.execCommand('copy');} catch {}
   field.remove();copyAddressButton.focus();
   if(copied) status.textContent='คัดลอกที่อยู่แล้ว';
   else {
    const selection=window.getSelection(),range=document.createRange();
    range.selectNodeContents(document.querySelector('.company-address-text'));
    selection.removeAllRanges();selection.addRange(range);
    status.textContent='เลือกที่อยู่แล้ว กรุณาคัดลอกที่อยู่ด้วยตนเอง';
   }
  }
 });
 const disclosure=document.getElementById('estimate');
 const openEstimate=()=>{if(location.hash==='#estimate'){disclosure.open=true;}};
 openEstimate();window.addEventListener('hashchange',openEstimate);
 const selected = new URLSearchParams(location.search).get('service');
 if(servicesPageServices.some(s=>s.id===selected)) document.getElementById('service').value=selected;
 const phoneField = document.getElementById('phone');
 const validatePhone = () => {
  const value = phoneField.value.trim(), digits = value.replace(/\D/g, '');
  const valid = /^\+?[0-9 ()-]+$/.test(value) && digits.length >= 9 && digits.length <= 15;
  phoneField.setCustomValidity(!value || valid ? '' : 'กรุณากรอกเบอร์โทร 9–15 หลัก เช่น 062-248-4089');
 };
 phoneField.addEventListener('input', validatePhone);
 phoneField.addEventListener('change', validatePhone);
 document.getElementById('estimate-form').addEventListener('submit',e=>{
  e.preventDefault(); validatePhone(); if (!e.target.reportValidity()) return; const f=new FormData(e.target);
  const message=`ขอประเมินราคางาน\nชื่อ: ${f.get('customer')}\nโทร: ${f.get('phone')}\nบริการ: ${servicesPageServices.find(s=>s.id===f.get('service'))?.title}\nพื้นที่: ${f.get('location')}\nขนาด: ${f.get('area') || 'ยังไม่ทราบ'}\nรายละเอียด: ${f.get('details') || '-'}`;
  document.getElementById('message').value=message;
  document.getElementById('estimate-result').hidden=false;
  if(b.email) document.getElementById('email-message').href=`mailto:${b.email}?subject=${encodeURIComponent('ขอประเมินราคางาน')}&body=${encodeURIComponent(message)}`;
  document.getElementById('message').focus();
 });
 document.getElementById('copy-message').addEventListener('click',async()=>{
  const field=document.getElementById('message');
  try {await navigator.clipboard.writeText(field.value);document.getElementById('copy-status').textContent='คัดลอกแล้ว กรุณาส่งข้อความให้ทีมงาน';}
  catch {field.focus();field.select();document.getElementById('copy-status').textContent='กรุณาคัดลอกข้อความที่เลือกด้วยตนเอง';}
 });
}
if(page==='projects') {
 const groups=projects.filter(p=>p.images?.length && services.some(s=>s.id===p.category));
 const render=category=>{
  const items=groups.filter(p=>category==='all'||p.category===category);
  document.getElementById('empty-projects').hidden=items.length>0;
  document.getElementById('project-filter-status').textContent=`แสดง ${items.length} ชุดภาพ`;
  document.getElementById('project-grid').innerHTML=localPaths(items.map(p=>{
   const s=services.find(s=>s.id===p.category), index=groups.indexOf(p), cover=p.images[0];
   const label=p.imageKind==='illustration'?'ดูภาพประกอบ':'ดูภาพหน้างาน';
   return `<article class="project-card project-row" id="${escape(p.id)}" data-category="${escape(p.category)}">
    <button type="button" class="photo-button project-cover" data-project="${index}" aria-label="${label}: ${escape(p.title)}"><img src="${escape(cover.src)}" ${responsivePhotoAttributes(cover.src, undefined, base)} alt="${escape(cover.alt)}" width="${cover.width || 1280}" height="${cover.height || 960}" ${cover.coverPosition?`style="object-position:${escape(cover.coverPosition)}"`:''} loading="lazy"><span class="project-view" aria-hidden="true">${arrow}</span></button>
    <div class="project-copy"><span class="project-category">${escape(categoryTitle(s))}</span><h3>${escape(p.title)}</h3>${p.location?`<p class="project-location">${icon('pin')}${escape(p.location)}</p>`:''}<p>${escape(p.description)}</p>${p.id==='asphalt-road'?`<a href="/asphalt/#bang-khae-school" style="display:block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานลาดยางมะตอย โรงเรียนนานาชาติ บางแค</a>`:''}${p.id==='gravel-yard'?`<a href="/gravel-parking/#sukhumvit-36" style="display:block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานลานหินคลุก สุขุมวิท 36</a>`:''}${p.id==='gravel-road'?`<a href="/gravel-road/#bang-pakong" style="display:block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานถนนหินคลุก นิคมอุตสาหกรรมเวลโก บางปะกง</a>`:''}${p.id==='speed-bump-work'?`<a href="/speed-bump/#bang-pu" style="display:inline-block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานทำลูกระนาดยางมะตอย นิคมอุตสาหกรรมบางปู</a>`:''}${p.id==='asphalt-road'?`<a href="/asphalt-paving/#panda-market" style="display:inline-block;color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:4px;padding:6px 0">งานปูยางแอสฟัลท์ ตลาดนัดแพนด้า วัชระพล</a>`:''}
     ${projectFacts(p)}${p.imageKind==='illustration'?'<p class="project-image-note">ภาพประกอบงานลาดยางมะตอย</p>':''}
     <div class="project-actions"><button type="button" class="project-gallery-open" data-project="${index}" aria-label="${label}ทั้งหมด: ${escape(p.title)}">${label}${p.images.length>1?`<span class="project-photo-count">${p.images.length} ภาพ</span>`:''}${arrow}</button></div>
    </div>
   </article>`;
  }).join(''));
 };
 render('all');
 document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===btn);x.setAttribute('aria-pressed',String(x===btn));});render(btn.dataset.filter);}));
 const resolveProjectAnchor=()=>{
  const anchor=location.hash.slice(1), group=groups.find(p=>p.id===anchor||p.anchorAliases?.includes(anchor));
  if(!group)return;
  if(!document.getElementById(group.id))document.querySelector(`[data-filter="${group.category}"]`)?.click();
  history.replaceState(history.state,'',`#${group.id}`);
  document.getElementById(group.id)?.scrollIntoView({block:'start'});
 };
 resolveProjectAnchor();window.addEventListener('hashchange',resolveProjectAnchor);
 const dialog=document.getElementById('lightbox');
 const imageContainer=document.getElementById('lightbox-image');
 const galleryImage=document.createElement('img');galleryImage.draggable=false;imageContainer.append(galleryImage);
 const previous=document.getElementById('lightbox-prev'), next=document.getElementById('lightbox-next');
 let currentGroup, imageIndex=0, galleryTrigger, swipeStart;
 const thumbnails=typeof createGalleryThumbnails==='function' ? createGalleryThumbnails({container:document.getElementById('gallery-thumbnails'),base,onSelect:index=>{imageIndex=index;showImage();}}) : null;
 const showImage=()=>{
  const photo=currentGroup.images[imageIndex];
  setResponsivePhoto(galleryImage,photo.src,'(min-width: 1100px) 1060px, calc(100vw - 48px)',base);
  galleryImage.alt=photo.alt || currentGroup.title;
  document.getElementById('lightbox-title').textContent=currentGroup.title;
  document.getElementById('image-caption').textContent=photo.alt || currentGroup.title;
  document.getElementById('image-count').textContent=`${imageIndex+1} / ${currentGroup.images.length}`;
  previous.disabled=next.disabled=currentGroup.images.length<2;
  thumbnails?.setSelected(imageIndex);
 };
 const move=step=>{
  if(!currentGroup || currentGroup.images.length<2)return;
  imageIndex=(imageIndex+step+currentGroup.images.length)%currentGroup.images.length;showImage();
 };
 document.getElementById('project-grid').addEventListener('click',e=>{
  const btn=e.target.closest('[data-project]');if(!btn)return;
  currentGroup=groups[Number(btn.dataset.project)];if(!currentGroup)return;
  imageIndex=0;galleryTrigger=btn;thumbnails?.setPhotos(currentGroup.images);showImage();dialog.showModal();
 });
 previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 dialog.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
  if(e.key==='Tab'){
   const buttons=[...dialog.querySelectorAll('button:not(:disabled)')],first=buttons[0],last=buttons.at(-1);
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
 });
 imageContainer.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')swipeStart={x:e.clientX,y:e.clientY};});
 imageContainer.addEventListener('pointerup',e=>{if(!swipeStart)return;const dx=e.clientX-swipeStart.x,dy=e.clientY-swipeStart.y;swipeStart=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))move(dx<0?1:-1);});
 imageContainer.addEventListener('pointercancel',()=>{swipeStart=null;});
 document.getElementById('close-lightbox').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
 dialog.addEventListener('close',()=>{swipeStart=null;galleryTrigger?.focus({preventScroll:true});});
}
if(safeURL(siteURL)) {
 const url=new URL(page==='index'?'':`${page}.html`,siteURL.endsWith('/')?siteURL:`${siteURL}/`).href;
 const canonical=document.querySelector('link[rel=canonical]') || document.createElement('link');canonical.rel='canonical';canonical.href=url;document.head.append(canonical);
 const og=document.querySelector('meta[property="og:url"]') || document.createElement('meta');og.setAttribute('property','og:url');og.content=url;document.head.append(og);
 const schema=document.querySelector('script[type="application/ld+json"]') || document.createElement('script');schema.type='application/ld+json';schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'GeneralContractor',name:b.name,url:siteURL,...(phone?{telephone:phone}:{}),...(b.email?{email:b.email}:{}),...(line?{sameAs:[line]}:{})});document.head.append(schema);
 if(typeof applySocialMetadata==='function') applySocialMetadata({document,siteURL,business:b,route:page,base});
}
