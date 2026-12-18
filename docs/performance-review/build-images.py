from PIL import Image
from pathlib import Path
root=Path(__file__).resolve().parents[2]
out=root/'images'
jobs={'foret-owner-header.png':([640,960,1227],94,False),'foret-story-counter-original.png':([480,640,916],92,False),'foret-transparent-logo.png':([190,380,760],100,True)}
for name in ['guest-latte-clear.webp','guest-avocado-clear.webp','two-coffees.jpg','guest-brioche-clear.webp','guest-matcha-clear.webp','guest-toast-clear.webp']:jobs[name]=([400,800],90,False)
for name,(widths,quality,lossless) in jobs.items():
 im=Image.open(root/'images'/name)
 for width in widths:
  result=im.resize((width,round(im.height*width/im.width)),Image.Resampling.LANCZOS)
  target=out/(Path(name).stem+'-'+str(width)+'.webp');result.save(target,'WEBP',quality=quality,lossless=lossless,method=6)
  print(target.name,target.stat().st_size)
