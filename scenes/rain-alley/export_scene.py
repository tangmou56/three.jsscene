"""Export the rain alley as spatially batched glTF and a sampled camera track."""
import bpy
import json
import math
import struct
from collections import defaultdict
from pathlib import Path

import numpy as np
from mathutils import Vector, Quaternion, Matrix


assets = Path(__file__).resolve().parent / 'assets'
assets.mkdir(exist_ok=True)
scene = bpy.context.scene
scene.frame_set(1)
axis = Matrix.Rotation(-math.pi / 2, 4, 'X')
deps = bpy.context.evaluated_depsgraph_get()
chunks = defaultdict(list)
material_indices = {}
document = {'asset': {'version': '2.0', 'generator': 'Rain Alley Blender export'},
            'scene': 0, 'scenes': [{'nodes': []}], 'nodes': [], 'meshes': [],
            'materials': [], 'accessors': [], 'bufferViews': [], 'buffers': [],
            'extensionsUsed': ['KHR_materials_emissive_strength']}
blob = bytearray()


def material_index(material):
    name = material.name
    if name in material_indices:
        return material_indices[name]
    nodes = material.node_tree.nodes if material.node_tree else []
    principled = next((n for n in nodes if n.type == 'BSDF_PRINCIPLED'), None)
    emit = next((n for n in nodes if n.type == 'EMISSION'), None)
    rgb = [float(c) for c in material.diffuse_color[:3]]
    kind = 'stone'
    rough = .66
    metallic = 0
    if name.startswith(('旧木', '深色老松', '黑漆木', '朱漆', '竹帘')):
        kind = 'wood'
        rgb = [c*.66 for c in rgb]
    elif name.startswith(('青瓦', '筒瓦')):
        kind = 'tile'; rough = .49
        rgb = [c*.64 for c in rgb]
    elif name.startswith(('青石铺地', '积水与石缝')):
        kind = 'road'; rough = .29
    elif name.startswith(('浅积水', '河道全景')):
        kind = 'water'; rough = .17
    elif name.startswith(('鎏金', '黑铁', '湿釉')):
        kind = 'metal'; metallic = .44; rough = .39
    elif name.startswith(('巷中竹叶', '雨中花瓣', '黑松树冠', '沿河树冠', '墙脚湿苔')):
        kind = 'foliage'; rough = .85
    elif name.startswith('远山'):
        kind = 'ridge'
    entry = {'name': name, 'doubleSided': True,
             'pbrMetallicRoughness': {'baseColorFactor': [*rgb, 1], 'metallicFactor': metallic, 'roughnessFactor': rough},
             'extras': {'kind': kind}}
    if emit:
        entry['emissiveFactor'] = list(emit.inputs[0].default_value[:3])
        entry['extensions'] = {'KHR_materials_emissive_strength': {'emissiveStrength': min(float(emit.inputs[1].default_value), 7)*.78}}
        entry['extras']['kind'] = 'emissive'
    elif kind == 'ridge' and principled:
        entry['emissiveFactor'] = [c*.17 for c in rgb]
    index = len(document['materials'])
    document['materials'].append(entry)
    material_indices[name] = index
    return index


def accessor(data, role, target):
    extension = ((4-len(blob)%4)%4)
    blob.extend(bytes(extension))
    view_id = len(document['bufferViews'])
    document['bufferViews'].append({'buffer': 0, 'byteOffset': len(blob), 'byteLength': data.nbytes, 'target': target})
    blob.extend(data.tobytes())
    component = 5126 if data.dtype == np.dtype('<f4') else 5125 if data.dtype == np.dtype('<u4') else 5123
    acc = {'bufferView': view_id, 'componentType': component, 'count': len(data),
           'type': 'SCALAR' if data.ndim == 1 else 'VEC3'}
    if role == 'POSITION':
        acc['min'] = data.min(axis=0).tolist(); acc['max'] = data.max(axis=0).tolist()
    i = len(document['accessors']); document['accessors'].append(acc)
    return i


