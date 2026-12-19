#!/usr/bin/env python3
"""Generate ordinary static pages from menu-data.json and site-data.json. No build required to serve."""
from pathlib import Path
from html import escape
import json
ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT/'site-data.json').read_text())
MENU = json.loads((ROOT/'menu-data.json').read_text())
def e(value): return escape(str(value), quote=True)
def icon(): return '<svg class="arrow-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14"/></svg>'
def image(meta, prefix, primary=False, sizes=None):
    attrs = dict(meta)
    if attrs.get('data-full'): attrs['data-full'] = prefix+attrs['data-full']
    attrs['src'] = prefix+attrs['src']
    if attrs.get('srcset'):
        attrs['srcset'] = ', '.join(prefix+part.strip() for part in attrs['srcset'].split(','))
    attrs['loading'] = 'eager' if primary else 'lazy'
    attrs.pop('fetchpriority',None)
    if primary: attrs['fetchpriority']='high'
    elif attrs.get('data-full'): attrs['fetchpriority']='low'
    attrs['decoding']='async'
    if sizes: attrs['sizes']=sizes
    return '<img '+ ' '.join(f'{k}="{e(v)}"' for k,v in attrs.items())+'>'
def instagram_icon(prefix):
    return f'<img class="instagram-icon" src="{prefix}images/instagram-color.svg" width="24" height="24" alt="" aria-hidden="true">'
def nav(prefix, active):
    links=[('Home','home',''),('Menu','menu','menu/'),('About','about','about/'),('Hours & Location','location','#hours-location')]
    return ''.join(f'<a href="{e(prefix+url)}"'+(' aria-current="page"' if key==active else '')+f'>{e(label)}</a>' for label,key,url in links)+f'<a href="{e(DATA["instagram"])}" target="_blank" rel="noopener noreferrer">{instagram_icon(prefix)} Instagram {icon()}<span class="sr-only"> (opens in a new tab)</span></a>'
def header(prefix, active):
    logo=dict(DATA['logo']);logo['sizes']='112px';logo.pop('loading',None)
    # The small brand mark uses normal browser defaults; explicit eager/high priority is reserved for hero photos.
    brand=image(logo,prefix).replace(' loading="lazy"','')
    return f'''<header class="site-header"><div class="header-inner"><a class="image-logo" href="{prefix}" aria-label="Forêt home">{brand}</a><nav class="desktop-nav" aria-label="Main navigation">{nav(prefix,active)}</nav><details class="mobile-navigation"><summary aria-label="Open navigation menu">Menu <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18M3 12h18M3 17h18"/></svg></summary><nav aria-label="Mobile navigation">{nav(prefix,active)}</nav></details></div></header>'''
def footer(prefix):
    return f'''<footer class="site-footer"><div class="wrap"><div class="footer-main"><a class="footer-logo" href="{prefix}" aria-label="Forêt home"><img src="{prefix}images/foret-flg-footer.svg" alt="Forêt FLG" width="144" height="144" loading="lazy"></a><address>{e(DATA['address'][0])}<br>{e(DATA['address'][1])}<br><a href="{DATA['telephone_href']}">{e(DATA['telephone'])}</a></address><div class="footer-links"><a href="{prefix}#hours-location">Hours &amp; Location</a><a href="{DATA['instagram']}" target="_blank" rel="noopener noreferrer">{instagram_icon(prefix)} Instagram {icon()}<span class="sr-only"> (opens in a new tab)</span></a></div></div><div class="footer-bottom"><span>© 2026 Forêt. All rights reserved.</span><a href="#main">Back to top ↑</a></div></div></footer>'''
# pagereveal can precede deferred scripts; observe native aborts before first render.
TRANSITION_EVENTS = """<script>(()=>{let restore=()=>{};for(const type of ['pageswap','pagereveal'])addEventListener(type,event=>{const transition=event.viewTransition;if(type==='pageswap')restore();if(!transition)return;transition.ready.catch(()=>{});transition.finished.catch(()=>{});transition.updateCallbackDone.catch(()=>{});if(type==='pagereveal'){const elements=[document.documentElement,document.querySelector('.site-header')].filter(Boolean);for(const element of elements)element.style.viewTransitionName='none';const cleanup=()=>{for(const element of elements)element.style.removeProperty('view-transition-name');if(restore===cleanup)restore=()=>{};};restore=cleanup;transition.finished.then(cleanup,cleanup);}});addEventListener('unhandledrejection',event=>{if(event.reason?.name==='InvalidStateError'&&event.reason.message==='Transition was aborted because of invalid state. ViewTransition opt-in disabled')event.preventDefault();});})();</script><noscript><style>@view-transition{navigation:none}</style></noscript>"""
def shell(file, title, active, content, description, gallery=False):
    prefix='../'*len(Path(file).parent.parts) or './'
    html=f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8">{TRANSITION_EVENTS}<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#ffffff"><meta name="description" content="{e(description)}"><title>{e(title)} | Forêt Flagstaff</title><link rel="stylesheet" href="{prefix}site.css?v=7"></head>
