import json, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, PageBreak, KeepTogether
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
D='/usr/share/fonts/truetype/dejavu/'
pdfmetrics.registerFont(TTFont('S',D+'DejaVuSans.ttf')); pdfmetrics.registerFont(TTFont('SB',D+'DejaVuSans-Bold.ttf'))

from reportlab.lib.fonts import addMapping
addMapping('S',0,0,'S');addMapping('S',1,0,'SB');addMapping('S',0,1,'S');addMapping('S',1,1,'SB')
data=json.load(open(sys.argv[1]))
ACC=colors.HexColor('#c2185b'); INK=colors.HexColor('#222222'); GR=colors.HexColor('#666666')
COL={'Nina':'#e57373','Harry':'#5c6bc0','Emma':'#f06292','Olivia':'#8e24aa','Annem':'#ff8f00','Jake':'#1e88e5','Öğrenci':'#43a047','Kız 1':'#26a69a','Kız 2':'#26a69a'}
def st(**k):
    b=dict(fontName='S',fontSize=10,leading=13.5,textColor=INK); b.update(k); return ParagraphStyle('x',**b)
H1=st(fontName='SB',fontSize=24,leading=30,textColor=ACC); H2=st(fontName='SB',fontSize=15,leading=20,textColor=ACC,spaceBefore=6)
P=st(); SM=st(fontSize=8.5,leading=11,textColor=GR); CELL=st(fontSize=9.5,leading=12.5); FILE=st(fontName='SB',fontSize=9.5)
def foot(c,d):
    c.saveState();c.setFont('S',8);c.setFillColor(GR)
    c.drawString(18*mm,10*mm,'THE WRONG CAR · Bölüm 1 · Seslendirme Metni');c.drawRightString(192*mm,10*mm,f'Sayfa {d.page}');c.restoreState()
doc=SimpleDocTemplate(sys.argv[2],pagesize=A4,leftMargin=18*mm,rightMargin=18*mm,topMargin=16*mm,bottomMargin=18*mm,title='The Wrong Car - Bölüm 1 Seslendirme')
s=[]
total=sum(len(x['lines']) for x in data)
s+= [Paragraph('THE WRONG CAR',H1),Paragraph('Bölüm 1: İlk Hata · Seslendirme Metni (çizgi film versiyonu)',st(fontName='SB',fontSize=13,leading=17)),Spacer(1,8),
 Paragraph(f'Toplam <b>{total} replik</b>, 8 sahne.',P),Spacer(1,10),Paragraph('Nasıl kaydedilir?',H2)]
for t in ['Her repliği <b>ayrı bir ses dosyası</b> olarak kaydet ve dosyaya tablodaki adı ver: örneğin <b>S1_01.m4a</b>. Uzantı önemli değil (mp3, m4a, wav).',
 'Sessiz bir odada, telefonu ağzından bir karış uzakta tut. Başta ve sonda 1 saniye sessizlik bırak; kesmeyi ben yaparım.',
 'Bir repliği beğenmezsen tekrar söyle, en iyisini aynı adla kaydet.',
 '<b>İç ses</b> yazan replikler Nina\'nın düşünceleri: daha yakın, alçak ve sakin bir sesle, fısıldar gibi ama net söyle. Bu replikler tabloda mor renkle yazılı.',
 '“Ton” sütunu nasıl söyleneceğini anlatır. Doğal konuş, okuyormuş gibi değil.',
 'Dosyaları GitHub\'da <b>assets/vo_raw/</b> klasörüne yükle. Hepsini birden yüklemek zorunda değilsin; sahne sahne de olur.']:
    s.append(Paragraph('• '+t,P)); s.append(Spacer(1,3))
s.append(Paragraph('Karakterler ve dosyaları',H2))
chars={}
for x in data:
    for l in x['lines']: chars.setdefault(l['name'],[]).append(l['file'])
rows=[[Paragraph('<b>Karakter</b>',CELL),Paragraph('<b>Adet</b>',CELL),Paragraph('<b>Dosyalar</b>',CELL)]]
for n,f in sorted(chars.items(),key=lambda kv:-len(kv[1])):
    rows.append([Paragraph(f'<font color="{COL.get(n,"#333")}"><b>{n}</b></font>',CELL),Paragraph(str(len(f)),CELL),Paragraph(', '.join(f),SM)])
t=Table(rows,colWidths=[26*mm,14*mm,134*mm]);t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#dddddd')),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#f6e4ec')),('VALIGN',(0,0),(-1,-1),'TOP')]))
s.append(t); s.append(Paragraph('Birden fazla kişiyle kaydediyorsanız herkes kendi dosyalarını kaydedebilir. Küçük rolleri (Annem, Jake, Öğrenci, Kız 1, Kız 2) aynı kişiler farklı tonla seslendirebilir.',SM))
for x in data:
    s.append(PageBreak())
    s.append(Paragraph(f'SAHNE {x["n"]} · {x["title"]}',H2)); s.append(Paragraph(f'{x["location"]} · {x["time"]}',SM)); s.append(Spacer(1,6))
    rows=[[Paragraph('<b>Dosya</b>',CELL),Paragraph('<b>Kişi</b>',CELL),Paragraph('<b>Ton</b>',CELL),Paragraph('<b>Replik</b>',CELL),'✓']]
    for l in x['lines']:
        txt=l['text'].replace('&','&amp;').replace('<','&lt;')
        if l['inner']: txt='<font color="#7b1fa2">'+txt+'</font>'
        rows.append([Paragraph(l['file'],FILE),Paragraph(f'<font color="{COL.get(l["name"],"#333")}"><b>{l["name"]}</b></font>',CELL),Paragraph(l['tone'],SM),Paragraph(txt,CELL),''])
    t=Table(rows,colWidths=[16*mm,23*mm,30*mm,98*mm,7*mm],repeatRows=1)
    t.setStyle(TableStyle([('GRID',(0,0),(-1,-1),0.4,colors.HexColor('#dddddd')),('BACKGROUND',(0,0),(-1,0),colors.HexColor('#f6e4ec')),('VALIGN',(0,0),(-1,-1),'TOP'),('ROWBACKGROUNDS',(0,1),(-1,-1),[colors.white,colors.HexColor('#fafafa')]),('FONTNAME',(4,0),(4,0),'S')]))
    s.append(t)
doc.build(s,onFirstPage=foot,onLaterPages=foot)
