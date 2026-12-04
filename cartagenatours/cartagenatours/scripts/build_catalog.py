#!/usr/bin/env python3
"""Genera src/data/catalog.ts a partir del catálogo (texto plano extraído del .docx).
Uso: python3 scripts/build_catalog.py catalogo.txt > src/data/catalog.ts
(Es opcional: también puedes editar src/data/catalog.ts a mano.)"""
import re, sys, json, unicodedata

FIX = [
    (r'SEGUR0', 'seguro'), (r'GASE0SA', 'gaseosa'), (r'\bundida\b', 'hundida'), (r'asoladoras', 'asoleadoras'),
    (r'asoleaduras', 'asoleadoras'), (r'vockatonic', 'vodka tonic'), (r'ging tonic', 'gin tonic'),
    (r'\bvocka\b', 'vodka'), (r'camona', 'cama'), (r'Premiun', 'Premium'), (r'PREMIUN', 'PREMIUM'),
    (r'bedidas', 'bebidas'), (r'kayack', 'kayak'), (r'\bbela beach\b', 'Bela Beach'), (r'coloda', 'colada'),
    (r'cubetazo', 'cubetazo'), (r'\bIbbiza\b', 'Ibbiza'), (r'planton', 'plancton'),
    (r'PLANTON', 'PLANCTON'), (r'\bpersonar\b', 'personas'), (r'\bvanes\b', 'vans'), (r'GASE0SA', 'gaseosa'),
    (r'\bdaikiri\b', 'daiquiri'), (r'\bDaikiri\b', 'daiquiri'), (r'\bcaipiriña\b', 'caipiriña'),
    (r'asoladoras', 'asoleadoras'), (r'islas del rosario', 'Islas del Rosario'),
    (r'\bcholon\b', 'Cholón'), (r'\bCholon\b', 'Cholón'), (r'\bbaru\b', 'Barú'), (r'\bBaru\b', 'Barú'), (r'\brapida\b', 'rápida'),
    (r'\btipico\b', 'típico'), (r'\bTipico\b', 'Típico'), (r'\barea\b', 'área'), (r'\bcamaron\b', 'camarón'), (r'\bpanoramico\b', 'panorámico'),
    (r'\bPanoramico\b', 'Panorámico'), (r'\bmas\b', 'más'), (r'\bcaribe\b', 'Caribe'), (r'\bcatamaran\b', 'catamarán'),
    (r'\bDj\b', 'DJ'), (r'\bdj\b', 'DJ'), (r'\bvip\b', 'VIP'), (r'\bacuario\b', 'acuario'), (r'\bmarina todomar\b', 'marina Todomar'),
]
SMALL = {'de','del','la','las','el','los','en','con','y','sin','por','a','al','o'}
KEEP_UP = {'DJ','VIP','OPEN','BAR'}

def fix(s):
    for a, b in FIX: s = re.sub(a, b, s)
    return re.sub(r'\s+', ' ', s).strip()

def sentence(s):
    s = fix(s).strip(' .;')
    letters = [c for c in s if c.isalpha()]
    if letters and sum(c.isupper() for c in letters) / len(letters) > 0.6:
        s = s.lower()
    # nombres propios frecuentes
    for n in ['Playa Blanca','Isla del Encanto','Bora Bora','Pao Pao','Cholón','Barú','Cartagena','Bocachica','Boca Chica','Isla Mulata','Isla Ibbiza','Pablo Escobar','Rosario','Santa Marta','Barranquilla','Bahía','Isla Bela','Islabela','Islas del Rosario','Colombia','Caribe','Shakira','Sofía Vergara','Mundo','Agua Azul','Playa Tranquila','Cocoa Beach','Coralina','Kairo','Sabai','Mangata','Capri']:
        s = re.sub(re.escape(n), n, s, flags=re.I)
    return s[:1].upper() + s[1:] if s else s

def title_case(t):
    t = fix(t)
    out = []
    for i, w in enumerate(t.lower().split(' ')):
        if w.upper() in KEEP_UP: out.append(w.upper() if w.upper() in ('DJ','VIP') else w.capitalize()); continue
        out.append(w if (w in SMALL and i) else w[:1].upper() + w[1:])
    r = ' '.join(out)
    r = re.sub(r'\(([^)]*)\)', lambda m: '(' + m.group(1) + ')', r)
    r = r.replace('Pa Ue', "Pa'ue").replace('Pao Pao-Islabela-Bora Bora Beach Club', 'Pao Pao · Islabela · Bora Bora Beach Club')
    r = r.replace('E-trips', 'E-Trips').replace('Tours A Santa Marta', 'Tour a Santa Marta').replace('Tours Barranquilla Samaria','Tour Barranquilla y Santa Marta')
    r = r.replace('Tours San Basilio De Palenque','Tour San Basilio de Palenque').replace('Tours Barranquilla','Tour Barranquilla')
    r = r.replace('City Tours Cultural En Chiva','City Tour Cultural en Chiva').replace('Volcan Del Totumo','Volcán del Totumo').replace('Volcán Del Totumo','Volcán del Totumo')
    r = r.replace('Isla Del','Isla del').replace('Bahia','Bahía').replace('Atardecer Por La','Atardecer por la')
    return r