rigs = [obj for obj in scene.objects if obj.type == 'EMPTY' and obj.name.endswith(('摇摆','随风'))]
rig_names = {rig.name: 'rig-'+str(i) for i, rig in enumerate(rigs)}
for collection in scene.collection.children:
    section = int(collection.name[:2])
    if section in (0, 7, 12, 13, 17):
        continue
    for obj in collection.objects:
        if obj.type not in ('MESH', 'FONT', 'CURVE') or obj.hide_render:
            continue
        if not obj.data.materials or not obj.data.materials[0]:
            continue
        mat = obj.data.materials[0]
        if '飞溅雨滴' in mat.name:
            continue
        # Distant roof surfaces remain, with finely modelled individual cylinders kept on the visible landmarks.
        if mat.name.startswith('筒瓦') and section in (6, 16):
            continue
        evaluated = obj.evaluated_get(deps) if obj.type != 'MESH' else None
        mesh = evaluated.to_mesh() if evaluated else obj.data
        mesh.calc_loop_triangles()
        if not len(mesh.loop_triangles):
            if evaluated: evaluated.to_mesh_clear()
            continue
        rig = obj.parent if obj.parent and obj.parent.name in rig_names else None
        world = axis @ obj.matrix_world
        if rig:
            world = axis @ rig.matrix_world.inverted() @ obj.matrix_world
        transform = np.array(world, dtype='float32')
        xyz = np.empty((len(mesh.vertices), 3), dtype='<f4')
        mesh.vertices.foreach_get('co', xyz.ravel())
        xyz = xyz @ transform[:3,:3].T + transform[:3,3]
        corner = np.empty(len(mesh.loops), dtype='<i4')
        mesh.loops.foreach_get('vertex_index', corner)
        normal = np.empty((len(mesh.corner_normals),3), dtype='<f4')
        mesh.corner_normals.foreach_get('vector', normal.ravel())
        normal = normal @ np.linalg.inv(transform[:3,:3])
        normal /= np.maximum(np.linalg.norm(normal,axis=1,keepdims=True), .00001)
        loop = np.empty((len(mesh.loop_triangles),3), dtype='<i4')
        mesh.loop_triangles.foreach_get('loops', loop.ravel())
        keys = np.column_stack((corner, np.rint(normal*8192).astype('<i4')))
        _, indices, remap = np.unique(keys, axis=0, return_index=True, return_inverse=True)
        pos = xyz[corner[indices]]
        nrm = normal[indices].astype('<f4')
        idx = remap.ravel()[loop.ravel()].astype('<u4')
        if float(np.linalg.det(transform[:3,:3])) < 0:
            idx = idx.reshape(-1,3)[:,[0,2,1]].ravel()
        if evaluated: evaluated.to_mesh_clear()
        center = pos.mean(axis=0)
        size = 35 if section in (1,2,8,9,10,11,15) else 92
        cell = tuple(int(math.floor(float(center[i])/size)) for i in (0,2)) if not rig else (0,0)
        chunks[(section, cell, rig_names[rig.name] if rig else '', material_index(mat))].append((pos,nrm,idx))
    print('EXPORTED', collection.name, flush=True)

rig_nodes = {}
for rig in rigs:
    m = axis @ rig.matrix_world @ axis.inverted()
    # Geometry relative to the rig also uses the same Y-up basis.
    i = len(document['nodes']); rig_nodes[rig_names[rig.name]] = i
    document['nodes'].append({'name': rig_names[rig.name], 'matrix': [float(m[row][col]) for col in range(4) for row in range(4)], 'children': []})
    document['scenes'][0]['nodes'].append(i)

triangles = 0
for (section, cell, rig, mat), datasets in chunks.items():
    positions = np.concatenate([d[0] for d in datasets]).astype('<f4')
    normals = np.concatenate([d[1] for d in datasets]).astype('<f4')
    offset = 0; parts = []
    for pos, _, idx in datasets:
        parts.append(idx+offset); offset += len(pos)
    indices = np.concatenate(parts).astype('<u2' if offset < 65536 else '<u4')
    triangles += len(indices)//3
    attrs = {'POSITION': accessor(positions, 'POSITION', 34962), 'NORMAL': accessor(normals, 'NORMAL', 34962)}
    prim = {'attributes': attrs, 'indices': accessor(indices,'indices',34963), 'material': mat}
    name = f'part-{section:02}-{cell[0]}-{cell[1]}-{mat}'
    mesh_i = len(document['meshes']); document['meshes'].append({'name': name, 'primitives': [prim]})
    node_i = len(document['nodes']); document['nodes'].append({'name': name,'mesh': mesh_i,'extras': {'section':section}})
    if rig: document['nodes'][rig_nodes[rig]]['children'].append(node_i)
    else: document['scenes'][0]['nodes'].append(node_i)

blob.extend(bytes((4-len(blob)%4)%4)); document['buffers'].append({'byteLength':len(blob)})
meta = json.dumps(document, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
meta += b' ' * ((4-len(meta)%4)%4)
with (assets/'alley-raw.glb').open('wb') as out:
    out.write(struct.pack('<4sII',b'glTF',2,12+8+len(meta)+8+len(blob)))
    out.write(struct.pack('<I4s',len(meta),b'JSON')); out.write(meta)
    out.write(struct.pack('<I4s',len(blob),b'BIN\x00')); out.write(blob)


def transform(obj):
    world = axis @ obj.matrix_world
    p, q, _ = world.decompose()
    return [float(v) for v in (*p, q.x, q.y, q.z, q.w)]


camera = scene.camera
frames = []
motion = {rig_names[r.name]: [] for r in rigs}
rot = Quaternion((1, 0, 0),math.pi/2)
for frame in range(1, 1502, 2):
    scene.frame_set(min(frame,1500))
    frames.append(transform(camera) + [float(camera.data.lens),float(camera.data.shift_x),float(camera.data.shift_y)])
    for rig in rigs:
        pos, q, scale = (axis @ rig.matrix_world @ axis.inverted()).decompose()
        motion[rig_names[rig.name]].append([float(v) for v in (*pos,q.x,q.y,q.z,q.w,*scale)])
scene.frame_set(1)
lamps = []
for obj in scene.objects:
    if obj.type == 'LIGHT' and ' · 暖光' in obj.name:
        lamps.append({'position': list(axis @ obj.matrix_world.translation),
                      'rig': rig_names.get(obj.parent.name) if obj.parent else None})

data = {'duration': 25, 'fps': 30, 'frames':frames, 'rigs':motion, 'lamps':lamps, 'triangles':triangles}
(assets/'tour.json').write_text(json.dumps(data,separators=(',',':')),encoding='utf-8')
print(f'GLB: {len(chunks)} batches, {triangles:,} triangles, {len(blob)/1e6:.1f} MB uncompressed', flush=True)
