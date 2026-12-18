# Builds js/fooddb.js: every food with protein, kcal, carbs, fat, fibre and a served weight (for the grams switch).
# Sources: IFCT 2017 (NIN-ICMR, npm @ifct2017/compositions, unpacked to /tmp/ifct), USDA for fats/sugar and a few
# Western items, pack labels (via Open Food Facts India) for branded packets. Run: python3 tools/gen_fooddb2.py
import csv,json,re,statistics as st,sys,os
sys.path.insert(0,os.path.dirname(__file__))
R={x['Food Code; code']:x for x in csv.DictReader(open('/tmp/ifct/package/index.csv'))}
fl=lambda v:float(v) if v not in ('',None) else 0.0
def ifct(c):
  x=R[c];p,f,cb,fb=fl(x['Protein; protcnt']),fl(x['Total Fat; fatce']),fl(x['Carbohydrate; choavldf']),fl(x['Dietary Fiber; fibtg'])
  a=4*p+4*cb+9*f+2*fb;e=fl(x['Energy; enerc'])/4.184 or a
  if a>20 and abs(e-a)/a>.2:e=a  # a few IFCT energy values disagree with their own macros (e.g. N001)
  return(e,p,cb,f,fb)
SP={'oil':(884,0,0,100,0),'ghee':(876,0.3,0,99.5,0),'sugar':(387,0,100,0,0),'butter':(717,0.9,0.1,81,0),'honey':(304,0.3,82.4,0,0.2),
 'jam':(278,0.4,68.9,0.1,1.1),'cornflakes':(357,7.5,84,0.4,3.3),'pasta':(371,13,74.7,1.5,3.2),'tofu':(144,17.3,2.8,8.7,2.3),
 'icecream':(207,3.5,23.6,11,0.7),'sabudana':(358,0.2,88.7,0,0.9),'bread':(250,7.2,52.5,1.3,2)}
SP['curd']=ifct('L002')
MC=['E036','E037','E038','E039','E040','E041','E042'];SP['mango']=tuple(st.mean(ifct(c)[i] for c in MC) for i in range(5))
def per(code):
  if code in SP:return SP[code]
  if code.startswith('PER:'):return tuple(float(v) for v in code[4:].split(','))
  return ifct(code)
def calc(rec):
  t=[0]*5
  for c,g in rec:
    v=per(c)
    for i in range(5):t[i]+=v[i]*g/100
  return t
# served weight (g or ml) of one serving, for "I ate 200 g"
def sw_of(k,u,rec):
  if k in SW:return SW[k]
  plain=u.split('(')[0]
  m=re.search(r'(\d+)\s*(g|ml)\b',plain)
  if m:return int(m.group(1))
  for w,v in [('glass',250),('cup',150),('katori',150),('bowl',150),('plate',250)]:
    if w in plain:return v
  return round(sum(g for c,g in rec))
SW={'idli':100,'dosa':100,'mdosa':200,'puri':25,'bajra':40,'jowar':40,'ragi':40,'ptparatha':60,'pnparatha':90,'omelette':110,'anda_bh':140,
 'tikka':90,'samosa':90,'gjamun':40,'rasgulla':50,'naan':90,'tandoori':55,'thepla':40,'uttapam':150,'panipuri':120,'pavbhaji':350,
 'cholebhature':350,'vadapav':140,'tikki':120,'pakora':80,'momos':180,'cmomos':200,'eggroll':200,'chroll':230,'dhokla':120,'mvada':90,
 'kachori':60,'bhel':150,'sevpuri':140,'dahipuri':170,'papdichaat':200,'alluchaat':160,'dabeli':130,'chowmein':250,'manchurian':200,
 'springroll':120,'fries':115,'vburger':160,'cburger':180,'pizza':180,'sandwich':150,'pasta':250,'ptikka':150,'fishfry':90,
 'tandoorich':120,'grillch':80,'boiledegg':100,'gheeroti':42,'missi':45,'makki':60,'alooparatha2':110,'lachha':70,'kulcha':80,'bhatura':70,
 'breadomelette':160,'breadbutter':55,'cornflakes':185,'kofta':180,'rasmalai':90,'kulfi':60,'icecream':70,'mathri':30,'fruitchaat':200,
 'shrikhand':100,'mdhalwa':120,'sujihalwa':100,'gajar':150,'kheer':150,'jalebi':50,'besanchilla2':80,'friedrice':250,'eggfried':280,
 'dalchawal':300,'rajmachawal':300,'sabudana':200,'lemonrice':200,'curdrice':250,'sevai':200,'khichdi2':250,'biryani':300,'pulao':250}