TITLES = {
    '4 Destinos en 1 Dia con Plancton': '4 Destinos en 1 Día con Plancton',
    '4 Destinos en 1 sin Plancton': '4 Destinos en 1 Día sin Plancton',
    '5 Destinos Premium con Plancton': '5 Destinos Premium con Plancton',
    'Atardecer por la Bahía en el Catamaran Flamante': 'Atardecer en el Catamarán Flamante',
    'Atardecer por la Bahía en el Catamaran San Juan': 'Atardecer en el Catamarán San Juan',
    'Atardecer por la Bahía en el Bequia (tour Bahía)': 'Atardecer en el Bequia (Tour Bahía)',
    'Atardecer por la Bahía en el Sibaritas Master': 'Atardecer en el Sibaritas Master',
    'Atardecer por la Bahía en el Sibaritas Express': 'Atardecer en el Sibaritas Express',
    'Cholon Forever con DJ': 'Cholón Forever con DJ',
    'City Tours Cultural en Chiva': 'City Tour Cultural en Chiva',
    'Noche Blanca en Catamaran San Juan': 'Noche Blanca en el Catamarán San Juan',
    'Playa Blanca Tierra + Panoramico en Lancha': 'Playa Blanca Tierra + Panorámico en Lancha',
    'Top 3 Islas (pao Pao-islabela-bora Bora Beach Club)': 'Top 3 Islas (Pao Pao · Islabela · Bora Bora Beach Club)',
    'Tour Barranquilla y Santa Marta': 'Tour Barranquilla Samaria',
    'Tours a Santa Marta y Barranquilla E-Trips': 'Tour a Santa Marta y Barranquilla (E-Trips)',
    'Tours a Santa Marta VIP Samaria': 'Tour a Santa Marta VIP Samaria',
    'Tours San Basilio de Palenque': 'Tour San Basilio de Palenque',
    'Volcan del Totumo con Almuerzo': 'Volcán del Totumo con Almuerzo',
    'Rumba en Chiva Tradicional o de Pista sin Licor': 'Rumba en Chiva (Tradicional o de Pista sin Licor)',
    'Atardecer o Rumba por la Bahía en Lancha': 'Atardecer o Rumba por la Bahía en Lancha',
    'Fenix Beach': 'Fénix Beach',
}

def balance(t):
    o, c = t.count('('), t.count(')')
    if o > c: t += ')' * (o - c)
    return t

def split_items(s):
    parts, depth, cur = [], 0, ''
    for ch in s:
        if ch == '(': depth += 1
        if ch == ')': depth = max(0, depth - 1)
        if ch in ',;' and depth == 0:
            parts.append(cur); cur = ''
        else: cur += ch
    parts.append(cur)
    res = []
    for p in parts:
        if len(p.strip(' .')) <= 1: continue
        t = sentence(p)
        if t.count(')') > t.count('(') and res:
            res[-1] = res[-1].rstrip(')') + ' — ' + t[:1].lower() + t[1:].rstrip(')')
            res[-1] = balance(res[-1])
            continue
        res.append(balance(t))
    return res

def slugify(t):
    t = unicodedata.normalize('NFD', t.lower())
    t = ''.join(c for c in t if unicodedata.category(c) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')

lines = [l.rstrip() for l in open(sys.argv[1], encoding='utf-8').read().split('\n')]
lines = [l.strip() for l in lines if l.strip()]
items, cur = [], None
mode = None
for l in lines:
    if re.match(r'^RESERVA\b', l):
        cur = {'title': l[len('RESERVA'):].strip(), 'sub': [], 'inc': '', 'exc': '', 'notes': []}
        items.append(cur); mode = 'sub'; continue
    if cur is None: continue
    if re.match(r'^NO INCLUYE', l, re.I):
        cur['exc'] += ' ' + re.sub(r'^NO INCLUYE:?', '', l, flags=re.I); mode = 'exc'; continue
    if re.match(r'^INCLUYE', l, re.I):
        cur['inc'] += ' ' + re.sub(r'^INCLUYE:?', '', l, flags=re.I); mode = 'inc'; continue
    if re.match(r'^(NOTA|PROHIBIDO)', l, re.I):
        cur['notes'].append(sentence(l)); mode = 'note'; continue
    if mode == 'sub': cur['sub'].append(l)
    elif mode == 'inc': cur['inc'] += ', ' + l if not cur['inc'].strip().endswith(('.', ',')) else ' ' + l
    elif mode == 'exc': cur['exc'] += ', ' + l
    elif mode == 'note': cur['notes'][-1] += ' ' + sentence(l)

out = []
seen = set()
for it in items:
    sub = [s for s in it['sub'] if s.upper() not in ('EXPLORA FULL DAY',)]
    base = it['title']
    if it['sub'] and it['sub'][0].upper() == 'EXPLORA FULL DAY':
        sub_title = 'Explora Full Day'
    else: sub_title = ''
    title = title_case(base)
    title = title.replace('Ibiza','Ibbiza').replace('Ibbiza Vip','Ibbiza VIP')
    if sub: title += ' — ' + title_case(sub[0]).replace('Con Acuario', 'con acuario').replace('Sin Acuario', 'sin acuario')
    if sub_title: title += ' (Explora Full Day)'
    title = TITLES.get(title, title)
    inc = split_items(it['inc'])
    exc = split_items(it['exc'])
    if not exc: exc = []
    slug = slugify(title)
    n = 2
    while slug in seen: slug = f'{slug}-{n}'; n += 1
    seen.add(slug)
    out.append({'slug': slug, 'title': title, 'includes': inc, 'excludes': exc, 'notes': it['notes']})

print('/* ARCHIVO GENERADO desde el catálogo de servicios (catalogo_descriptivos.docx).\n * Puedes editarlo a mano: corregir textos, agregar/quitar servicios. */')
print('export interface CatalogEntry {\n  slug: string\n  title: string\n  includes: string[]\n  excludes: string[]\n  notes: string[]\n}\n')
print('export const catalog: CatalogEntry[] = ' + json.dumps(out, ensure_ascii=False, indent=2) + '\n')
