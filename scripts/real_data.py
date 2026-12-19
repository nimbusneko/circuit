"""Extract disjoint short cycles from each issue cohort. Send only remapped amounts and edges to localhost."""
import csv, io, json, sys, zipfile, urllib.request, collections, pathlib

source = pathlib.Path(sys.argv[1])
url = 'http://127.0.0.1:3000/api/circuit'
stats = {}
def test_cycle(seq):
    # One simple cycle, so the optimum is length times minimum edge capacity.
    n = len(seq)
    edges = [dict(id=chr(65+i)+chr(65+(i+1)%n),v=r[0],d=(i==0)) for i,r in enumerate(seq)]
    body = json.dumps(dict(action='solve', invoices=edges, currency='EUR')).encode()
    with urllib.request.urlopen(urllib.request.Request(url,body,{'Content-Type':'application/json'}),timeout=10) as f:
        plans = json.load(f)['plans']
    best,base = plans
    assert best['verified'] and base['verified'] and base['total']==0 and best['total']==n*min(r[0] for r in seq)
    assert best['ids']==['AB'] and best['x']==[min(r[0] for r in seq)]*n
with zipfile.ZipFile(source) as z:
    for year in range(2012,2024):
        path=next(s for s in z.namelist() if s.endswith(f'/annual_inputs/{year}.csv'))
        adj=collections.defaultdict(dict)
        count=total=0
        with z.open(path) as f:
            for r in csv.DictReader(io.TextIOWrapper(f,encoding='utf-8-sig')):
                count+=1
                v=int(r['amount_cents'])
                total+=v
                assert r['debtor']!=r['creditor'] and v>0
                adj[r['debtor']].setdefault(r['creditor'],[]).append((v,r['issue_date'],r['due_date'],r['uid']))
        used=set()
        results={}
        for length in (3,2):
            tested=0
            def cycles():
                for a in sorted(adj):
                    for b in sorted(adj[a]):
                        if b<=a:continue
                        if length==2:
                            if a in adj.get(b,{}):yield [adj[a][b],adj[b][a]]
                        else:
                            for c in sorted(adj.get(b,{})):
                                if c>a and a in adj.get(c,{}):yield [adj[a][b],adj[b][c],adj[c][a]]
            for group in cycles():
                # Each selected invoice is between issue and due on the same date.
                def choose(i,seq,start,end):
                    if i==len(group):return seq
                    for r in group[i]:
                        if r[3] in used or r[1]>end or r[2]<start or r[2]<r[1]:continue
                        s=choose(i+1,seq+[r],max(start,r[1]),min(end,r[2]))
                        if s:return s
                seq=choose(0,[],'','9999')
                if seq:
                    test_cycle(seq)
                    used.update(r[3] for r in seq)
                    tested+=1
                if tested==25:break
            results[str(length)]=tested
        # A->B supports either B->A or B->C->A. The 3-cycle has priority per unit.
        overlaps=0
        for a in sorted(adj):
            for b in sorted(adj[a]):
                if a not in adj.get(b,{}):continue
                for c in sorted(adj[b]):
                    if c==a or a not in adj.get(c,{}):continue
                    group=[adj[a][b],adj[b][a],adj[b][c],adj[c][a]]
                    seq=choose(0,[],'','9999')
                    if not seq:continue
                    v,w,y,last=(r[0] for r in seq)
                    long=min(v,y,last)
                    short=min(v,w)
                    if long+short<=v:continue
                    edges=[dict(id=i,v=r[0],d=i in ('BA','CA')) for i,r in zip(['AB','BA','BC','CA'],seq)]
                    payload=json.dumps(dict(action='solve',invoices=edges,currency='EUR')).encode()
                    with urllib.request.urlopen(urllib.request.Request(url,payload,{'Content-Type':'application/json'}),timeout=10) as f:
                        plans=json.load(f)['plans']
                    expected={'':0,'BA':2*short,'CA':3*long,'BA+CA':3*long+2*min(w,v-long)}
                    assert all(p['verified'] for p in plans)
                    assert {'+'.join(p['ids']):p['total'] for p in plans}==expected
                    used.update(r[3] for r in seq)
                    overlaps+=1
                    if overlaps>=25:break
                if overlaps>=25:break
            if overlaps>=25:break
        results['overlapping']=overlaps
        stats[year]=dict(records=count,face_cents=total,cycles=results)
        print(year,stats[year],flush=True)
report=dict(source='10.17632/28rbmvwsm9.1',records=sum(v['records'] for v in stats.values()),tested=sum(sum(v['cycles'].values()) for v in stats.values()),years=stats)
print(report['records'],report['tested'])
assert report['tested']>0 and report['records']==749952
pathlib.Path('real-results.json').write_text(json.dumps(report,indent=2)+'\n')