<body data-page="{active}" data-root="{prefix}"><a class="skip" href="#main">Skip to content</a>{header(prefix,active)}<main id="main" tabindex="-1">{content}</main>{footer(prefix)}<script src="{prefix}navigation.js?v=3" defer></script>'''+(f'<script src="{prefix}hero-slideshow.js?v=1" defer></script><script src="{prefix}gallery.js?v=4" defer></script>' if gallery else '')+'</body></html>\n'
    target=ROOT/file;target.parent.mkdir(parents=True,exist_ok=True);target.write_text(html)
def menu_page(file, category):
    prefix='../'*len(Path(file).parent.parts)
    categories=''.join(f'<a href="{prefix}menu/{p["slug"]}/"'+(' aria-current="page"' if p['slug']==category['slug'] else '')+f'>{e(p["title"])}</a>' for p in MENU)
    items=[]
    for item in category['items']:
        price=item['price'] if item['price']=='MKT' else '$'+item['price']
        items.append('<article class="menu-item"><div class="item-line"><h2>'+e(item['name'])+'</h2><span class="item-price">'+e(price)+'</span></div>'+('<p class="item-diet">'+e(item['diet'])+'</p>' if item.get('diet') else '')+('<p class="item-description">'+e(item['desc'])+'</p>' if item.get('desc') else '')+'</article>')
    advisories=''.join('<p>'+e(note)+'</p>' for note in DATA['advisories'])
    content=f'''<div class="wrap menu-page"><div class="page-heading"><p class="eyebrow">Menu</p><h1>{e(category['title'])}</h1>{'<p class="menu-subtitle">'+e(category['subtitle'])+'</p>' if category.get('subtitle') else ''}</div><nav class="menu-categories" aria-label="Menu categories">{categories}</nav><section class="menu-items" aria-label="{e(category['title'])} items">{''.join(items)}</section>{'<p class="syrup-note">'+e(category['extra'])+'</p>' if category.get('extra') else ''}<div class="menu-advisories">{advisories}<p>{e(DATA['menu_notice'])}</p><a class="text-link" href="{prefix}foret-menu.pdf" target="_blank" rel="noopener">Download original menu PDF {icon()}<span class="sr-only"> (opens in a new tab)</span></a></div></div>'''
    shell(file,category['title']+' menu','menu',content,category['title']+' menu at Forêt in downtown Flagstaff.')
def hero_slideshow():
    slides=[dict(DATA['hero'],focal_desktop='50% 40%',focal_mobile='50% 42%')]+DATA['hero_slides']
    artwork=[];buttons=[]
    for i,meta in enumerate(slides):
        photo={k:v for k,v in meta.items() if not k.startswith('focal_')}
        tag=image(photo,'./',i==0,'100vw')
        if i: tag=tag.replace(' src=', ' data-src=').replace(' srcset=', ' data-srcset=').replace(' loading="lazy"','')
        artwork.append(f'<div class="hero-slide{" is-current" if i==0 else ""}" data-slide="{i}" aria-hidden="{"false" if i==0 else "true"}" style="--focal-desktop:{meta["focal_desktop"]};--focal-mobile:{meta["focal_mobile"]}">{tag}</div>')
        buttons.append(f'<button type="button" class="hero-indicator" aria-label="Show photo {i+1} of {len(slides)}: {e(meta["alt"])}" aria-pressed="{"true" if i==0 else "false"}" data-select="{i}"><span aria-hidden="true"></span></button>')
    return '<section class="home-hero" aria-label="Photographs of Forêt" aria-roledescription="carousel">'+''.join(artwork)+'<div class="hero-controls" hidden><div class="hero-indicators" role="group" aria-label="Choose a photograph">'+''.join(buttons)+'</div><button class="hero-playback" type="button" aria-label="Pause slideshow"><svg class="hero-pause-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><svg class="hero-play-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7Z"/></svg></button></div><span class="hero-status sr-only" aria-live="polite" aria-atomic="true"></span></section>'

def build():
    prefix='./'
    home=f'''{hero_slideshow()}<section class="wrap home-intro"><div><p class="eyebrow">Downtown Flagstaff</p><h1>A French-inspired café.</h1></div><div><p>Coffee, pastries, breakfast and lunch at 2 S Beaver Street.</p><div class="actions"><a class="text-link" href="./menu/">Menu {icon()}</a><a class="text-link" href="./#hours-location">Hours &amp; Location {icon()}</a></div></div></section>'''

    prefix='../'
    about=f'''<section class="wrap about-page"><div class="about-photo">{image(DATA['interior'],'../',True,'(max-width: 760px) calc(100vw - 40px), 48vw')}</div><div class="about-copy"><p class="eyebrow">Flagstaff, Arizona</p><h1>About forêt</h1><p>forêt is a French-inspired café in downtown Flagstaff, serving coffee, fresh pastries, breakfast and lunch on South Beaver Street.</p><div class="actions"><a class="text-link" href="../menu/">Menu {icon()}</a><a class="text-link" href="../#hours-location">Hours &amp; Location {icon()}</a></div><a class="text-link" href="{DATA['instagram']}" target="_blank" rel="noopener noreferrer">{instagram_icon(prefix)} Instagram {icon()}<span class="sr-only"> (opens in a new tab)</span></a></div></section>'''
    shell('about/index.html','About','about',about,'About forêt, a French-inspired café on South Beaver Street in downtown Flagstaff.')
    tiles=[]
    for meta in DATA['gallery']:
        tiles.append(f'<button type="button" class="gallery-photo" aria-label="Enlarge: {e(meta["alt"])}">{image(meta,"./",False,"(max-width: 600px) calc(100vw - 40px), (max-width: 960px) calc((100vw - 88px) / 2), (max-width: 1480px) calc((100vw - 144px) / 3), 445px").replace("<img ", "<img hidden ", 1)}</button>')
    home += '<section class="wrap home-gallery" id="gallery" aria-label="Café photographs"><div class="photo-grid">'+''.join(tiles)+'</div><noscript><style>.photo-grid img[hidden]{display:block}</style></noscript></section>'

    # Static hosting fallback; production can use an exact Nginx 301 instead.
    (ROOT/'gallery').mkdir(exist_ok=True)
    (ROOT/'gallery/index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=../#gallery"><title>Photos | Forêt Flagstaff</title></head><body><p>The photos are now on the home page. <a href="../#gallery">View photos</a>.</p></body></html>\n''')
    prefix='./'
    location=f'''<section class="wrap home-location" id="hours-location" aria-labelledby="location-title"><div class="page-heading"><h2 id="location-title">Hours &amp; Location</h2></div><div class="location-grid"><section><h3>Address</h3><address>{e(DATA['address'][0])}<br>{e(DATA['address'][1])}</address><a class="text-link" href="{e(DATA['directions'])}" target="_blank" rel="noopener noreferrer">Directions {icon()}<span class="sr-only"> (opens in a new tab)</span></a></section><div><section class="location-detail"><h3>Hours</h3><p>{e(DATA['hours'])}</p></section><section class="location-detail"><h3>Contact</h3><a href="{DATA['telephone_href']}">{e(DATA['telephone'])}</a><br><a class="text-link" href="{DATA['instagram']}" target="_blank" rel="noopener noreferrer">{instagram_icon(prefix)} Instagram {icon()}<span class="sr-only"> (opens in a new tab)</span></a></section></div></div></section>'''
    location=location.removesuffix('</section>')+f'<iframe class="location-map" title="Google Maps: Forêt at 2 S Beaver Street, Flagstaff" src="{e(DATA["map_embed"])}" width="1200" height="420" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></section>'
    home += location
    shell('index.html','Home','home',home,'Forêt is a French-inspired café in downtown Flagstaff, serving coffee, pastries, breakfast and lunch.',True)
    (ROOT/'hours-location').mkdir(exist_ok=True)
    (ROOT/'hours-location/index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0; url=../#hours-location"><title>Hours &amp; Location | Forêt Flagstaff</title></head><body><p>Hours and location are now on the home page. <a href="../#hours-location">View hours and location</a>.</p></body></html>\n''')
    menu_page('menu/index.html',MENU[0])
    for category in MENU: menu_page('menu/'+category['slug']+'/index.html',category)
if __name__=='__main__': build()