sys.path.insert(0,'tools')
from gen_fooddb_src import N
from foods_extra import X
out={}
for k,en,hi,ue,uh,rec,cat,tags in N+X:
  if k in out:raise SystemExit('dup '+k)
  e,p,c,f,fb=calc(rec);sw=sw_of(k,ue,rec)
  out[k]=[en,hi,ue,uh,round(p,1),round(e),cat,tags,round(c,1),round(f,1),round(fb,1),sw]
# Plan foods (core.js F): carbs, fat, fibre to match their label/raw values. protein + kcal stay in F.
T=4.5
def cff(rec):e,p,c,f,fb=calc(rec);return[round(c,1),round(f,1),round(fb,1)]
MF={'curd':[18.4,10.4,0,400],'banana':[27,0.4,3.1,118],'dal':cff([('B010',30)])+[150],'roti':cff([('A019',30)])+[40],
 'sabzi':[8,5,3,150],'whey':[2.4,1.5,0,250],'milk':[11.8,7.5,0,250],'soya':[8.3,0.1,3.3,75],'paneer':[1.5,3.3,0,50],
 'egg':[0.4,4.8,0,50],'white':[0.2,0.1,0,33],'chicken':[0,1.8,0,50],'pb':[2.5,8.2,1,16],'kitkat':[18.1,7.3,0.4,28],
 'rice':[42.3,0.4,0.6,150],'poha':cff([('A011',40),('H012',10),('oil',T),('G017',20)])+[180],
 'paratha':cff([('A019',40),('F006',50),('ghee',T)])+[110],'chilla':cff([('B001',40),('oil',T)])+[90],
 'upma':cff([('A022',40),('oil',T),('G017',20)])+[200],'rajma':cff([('B020',30),('oil',T)])+[150],'chole':cff([('B002',30),('oil',T)])+[150],
 'sambhar':cff([('B021',20),('D076',40),('D031',40),('oil',T)])+[150],'khichdi':cff([('A015',25),('B010',25),('ghee',T)])+[250],
 'eggc':cff([('M001',100),('G017',30),('D076',40),('oil',T)])+[200],'chickc':[5,10,1,150],
 'oats':[26.5,2.8,4.2,40],'chickr':[0,2.6,0,75],'ricer':[39.9,0.3,0.7,150],'almond':[2.2,5,1.2,10],'walnut':[2.2,10.4,1.1,16],
 'honey':[5.8,0,0,7],'oil':[0,4.5,0,4.5]}
js="'use strict';\n// Everyday Indian foods for the food log. Built by tools/gen_fooddb2.py from IFCT 2017 (National Institute of Nutrition, ICMR)\n// raw-ingredient values, USDA for oil/ghee/sugar, and pack labels (via Open Food Facts India) for packets.\n// Each: [name EN, name HI, unit EN, unit HI, protein g, kcal, category, search words, carbs g, fat g, fibre g, served weight g/ml]\nconst FD={"+',\n'.join(json.dumps(k)+':'+json.dumps(v,ensure_ascii=False) for k,v in out.items())+"};\n"
js+="// Carbs, fat, fibre (g) and served weight for the plan foods in core.js F\nconst MACF="+json.dumps(MF)+";\n"
open('js/fooddb.js','w').write(js)
print(len(out),'foods')
for k,v in out.items():
  chk=4*v[4]+4*v[8]+9*v[9]
  if v[5]>20 and abs(chk-v[5])/v[5]>.2:print('kcal mismatch',k,v[5],round(chk))
