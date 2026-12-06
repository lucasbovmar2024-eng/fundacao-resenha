"""Cópias de leitura. As imagens originais permanecem como fontes no repositório."""
from pathlib import Path
from PIL import Image, ImageOps
import json
root=Path(__file__).resolve().parent.parent
out=root/'assets'/'optimized'
out.mkdir(parents=True,exist_ok=True)
records={}
for path in sorted(root.glob('*.png')):
    image=ImageOps.exif_transpose(Image.open(path))
    if image.mode not in ('RGB','RGBA'): image=image.convert('RGBA' if 'transparency' in image.info else 'RGB')
    plan=any(word in path.stem for word in ('planta','mapa','prancha','equipamento','traje','arsenal'))
    # Plantas mantêm a resolução de origem até 2400 px. Fotos e cenas até 1800 px.
    image.thumbnail((2400,2400) if plan else (1800,1800),Image.Resampling.LANCZOS)
    target=out/(path.stem+'.webp')
    image.save(target,'WEBP',quality=94 if plan else 88,method=6)
    records[path.name]={'src':target.relative_to(root).as_posix(),'width':image.width,'height':image.height,'before':path.stat().st_size,'after':target.stat().st_size}
(out/'manifest.json').write_text(json.dumps(records,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
dimensions={}
for path in [*root.glob('*.webp'),*root.glob('*.jpg')]:
    with Image.open(path) as image: dimensions[path.name]={'width':image.width,'height':image.height}
dimensions.update({x['src']:{'width':x['width'],'height':x['height']} for x in records.values()})
(out/'dimensions.json').write_text(json.dumps(dimensions,separators=(',',':')),encoding='utf-8')
print(json.dumps({'converted':len(records),'before':sum(x['before'] for x in records.values()),'after':sum(x['after'] for x in records.values())}))
