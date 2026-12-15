import json,sys
p='assets/vo_batches/batches.json'; b=json.load(open(p))
c=json.loads(sys.argv[1])
for x in b:
  if x['id'] in c: x['cuts']=c[x['id']]; assert len(c[x['id']])==len(x['files'])-1, x['id']
json.dump(b,open(p,'w'),ensure_ascii=False,indent=1)
