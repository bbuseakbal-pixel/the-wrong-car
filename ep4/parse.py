import re,json
TONE={'uykulu':'sleepy','şaşkın':'shocked','sinirli':'angry','kendinden emin':'confident','bıkkın':'annoyed','alaycı':'smug, teasing','kararlı':'determined','dalgın':'thoughtful, soft','acı bir gülümseme':'bittersweet','meraklı':'curious','doğal':'natural','heyecanlı':'excited','utangaç':'embarrassed, flustered','neşeli':'cheerful','fısıltıyla':'whispering','gülerek':'laughing softly','korkmuş':'scared','gergin':'nervous','sıcak':'warm','soğuk':'cold','kibar':'polite','yalan söyleyerek':'hesitant','birlikte':'','tereddütlü':'hesitant','sesi yumuşayarak':'softening','iç ses':'inner thoughts, soft and intimate','saklandığı yerden':'calling out','telefonda':'on the phone','bağırarak':'shouting','sessizce':'quietly','gülümseyerek':'smiling','neredeyse gülümseyerek':'almost smiling','sakin ama titreyen sesle':'calm but trembling voice','sıcak ama kararlı':'warm but firm',"Nina'ya":''}
SP={'Nina':'nina','Harry':'harry','Emma':'emma','Jake':'jake','Olivia':'olivia','Annem':'mom','Bay Blackwood':'dad','Chloe':'chloe'}
lines=[];scene=0
for l in open('docs/Bolum-04-Senaryo.md'):
    if l.startswith('## SAHNE'): scene+=1; n=0; continue
    m=re.match(r'\*\*([^*]+)\*\* \*\(([^)]*)\)\*: (.+)',l.strip())
    if not m: continue
    who,tone,text=m.groups()
    for w in [x.strip() for x in who.split(',')]:
        if w not in SP: continue
        n+=1
        tags=[TONE.get(t.strip(),t.strip()) for t in tone.split(',')]
        lines.append({'id':f'E4_S{scene}_{n:02d}','scene':scene,'sp':SP[w],'tone':', '.join(t for t in tags if t),'text':text.strip(),'inner':'iç ses' in tone})
json.dump(lines,open('ep4/lines.json','w'),ensure_ascii=False,indent=1)
from collections import Counter
print(len(lines),Counter(l['sp'] for l in lines))
print(sum(len(l['text']) for l in lines),'chars')
