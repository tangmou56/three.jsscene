"""Build offline play assets using the local project's existing characters, clips and data."""
import struct, json, sys, base64
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv)>1 else 'C:/godot/proj1/新建游戏项目')
def read(path):
    return json.loads((root/path).read_text(encoding='utf-8-sig'))
def enc(data):
    return base64.b64encode(data).decode()
def glb(path):
    raw=(root/'assets'/path).read_bytes()
    end=20+struct.unpack_from('<I',raw,12)[0]
    return json.loads(raw[20:end]), bytearray(raw[end+8:])
def pack(doc,buf):
    doc['buffers'][0]['byteLength']=len(buf)
    desc=json.dumps(doc,separators=(',',':')).encode()
    desc+=b' '*(-len(desc)%4)
    buf+=bytes(-len(buf)%4)
    return enc(struct.pack('<4sIII4s',b'glTF',2,28+len(desc)+len(buf),len(desc),b'JSON')+desc+struct.pack('<I4s',len(buf),b'BIN\0')+buf)
def gear(name):
    folder=Path('assets/weapons/kaykit')
    doc=read(folder/(name+'.gltf'))
    for entry in doc['buffers']+doc['images']:
        kind=entry.get('mimeType','application/octet-stream')
        entry['uri']='data:'+kind+';base64,'+enc((root/folder/entry['uri']).read_bytes())
    return enc(json.dumps(doc).encode())

rules=read('data/combat_rules.json')
combo=next(x for x in read('data/weapon_combos.json')['archetypes'] if x['id']=='light')
weapon=next(x for x in read('data/crpg/game_data.json')['items'] if x['key']==rules['player']['start_weapon'])
hero,buf=glb('characters/paladin/Paladin_J_Nordstrom.glb')
hero['animations']=[]
names={n.get('name'):i for i,n in enumerate(hero['nodes'])}
def add_clips(pack_name,clips):
    doc,src=glb(f'animations/{pack_name}/{pack_name}.glb')
    copied={}
    def accessor(idx,hips=None):
        if idx in copied: return copied[idx]
        a=doc['accessors'][idx].copy()
        view=doc['bufferViews'][a['bufferView']].copy()
        start=view.get('byteOffset',0)
        data=src[start:start+view['byteLength']]
        if hips:
            base=hero['nodes'][names[hips['name']]]['translation']
            scale=base[2]/hips['translation'][2]
            for i in range(a['count']):
                at=a.get('byteOffset',0)+i*view.get('byteStride',12)
                z=struct.unpack_from('<f',data,at+8)[0]
                struct.pack_into('<3f',data,at,base[0],base[1],z*scale)
            for k in ('min','max'): a.pop(k,None)
        buf.extend(bytes(-len(buf)%4))
        view['byteOffset']=len(buf)
        buf.extend(data)
        a['bufferView']=len(hero['bufferViews'])
        hero['bufferViews'].append(view)
        copied[idx]=len(hero['accessors'])
        hero['accessors'].append(a)
        return copied[idx]
    for name,clip in clips.items():
        a=next(a for a in doc['animations'] if a['name']==clip)
        out={'name':name,'channels':[],'samplers':[]}
        for ch in a['channels']:
            t=ch['target']
            n=doc['nodes'][t['node']]
            bone=n['name']
            hips=t['path']=='translation' and bone.endswith('Hips')
            if bone not in names or not bone.startswith('mixamorig') or (t['path']!='rotation' and not hips): continue
            s=a['samplers'][ch['sampler']].copy()
            s['input']=accessor(s['input'])
            s['output']=accessor(s['output'],n if hips else None)
            out['channels'].append({'target':{'node':names[bone],'path':t['path']},'sampler':len(out['samplers'])})
            out['samplers'].append(s)
        assert len(out['channels'])>25
        hero['animations'].append(out)
add_clips('mixamo_melee_axe',{'idle':'Unarmed_Idle_Loop','run':'Unarmed_Run_Forward_Loop','walk':'Unarmed_Walk_Forward_Loop'})
add_clips('mixamo_pro_sword_shield',{'attack'+str(i):c.split('/')[-1] for i,c in enumerate(combo['combo_clips'])} | {'death':'Sword_And_Shield_Death','guard':'Sword_And_Shield_Block_Idle_Loop'})
add_clips('mixamo_pro_longbow',{'roll':'Standing_Dive_Forward'})
add_clips('mixamo_pro_magic',{'cast':'Standing_1H_Magic_Attack_01'})
mob,mb=glb('characters/bone_legion/bone_legion_skeleton.glb')
mob['animations']=[a for a in mob['animations'] if a['name'] in ['BL_Attack1','BL_Death','BL_Idle','BL_Walk']]
data=dict(player=rules['player'],combo=combo,dagger=weapon,monster=rules['monster_bench']['0.33'],assets=[pack(hero,buf),pack(mob,mb),gear('dagger_A'),gear('shield_A')])
Path('src/game-data.js').write_text('export default '+json.dumps(data)+';\n',encoding='utf8')
