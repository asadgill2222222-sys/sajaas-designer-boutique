import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const routes = [...pages, '404.html'];
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  const footer = document.querySelector('footer');
  for (const summary of footer.querySelectorAll('summary')) {
    if (summary.getBoundingClientRect().height < 56) errors.push('Small footer summary');
  }
  for (const link of footer.querySelectorAll('a')) {
    if(link.getBoundingClientRect().width && (link.getBoundingClientRect().right>innerWidth || link.scrollWidth>link.clientWidth+1)) errors.push('Footer overflow');
    if (getComputedStyle(link).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  }
  if (footer.querySelector('.big').scrollWidth > footer.querySelector('.big').clientWidth + 1) errors.push('Wordmark overflow');
  for (const el of scope.querySelectorAll('h1,h2,h3,summary,nav a,.word')) {
    if (el.checkVisibility() && el.offsetWidth > 0 && el.scrollWidth > el.clientWidth + 1) errors.push('Text overflow '+el.innerText);
  }
  return errors;
}

async function inspectReferences(servicePage) {
  const errors = [];
  const urls = new Set();
  const published = new URL(document.querySelector('link[rel=canonical]').href);
  const path = location.pathname === '/index.html' ? '/' : location.pathname;
  const missing = path === '/404.html';
  if (published.pathname !== path || document.querySelector('meta[property="og:url"]')?.content !== published.href) {
    errors.push('Canonical or social URL mismatch');
  }
  if (missing && !document.querySelector('meta[name="robots"][content="noindex"]')) errors.push('Indexable error page');
  for (const tag of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    if (document.querySelector(tag)?.content !== published.origin + '/images/whatsapp-preview.jpg') errors.push('Incorrect preview ' + tag);
  }
  const expected = new URL('https://wa.me/971527367418');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello SajaaS, ")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971527367418') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=SajaaS%20Designer%20Boutique%20Mona%20Residence%20Al%20Qusais%20Dubai') errors.push('Incorrect Maps link');
    if (url.origin === published.origin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) checkReference(item, document.baseURI, el.tagName === 'A');
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  for(const el of document.querySelectorAll('.hero-copy,.hero-copy *:not(svg,path),header .quick a,header .word,header button.toggle')){
    const style=getComputedStyle(el);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none') errors.push('Box behind '+el.tagName);
  }
  const floating = document.querySelector('a.float[hidden][inert]');
  if (!floating || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with SajaaS Designer Boutique on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const messages = {
    "404": "I couldn't find the page I was looking for. Could you help me?",
    "index": "I'd like to plan an outfit.",
    "boutique": "I saw The boutique and would like help choosing a service.",
    "services/designer-wear": "I'd like to ask about Designer wear.",
    "services/custom-outfits": "I'd like to ask about Custom outfits.",
    "services/saree-blouses": "I'd like to ask about Saree blouses.",
    "services/embroidery": "I'd like to ask about Embroidery & embellishment.",
    "fabric-to-fitting": "I read From fabric to fitting and would like to plan a visit.",
    "choosing-fabric": "I read Choosing fabric & embellishment and would like advice on cloth.",
    "style-inspiration": "I'd like to discuss a detail from Style inspiration.",
    "about": "I read the About page and would like to know more about the boutique.",
    "faq": "I have a question after reading FAQ & ordering.",
    "contact": "I'm on the Contact page and would like to arrange a visit."
};
  const route = location.pathname.slice(1).replace(/\.html$/, '') || 'index';
  for (const link of document.querySelectorAll('a[href*="wa.me"]')) {
    if (new URL(link.href).searchParams.get('text') !== 'Hello SajaaS, ' + messages[route]) errors.push('Incorrect page prefill');
  }
  const social = "https://www.instagram.com/sajaasboutique/";
  const instagram = [...document.querySelectorAll('a[href*="instagram"]')];
  if (!document.querySelector('footer a[href*="instagram"]') ||
      instagram.some(a => a.href!==social || a.target!=='_blank' || !a.relList.contains('noopener') ||
        (!a.closest('footer') && route !== 'contact')) ||
      (route==='contact')!==!!document.querySelector('main a[href*="instagram"]')) errors.push('Instagram link');
  for (const a of document.links) {
    if (a.origin !== location.origin && !['www.google.com','wa.me'].includes(a.hostname) && a.protocol!=='tel:' && a.href!==social) errors.push('Unexpected external destination');
  }
  const preloads = [...document.querySelectorAll('link[rel=preload][as=image]')];
  const sources = [...document.querySelectorAll('.hero picture source,.hero img')];
  if (missing ? sources.length || preloads.length : !sources.length) errors.push('Incorrect hero media');
  if (preloads.length !== sources.length || sources.some(source =>
    !preloads.some(link => link.imageSrcset === source.srcset && link.imageSizes === source.sizes &&
      link.fetchPriority === 'high' && (!source.media || link.media === source.media)))) {
    errors.push('Mismatched hero preload');
  }
  if (!missing && preloads.filter(link => matchMedia(link.media || 'all').matches).length !== 1) {
    errors.push('Expected one active hero preload');
  }
  const fonts = [...document.querySelectorAll('link[rel=preload][as=font][type="font/woff2"][crossorigin]')];
  const faces = path === '/' ? ['signature', 'display', 'body'] : ['display', 'body'];
  if (fonts.length !== faces.length || !faces.every(face =>
    fonts.some(link => link.href === location.origin + '/fonts/' + face + '.woff2'))) errors.push('Incorrect above-the-fold fonts');
  if (document.querySelector('.hero :is(button,.primary,a[href*="wa.me"])')) errors.push('Unexpected hero action');
  if (document.querySelectorAll('.hero h1').length!==1 || document.querySelectorAll('.hero p').length!==1) errors.push('Hero structure');
  if (!document.querySelector('button.toggle[aria-controls="menu"][aria-expanded="false"][aria-label="Open menu"]') || !document.querySelector('dialog#menu')) errors.push('Menu contract');
  if (route==='fabric-to-fitting' && document.querySelectorAll('.step').length!==8) errors.push('Fitting sequence');
  if (route==='faq' && document.querySelectorAll('main details').length!==9) errors.push('Missing questions');
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length !== 1 || ratings[0][0] !== '4.7 on Google' ||
      !document.querySelector('.closing').innerText.includes('4.7 on Google')) errors.push('Incorrect or misplaced rating');
  const tel = document.querySelector('.closing a[href="tel:+971527367418"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const el of document.querySelectorAll('footer summary')) if(el.getBoundingClientRect().height<44) errors.push('Small footer summary');
  for(const el of document.querySelectorAll('footer a')) if(getComputedStyle(el).textDecorationLine.includes('underline')) errors.push('Footer underline at rest');
  if(!document.querySelector('footer .big[aria-hidden="true"]')) errors.push('Missing decorative wordmark');
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = ["/index.html", "/boutique.html", "/services/designer-wear.html", "/services/custom-outfits.html", "/services/saree-blouses.html", "/services/embroidery.html", "/fabric-to-fitting.html", "/choosing-fabric.html", "/style-inspiration.html", "/about.html", "/faq.html", "/contact.html"];
  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
    if(r.bottom>el.closest('.step').querySelector('.caption').getBoundingClientRect().top) errors.push('Step must start with image');
  }
  if (servicePage) {
    for (const selector of ['.introduction','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (document.querySelectorAll('.step').length !== (location.pathname.endsWith('custom-outfits.html') ? 4 : 3) || document.querySelectorAll('main details').length !== 5) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello SajaaS, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  // The local server allowlists the public pages and their assets.
  browser = await chromium.launch({timeout:1800000,executablePath,args:['--no-sandbox']});
  for (const file of routes) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      page.setDefaultTimeout(1800000);
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (width === widths[0]) (await page.evaluate(inspectReferences, servicePage)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      if (width === 390) {
        for(const disclosure of await page.locator('details').all()) {
          await disclosure.evaluate(el=>el.open=true);
          (await page.evaluate(inspectLayout)).forEach(report);
          (await page.evaluate(inspectContrast)).forEach(report);
          await disclosure.evaluate(el=>el.open=false);
        }
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').offsetHeight - 18));
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Link active before hero fully out');
      await page.evaluate(() => scrollTo(0, document.querySelector('.hero').offsetHeight + 10));
      await floating.waitFor({state:'visible'});
      if (await floating.evaluate(el => el.inert || el.tagName!=='A' || el.offsetWidth < 44 || el.offsetHeight < 44 || !document.querySelector('header.past-hero'))) report('Invalid floating link or header after hero');
      if (width===390 && file==='choosing-fabric.html') {
        const tabs = page.getByRole('tab');
        if(await tabs.count()!==3) report('Missing fabric tabs');
        await tabs.first().focus();
        for(const [key,index] of [['ArrowRight',1],['End',2],['ArrowRight',0],['ArrowLeft',2],['Home',0]]) {
          await page.keyboard.press(key);
          const current = tabs.nth(index);
          if (await current.getAttribute('aria-selected')!=='true' || !(await page.locator('#panel-'+(index+1)).isVisible())) report('Tab key failed: '+key);
          (await page.evaluate(inspectLayout)).forEach(report);
          (await page.evaluate(inspectContrast)).forEach(report);
        }
      }
      if (width===390 && file==='index.html') {
        await page.emulateMedia({reducedMotion:'reduce'});
        for(const direction of ['Next','Previous']) {
          for(let i=0;i<3;i++) {
            const button = page.getByRole('button',{name:direction+' service'});
            await button.click();
            await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
            const active = await page.locator('#wardrobe .length:not(.partial) h3').allTextContents();
            const expected = ['Designer wear','Custom outfits','Saree blouses','Embroidery & embellishment'];
            if(active.length!==1 || active[0]!==expected[direction==='Next' ? i+1 : 2-i]) report('Service carousel caption mismatch '+active);
          }
          if(!(await page.getByRole('button',{name:direction+' service'}).isDisabled())) report('Service carousel did not reach end');
        }
      }
      if (servicePage && width===390 && await page.locator('.reel figure').count()>1) {
        
        await page.getByRole('button',{name:'Next detail'}).click();
        await page.waitForFunction(()=>document.querySelector('.reel').scrollLeft>100);
        await page.getByRole('button',{name:'Previous detail'}).click();
        await page.waitForFunction(()=>document.querySelector('.reel').scrollLeft<2);
      }
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await floating.waitFor({state:'visible'});
      await inspectDetails(page, report, servicePage);
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    for(const width of [768,1280]) {
      const page = await browser.newPage({viewport:{width,height:900}});
      page.setDefaultTimeout(1800000);
      await page.goto(origin + route);
      await page.evaluate(()=>document.fonts.ready);
      (await page.evaluate(inspectContrast)).forEach(message=>issues.push(route+' '+width+': '+message));
      const errors = await page.evaluate(()=>{
        const failures=[];
        const mark=document.querySelector('footer .big');
        if(mark.scrollWidth>mark.offsetWidth+1) failures.push('Desktop wordmark overflow');
        if (document.documentElement.scrollWidth>innerWidth) failures.push('Overflow');
        const visible = document.querySelector('footer .columns');
        if (visible.children.length!==3 || !visible.offsetHeight || document.querySelector('footer .compact').offsetHeight) failures.push('Desktop footer');
        for(const a of visible.querySelectorAll('a')) if(a.offsetHeight<44 || a.offsetWidth<44 || getComputedStyle(a).textDecorationLine!=='none' || a.scrollWidth>a.offsetWidth+1) failures.push('Footer links');
        for(const [i,step] of [...document.querySelectorAll('.step')].entries()) {
          const img = step.querySelector('picture').getBoundingClientRect();
          const label = step.querySelector('.caption').getBoundingClientRect();
          if (Math.abs(img.width/img.height-.8)>.015 || (img.left<label.left)!==(i%2===0)) failures.push('Step layout');
        }
        return failures;
      });
      issues.push(...errors.map(e=>route+' '+width+': '+e));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    console.log(route, widths.join('/'));
  }
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + routes.length + ' URLs including /, /index.html and /404.html, rendered contrast, links, menu, footer, hero, rating and page-specific WhatsApp anchors');
process.exitCode = issues.length ? 1 : 0;
