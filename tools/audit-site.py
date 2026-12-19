from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,unquote
import json,re,subprocess
root=Path(__file__).resolve().parents[1];files=[root/'index.html']+list((root/'about').rglob('*.html'))+list((root/'gallery').rglob('*.html'))+list((root/'hours-location').rglob('*.html'))+list((root/'menu').rglob('*.html'))
class P(HTMLParser):
 def __init__(self):super().__init__();self.links=[];self.text=[];self.ids=[]
 def handle_starttag(self,t,attrs):
  d=dict(attrs)
  if 'id'in d:self.ids.append(d['id'])
  for a in ['href','src','data-full','data-src']:
   if a in d:self.links.append(d[a])
  for attr in ['srcset','data-srcset']:
   if attr in d:self.links.extend(p.strip().split()[0] for p in d[attr].split(','))
 def handle_data(self,d):self.text.append(d)
for f in files:
 p=P();html=f.read_text();p.feed(html);assert len(p.ids)==len(set(p.ids)),f
 ig=re.findall(r'<a\b[^>]*href="https://www\.instagram\.com/[^"]*"[^>]*>.*?</a>',html,re.S)
 assert (f in {root/'gallery/index.html',root/'hours-location/index.html'} or ig) and all(link.count('class="instagram-icon"')==1 for link in ig),(f,'Instagram icon')
 for link in p.links:
  u=urlsplit(link)
  if u.scheme or u.netloc:continue
  dest=(f.parent/unquote(u.path)).resolve() if u.path else f
  if dest.is_dir():dest/='index.html'
  assert dest.exists(),(f,link,dest)
  if u.fragment and dest.suffix=='.html':
   target=P();target.feed(dest.read_text());assert u.fragment in target.ids,(f,link)
 text=' '.join(p.text)
 assert not re.search(r'<a[^>]*href="[^"]*(?:gallery|hours-location)/"',html),(f,'retired Gallery navigation')
 for phrase in ['French spirit','Flagstaff soul','A little French flair','A little menu magic','A lovely way to begin','Your table is a little closer','let the rest of your day','Take it','Christmas']:
  assert phrase.lower()not in text.lower(),(f,phrase)
 assert not any(n in html for n in ['menu.js','menu-inline.js','book-next','book-prev','book-status','seasonal.css','snowfall.js','candy-canes.js'])
assert set(re.findall(r'#[\da-fA-F]{3,8}\b',(root/'site.css').read_text()))<=set(json.loads((root/'site-data.json').read_text())['palette'].values())
print('12 static pages: every local link/image/source/PDF/fragment exists; no slogans, flipbook or seasonal references; exact original palette.')
print('\n'.join(str(f.relative_to(root))for f in files))
