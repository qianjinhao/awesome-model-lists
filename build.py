"""Generate the four GitHub directories and offline site from assets/*.json."""
from pathlib import Path
import json,datetime,re
root=Path(__file__).resolve().parent
a=root/'assets'
def load(key):return json.loads((a/(key+'.json')).read_text())
def save(name,text):(root/name).write_text(text.rstrip()+'\n')
db=load('config')
rows=load('collections')
releases=load('releases')
strings=load('strings')
tasks=db['taskKeys']
compare=load('compare')
byid={x['id']:x for x in rows}
assert len(byid)==len(set(x['repo'].lower() for x in rows))==len(rows)
assert all(len(v)==4 and all(v) for v in strings.values())
for x in rows:
    assert x['task'] in tasks and x['kind'] in ['tools','examples','skills','research']
    assert x['models'] and x['url'].split('/')[:5]==('https://github.com/'+x['repo']).split('/')
    assert len(x['desc'])==4 and all(s and '|' not in s for s in x['desc'])
    datetime.date.fromisoformat(x['created'])
assert releases==sorted(releases,key=lambda x:x[0],reverse=True)
for day,name,url,ids in releases:
    datetime.date.fromisoformat(day)
    assert url.startswith('https://') and ids and set(ids)<=set(byid)
save('assets/catalog.js','const ATLAS = '+json.dumps(dict(db,items=rows,releases=releases,strings=strings),ensure_ascii=False,separators=(',',':'))+';')
art=(a/'art.svg').read_text().replace('viewBox="0 0 440 298"','x="748" y="0" width="435" height="298" viewBox="0 0 440 298"')
save('cover.svg','''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="298" viewBox="0 0 1200 298">
<title>AI Collection Atlas</title>
<defs><pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#393957"/></pattern></defs>
<rect width="1200" height="298" rx="24" fill="#17182b"/>
<rect width="1200" height="298" rx="24" fill="url(#dots)"/>
<g font-family="Arial, Helvetica, sans-serif"><text x="63" y="77" font-size="18" letter-spacing="3" font-weight="bold" fill="#c8ff71">SHOWCASES　 /　 TOOLS　 /　 SKILLS</text>
<text x="58" y="168" font-size="76" fill="white" font-weight="bold" letter-spacing="-3">AI Collection Atlas</text>
<text x="63" y="228" font-size="25" fill="#dad9f1">'''+f"{len(rows)} collections   /   {len(tasks)} tasks   /   4 languages"+'</text></g>'+art+'</svg>')
repo='https://github.com/qianjinhao/awesome-model-lists'
site='https://qianjinhao.github.io/awesome-model-lists/'
lang=['en','zh','ja','es']
names=['English','简体中文','日本語','Español']
files=['README.md','README.zh-CN.md','README.ja.md','README.es.md']
def link(i):return f"[{byid[i]['name']}]({byid[i]['url']})"
for l,file in enumerate(files):
    def t(k):return strings[k][l]
    def jump(v):return f"[{t(v)}]({site}?lang={lang[l]}&by={v})"
    def head(key):return f'<a id="{key}"></a>\n\n## {t(key)}'
    def local(k):return f'[{t(k)}](#{k})'
    s=[f'[![AI Collection Atlas](cover.svg)]({site}?lang={lang[l]})',
       '　·　'.join(f'**{v}**' if l==j else f'[{v}]({files[j]})' for j,v in enumerate(names)),
       '**'+t('intro')+'**',f"**[↗ {t('open')}]({site}?lang={lang[l]})**　 · 　"+'　 / 　'.join(jump(k) for k in ['tasks','models','dates']),
       f"☆ {t('cta')}　 [＋ {t('suggest')}]({repo}/issues/new)",
       ' · '.join(local(k) for k in ['tasks','models','dates'])+'　 · 　'+t('reviewed')+' '+db['updated'],
       '### '+t('duel')]
    labels=['film','play','web','space','agents','compare']
    table=['| '+t('models')+' | '+' | '.join(t(k) for k in labels)+' |','|'+ '---|'*7]
    for key,model in [('95','Opus 5.6'),('106','GPT-6.3 Astra')]:
        table.append('| '+model+' | '+' | '.join(f'[↗]({compare[key+k]})' for k in ['av','games','ui','3d','agents','compare'])+' |')
    s+=['\n'.join(table),head('tasks'),' · '.join(local(k) for k in tasks)]
    for k in tasks:
        group=[x for x in rows if x['task']==k]
        s+=[f'<a id="{k}"></a>\n\n### {t(k)} · {len(group)}',
            '\n'.join(f"- **{link(x['id'])}** · {t(x['kind'])} — {x['desc'][l]}" for x in group),
            '↑ '+local('tasks')+'　·　'+local('models')+'　·　'+local('dates')]
    s+=[head('models'),t('policy')]
    from urllib.parse import quote
    for m in sorted({m for x in rows for m in x['models']},key=str.lower):
        label=t('Other') if m=='Other' else m
        s.append(f"**[{label} ↗]({site}?lang={lang[l]}&by=models&filter={quote(m)})**　"+' · '.join(link(x['id']) for x in rows if m in x['models']))
    s+=[head('dates'),t('note'),f"[{t('created')} ↗]({site}?lang={lang[l]}&by=dates&filter=created)"]
    for day,name,url,ids in releases:s.append(f"**[{day} · {name}]({url})**　"+' · '.join(map(link,ids)))
    s+=[f"## [{t('suggest')}]({repo}/issues/new)",t('call'),f"[↑ {t('back')}](#top)"]
    save(file,'<a id="top"></a>\n\n'+'\n\n'.join(s))
