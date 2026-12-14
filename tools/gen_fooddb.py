import csv,json,statistics as st
R={x['Food Code; code']:x for x in csv.DictReader(open('/tmp/ifct/package/index.csv'))}
def g(c):x=R[c];return float(x['Energy; enerc'])/4.184,float(x['Protein; protcnt'])
SP={'oil':(884,0),'ghee':(876,0),'sugar':(387,0)}  # USDA per 100 g (IFCT leaves fat energy blank)
SP['curd']=g('L002')  # home dahi from full cow milk (same macros as the milk)
SP['mango']=(st.mean(g(c)[0] for c in ['E036','E037','E038','E039','E040','E041','E042']),st.mean(g(c)[1] for c in ['E036','E037','E038','E039','E040','E041','E042']))
def calc(rec):
  k=p=0
  for c,gm in rec:
    e,pr=SP[c] if c in SP else g(c);k+=e*gm/100;p+=pr*gm/100
  return round(p,1),round(k)
T=4.5 # 1 tsp oil/ghee
# key, en, hi, unit en, unit hi, recipe, cat, tags
N=[
('toor','Toor dal + tadka','अरहर दाल + तड़का','1 katori (30 g dry, 1 tsp ghee)','1 कटोरी (30 g सूखी, 1 चम्मच घी)',[('B021',30),('ghee',T)],'ghar','arhar tur daal dal pili'),
('masoor','Masoor dal + tadka','मसूर दाल + तड़का','1 katori (30 g dry, 1 tsp ghee)','1 कटोरी (30 g सूखी, 1 चम्मच घी)',[('B013',30),('ghee',T)],'ghar','lal daal dal lentil'),
('chanadal','Chana dal + tadka','चना दाल + तड़का','1 katori (30 g dry, 1 tsp ghee)','1 कटोरी (30 g सूखी, 1 चम्मच घी)',[('B001',30),('ghee',T)],'ghar','chana daal dal'),
('makhani','Dal makhani','दाल मखनी','1 katori (30 g dry, 2 tsp ghee, milk)','1 कटोरी (30 g सूखी, 2 चम्मच घी, दूध)',[('B004',25),('B020',5),('ghee',9),('L002',30)],'ghar','daal makhni urad'),
('kadhi','Kadhi','कढ़ी','1 katori (15 g besan, 150 g dahi, 1 tsp oil)','1 कटोरी (15 g बेसन, 150 g दही, 1 चम्मच तेल)',[('B001',15),('curd',150),('oil',T)],'ghar','kadi pakoda'),
('palak','Palak paneer','पालक पनीर','1 katori (50 g paneer, 1 tsp oil)','1 कटोरी (50 g पनीर, 1 चम्मच तेल)',[('C033',150),('L003',50),('oil',T)],'ghar','spinach saag'),
('matarp','Matar paneer','मटर पनीर','1 katori (50 g paneer, 1 tsp oil)','1 कटोरी (50 g पनीर, 1 चम्मच तेल)',[('L003',50),('D061',50),('D076',50),('oil',T)],'ghar','mutter peas'),
('bhurji','Paneer bhurji','पनीर भुर्जी','1 plate (75 g paneer, 1 tsp oil)','1 प्लेट (75 g पनीर, 1 चम्मच तेल)',[('L003',75),('G017',30),('D076',30),('oil',T)],'protein','paneer'),
('shahi','Shahi paneer','शाही पनीर','1 katori (75 g paneer, cashew, 2 tsp ghee)','1 कटोरी (75 g पनीर, काजू, 2 चम्मच घी)',[('L003',75),('H005',10),('ghee',9),('L002',50)],'ghar','butter paneer masala'),
('aloo','Aloo sabzi','आलू की सब्ज़ी','1 katori (150 g aloo, 1 tsp oil)','1 कटोरी (150 g आलू, 1 चम्मच तेल)',[('F006',150),('oil',T)],'ghar','potato sabji subzi'),
('alugobi','Aloo gobhi','आलू गोभी','1 katori (1 tsp oil)','1 कटोरी (1 चम्मच तेल)',[('F006',75),('D036',75),('oil',T)],'ghar','gobi cauliflower sabji'),
('baingan','Baingan bharta','बैंगन भर्ता','1 katori (1 tsp oil)','1 कटोरी (1 चम्मच तेल)',[('D031',150),('oil',T)],'ghar','brinjal bhartha'),
('patta','Patta gobhi sabzi','पत्ता गोभी','1 katori (1 tsp oil)','1 कटोरी (1 चम्मच तेल)',[('C015',150),('oil',T)],'ghar','cabbage band gobhi'),
('mixveg','Mix veg','मिक्स वेज','1 katori (1 tsp oil)','1 कटोरी (1 चम्मच तेल)',[('F002',40),('D061',40),('D036',40),('F006',30),('oil',T)],'ghar','sabji subzi'),
('anda_bh','Egg bhurji','अंडा भुर्जी','2 eggs, 1 tsp oil','2 अंडे, 1 चम्मच तेल',[('M001',100),('G017',30),('oil',T)],'protein','anda egg'),
('omelette','Omelette','ऑमलेट','2 eggs, 1 tsp oil','2 अंडे, 1 चम्मच तेल',[('M001',100),('oil',T)],'protein','anda egg omlet'),
('bchicken','Butter chicken','बटर चिकन','1 katori (100 g raw chicken, 2 tsp butter)','1 कटोरी (100 g कच्चा चिकन, 2 चम्मच मक्खन)',[('N003',100),('ghee',10),('L002',50),('D076',50)],'protein','murga murgh'),
('tikka','Chicken tikka','चिकन टिक्का','6 pieces (100 g raw)','6 पीस (100 g कच्चा)',[('N003',100),('curd',20),('oil',T)],'protein','murga murgh tandoori'),
('fish','Fish curry (rohu)','मछली करी','1 katori (100 g raw fish)','1 कटोरी (100 g कच्ची मछली)',[('S006',100),('D076',50),('oil',T)],'protein','machli machhi'),
('mutton','Mutton curry','मटन करी','1 katori (100 g raw, 2 tsp oil)','1 कटोरी (100 g कच्चा, 2 चम्मच तेल)',[('O001',100),('G017',30),('oil',9)],'protein','goat gosht meat'),
('biryani','Chicken biryani','चिकन बिरयानी','1 plate (75 g rice, 100 g chicken)','1 प्लेट (75 g चावल, 100 g चिकन)',[('A015',75),('N003',100),('oil',10),('G017',30)],'roti','biriyani murga'),
('pulao','Veg pulao','वेज पुलाव','1 plate (50 g rice, 1 tsp oil)','1 प्लेट (50 g चावल, 1 चम्मच तेल)',[('A015',50),('D061',20),('F002',20),('oil',5)],'roti','pulav chawal rice'),
('jeera','Jeera rice','जीरा राइस','1 katori (50 g raw rice, 1 tsp ghee)','1 कटोरी (50 g कच्चा चावल, 1 चम्मच घी)',[('A015',50),('ghee',T)],'roti','chawal rice'),
('ptparatha','Plain paratha','सादा पराठा','1 (40 g atta, 1 tsp ghee)','1 (40 g आटा, 1 चम्मच घी)',[('A019',40),('ghee',5)],'roti','parantha'),
('pnparatha','Paneer paratha','पनीर पराठा','1 (40 g atta, 30 g paneer)','1 (40 g आटा, 30 g पनीर)',[('A019',40),('L003',30),('ghee',5)],'roti','parantha'),
('puri','Puri','पूरी','1 puri (fried)','1 पूरी (तली)',[('A019',15),('oil',5)],'roti','poori'),
('bajra','Bajra roti','बाजरा रोटी','1 (30 g flour)','1 (30 g आटा)',[('A003',30)],'roti','millet bajre'),
('jowar','Jowar roti','ज्वार रोटी','1 (30 g flour)','1 (30 g आटा)',[('A005',30)],'roti','millet bhakri'),
('ragi','Ragi roti','रागी रोटी','1 (30 g flour)','1 (30 g आटा)',[('A010',30)],'roti','nachni millet'),
('dosa','Plain dosa','सादा डोसा','1 dosa, 1 tsp oil','1 डोसा, 1 चम्मच तेल',[('A015',30),('B003',10),('oil',T)],'roti','dosai'),
('mdosa','Masala dosa','मसाला डोसा','1 dosa with aloo','1 डोसा आलू के साथ',[('A015',30),('B003',10),('F006',100),('oil',9)],'roti','dosai'),
('idli','Idli','इडली','2 idli','2 इडली',[('A015',30),('B003',10)],'roti','idly'),
('sprouts','Moong sprouts chaat','अंकुरित मूंग','1 bowl (50 g dry moong)','1 कटोरी (50 g सूखी मूंग)',[('B011',50),('G017',20),('D076',20)],'protein','sprout ankurit'),
('peanut','Peanuts','मूंगफली','1 handful, 30 g','1 मुट्ठी, 30 g',[('H012',30)],'snack','moongfali groundnut'),
('cashew','Cashews','काजू','10 g','10 g',[('H005',10)],'snack','kaju'),
('paneer100','Paneer (regular)','पनीर (आम)','100 g','100 g',[('L003',100)],'protein','cottage cheese'),
('cowmilk','Full cream milk','फुल क्रीम दूध','1 glass, 250 ml','1 गिलास, 250 ml',[('L002',250)],'drink','doodh dudh'),
('buffmilk','Buffalo milk','भैंस का दूध','1 glass, 250 ml','1 गिलास, 250 ml',[('L001',250)],'drink','doodh dudh bhains'),
('chai','Chai','चाय','1 cup (50 ml milk, 1½ tsp sugar)','1 कप (50 ml दूध, 1½ चम्मच चीनी)',[('L002',50),('sugar',6)],'drink','tea'),
('coffee','Milk coffee','दूध वाली कॉफ़ी','1 cup (150 ml milk, 1½ tsp sugar)','1 कप (150 ml दूध, 1½ चम्मच चीनी)',[('L002',150),('sugar',6)],'drink','cofee'),
('lassi','Sweet lassi','मीठी लस्सी','1 glass (200 g dahi, 1 tbsp sugar)','1 गिलास (200 g दही, 1 बड़ा चम्मच चीनी)',[('curd',200),('sugar',15)],'drink','lasi'),
('chaas','Chaas','छाछ','1 glass (100 g dahi)','1 गिलास (100 g दही)',[('curd',100)],'drink','buttermilk mattha'),
('dahi','Home dahi','घर का दही','1 katori, 150 g','1 कटोरी, 150 g',[('curd',150)],'protein','curd yogurt dahi'),
('apple','Apple','सेब','1 medium, 150 g','1 मध्यम, 150 g',[('E001',150)],'fruit','seb'),
('mango','Mango','आम','1 cup, 150 g','1 कप, 150 g',[('mango',150)],'fruit','aam'),
('papaya','Papaya','पपीता','1 katori, 150 g','1 कटोरी, 150 g',[('E049',150)],'fruit','papita'),
('orange','Orange','संतरा','1 medium, 130 g pulp','1 मध्यम, 130 g',[('E047',130)],'fruit','santra'),
('guava','Guava','अमरूद','1 medium, 100 g','1 मध्यम, 100 g',[('E028',100)],'fruit','amrud'),
('grapes','Grapes','अंगूर','1 katori, 100 g','1 कटोरी, 100 g',[('E026',100)],'fruit','angoor'),
('melon','Watermelon','तरबूज़','1 bowl, 200 g','1 कटोरी, 200 g',[('E065',200)],'fruit','tarbooz'),
('dates','Dates','खजूर','2 dates, 16 g','2 खजूर, 16 g',[('E018',16)],'fruit','khajur'),
('raisin','Raisins','किशमिश','1 tbsp, 15 g','1 बड़ा चम्मच, 15 g',[('E057',15)],'snack','kishmish'),
('nariyal','Coconut water','नारियल पानी','1 glass, 250 ml','1 गिलास, 250 ml',[('K002',250)],'drink','nariyal pani'),
('samosa','Samosa','समोसा','1 piece (estimate)','1 पीस (अनुमान)',[('A018',25),('F006',50),('oil',12)],'snack','samosa'),
('gheetsp','Ghee','घी','1 tsp, 5 g','1 चम्मच, 5 g',[('ghee',5)],'snack','desi ghee'),
]
out={}
for k,en,hi,ue,uh,rec,cat,tags in N:
  p,kc=calc(rec);out[k]=[en,hi,ue,uh,p,kc,cat,tags]
json.dump(out,open('/tmp/w/food/new.json','w'),ensure_ascii=False)
for k,v in out.items():print(f'{k:10} {v[0]:24} {v[4]:5} g {v[5]:5} kcal')
