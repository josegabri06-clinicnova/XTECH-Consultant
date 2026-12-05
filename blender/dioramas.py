"""Dioramas isométricos de cada sector (hotel, clínica, restaurante, apartamentos).

Se modelan por código, se ilumina cada escena con luz de atardecer y se hornea la luz
(Cycles) a una textura. En la web se muestran con material sin iluminación: toda la luz
y las sombras vienen de Blender.
"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

R = random.Random(7)
S = 4.4  # lado de la base
C = {
    'plinth': '#1A2438', 'plinth_top': '#24314A', 'ground': '#DCD3C2', 'path': '#EFE8DA',
    'wall': '#F3EFE6', 'wall2': '#E7DFD0', 'trim': '#C9BFAE', 'roof': '#3B4357',
    'glass': '#1E2B4A', 'win': '#FFC874', 'indigo': '#4B4AE4', 'indigo_l': '#8C8BFF',
    'water': '#47B8DD', 'leaf': '#3E7D55', 'leaf2': '#2F6A48', 'trunk': '#8A6446',
    'terracotta': '#C8643C', 'red': '#D24B3E', 'white': '#FAFAF6', 'dark': '#2A3142',
    'wood': '#A97B52', 'orange': '#F29A2E', 'grass': '#7FA765', 'sand': '#E8D6B0',
}


def M(key, rough=0.7, emit=0):
    return mat(key, C[key], rough=rough, emit=emit)


def base(ground='ground'):
    p = box('plinth', (S, S, 0.5), (0, 0, -0.27), M('plinth'), bevel=0.12, segs=4)
    g = box('ground', (S - 0.16, S - 0.16, 0.06), (0, 0, -0.02), M(ground), bevel=0.03)
    return [p, g]


def windows_front(x0, x1, z0, z1, y, cols, rows, size=(0.22, 0.3), lit=0.55, axis='x', depth=0.03):
    out = []
    for r in range(rows):
        for c in range(cols):
            t = (c + 0.5) / cols
            z = z0 + (r + 0.5) / rows * (z1 - z0)
            on = R.random() < lit
            m = M('win', 0.4, emit=3.0) if on else M('glass', 0.15)
            if axis == 'x':
                x = x0 + t * (x1 - x0)
                out.append(box('w', (size[0], depth, size[1]), (x, y, z), m))
            else:
                yy = x0 + t * (x1 - x0)
                out.append(box('w', (depth, size[0], size[1]), (y, yy, z), m))
    return out


def tree_round(x, y, h=0.5, r=0.32, leaf='leaf'):
    t = cyl('trunk', 0.05, h, (x, y, h / 2), M('trunk'), verts=8)
    c = sphere('crown', r, (x, y, h + r * 0.7), M(leaf, 0.9), sub=2, scale=(1, 1, 1.15))
    return [t, c]


def palm(x, y, h=1.3, lean=10):
    parts = []
    n = 6
    for i in range(n):
        z = (i + 0.5) / n * h
        off = math.sin(i / n * 1.2) * 0.18
        parts.append(cyl('pt', 0.055 - i * 0.004, h / n + 0.02, (x + off, y, z), M('trunk'), verts=8))
    top = (x + math.sin(1.2) * 0.18, y, h)
    for k in range(7):
        a = k / 7 * math.tau
        leaf = box('leaf', (0.55, 0.12, 0.02), (top[0] + math.cos(a) * 0.25, top[1] + math.sin(a) * 0.25, top[2] - 0.04), M('leaf', 0.9))
        leaf.rotation_euler = (0, math.radians(18), a)
        parts.append(leaf)
    parts.append(sphere('coco', 0.07, top, M('trunk')))
    return parts


def parasol(x, y, col='indigo', h=0.65, r=0.42):
    return [cyl('pole', 0.018, h, (x, y, h / 2), M('white'), verts=8),
            cyl('canopy', r, 0.16, (x, y, h), M(col, 0.6), verts=8, r2=0.02)]


def table_set(x, y):
    o = [cyl('tleg', 0.025, 0.28, (x, y, 0.14), M('dark'), verts=8),
         cyl('ttop', 0.17, 0.03, (x, y, 0.29), M('white'), verts=20)]
    for a in (0, math.pi):
        cx, cy = x + math.cos(a) * 0.26, y + math.sin(a) * 0.26
        o.append(box('seat', (0.14, 0.14, 0.03), (cx, cy, 0.17), M('wood')))
        o.append(box('back', (0.03 if a == 0 else 0.03, 0.14, 0.16), (cx + math.cos(a) * 0.07, cy, 0.25), M('wood')))
        o.append(box('legs', (0.1, 0.1, 0.16), (cx, cy, 0.08), M('dark')))
    return o


def car(x, y, rot=0, col='red'):
    b = box('car', (0.62, 0.3, 0.16), (x, y, 0.12), M(col, 0.35), bevel=0.05, segs=3)
    t = box('cab', (0.34, 0.27, 0.14), (x - 0.04, y, 0.26), M('glass', 0.1), bevel=0.04, segs=3)
    ws = [cyl('wh', 0.06, 0.05, (x + dx, y + dy, 0.06), M('dark'), verts=12, rot=(math.pi / 2, 0, 0)) for dx in (-0.2, 0.2) for dy in (-0.15, 0.15)]
    objs = [b, t] + ws
    from mathutils import Matrix
    R_ = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(rot, 4, 'Z') @ Matrix.Translation((-x, -y, 0))
    for o in objs:
        o.matrix_world = R_ @ o.matrix_world
    return objs


# ------------------------------------------------------------------ escenas

def hotel():
    o = base('sand')
    # edificio principal en L
    o += [box('h1', (2.5, 1.15, 2.1), (-0.65, 1.2, 1.05), M('wall'), bevel=0.02)]
    o += [box('h2', (1.1, 1.0, 1.4), (1.45, 1.25, 0.7), M('wall2'), bevel=0.02)]
    # balcones por planta
    for z in (0.7, 1.4):
        o.append(box('balc', (2.6, 0.28, 0.06), (-0.65, 0.55, z), M('trim')))
        o.append(box('rail', (2.6, 0.02, 0.18), (-0.65, 0.42, z + 0.12), M('glass', 0.1)))
    o += windows_front(-1.8, 0.5, 0.1, 2.0, 0.615, 5, 3, size=(0.26, 0.34), lit=0.6)
    o += windows_front(1.0, 1.9, 0.1, 1.3, 0.74, 2, 2, size=(0.28, 0.34), lit=0.7)
    # azotea: parapeto y letrero índigo (Stayra)
    o.append(box('parapet', (2.55, 1.2, 0.08), (-0.65, 1.2, 2.14), M('trim')))
    o.append(box('sign', (1.3, 0.08, 0.38), (-0.65, 0.95, 2.45), M('indigo', 0.3, emit=2.2)))
    o.append(box('signpost', (0.9, 0.05, 0.12), (-0.65, 1.0, 2.2), M('dark')))
    o.append(box('door', (0.5, 0.05, 0.42), (-0.65, 0.6, 0.21), M('win', 0.4, emit=2.5)))
    o.append(box('canopy', (0.9, 0.45, 0.05), (-0.65, 0.42, 0.5), M('indigo', 0.5)))
    # piscina
    o.append(box('poolrim', (2.1, 1.1, 0.1), (0.8, -0.9, 0.05), M('white'), bevel=0.03))
    o.append(box('water', (1.9, 0.9, 0.05), (0.8, -0.9, 0.085), M('water', 0.05, emit=0.6)))
    # tumbonas y sombrillas
    for i, x in enumerate((-1.6, -1.05)):
        o.append(box('lounger', (0.28, 0.62, 0.06), (x, -0.9, 0.14), M('white'), bevel=0.02))
        o.append(box('lback', (0.28, 0.2, 0.05), (x, -0.62, 0.22), M('white')))
        o.append(box('lleg', (0.24, 0.55, 0.1), (x, -0.9, 0.05), M('dark')))
    o += parasol(-1.33, -1.35, 'indigo')
    o += palm(1.75, 0.15, 1.5)
    o += palm(-1.85, 0.2, 1.2)
    o += palm(1.9, -1.75, 1.0)
    # camino de baldosas
    for i in range(4):
        o.append(box('tile', (0.4, 0.22, 0.02), (-0.65, -0.05 - i * 0.3, 0.02), M('path')))
    return o


def clinic():
    o = base('ground')
    o.append(box('grass', (1.6, 1.4, 0.04), (-1.3, -1.3, 0.02), M('grass', 0.95)))
    # volumen blanco + volumen acristalado
    o.append(box('c1', (2.2, 1.3, 1.5), (-0.6, 1.05, 0.75), M('white'), bevel=0.02))
    o.append(box('c2', (1.5, 1.6, 1.0), (1.15, 0.9, 0.5), M('glass', 0.08), bevel=0.02))
    o.append(box('c2roof', (1.6, 1.7, 0.08), (1.15, 0.9, 1.03), M('white')))
    # luz cálida dentro del volumen de cristal
    for i in range(3):
        o.append(box('lit', (0.35, 0.02, 0.6), (0.65 + i * 0.5, 0.09, 0.45), M('win', 0.4, emit=1.6)))
    o += windows_front(-1.55, 0.35, 0.25, 1.4, 0.39, 4, 2, size=(0.32, 0.32), lit=0.5)
    # cruz luminosa
    o.append(box('crossv', (0.12, 0.08, 0.5), (-0.6, 0.38, 1.85), M('indigo', 0.3, emit=2.5)))
    o.append(box('crossh', (0.5, 0.08, 0.12), (-0.6, 0.38, 1.85), M('indigo', 0.3, emit=2.5)))
    o.append(box('crossbase', (0.08, 0.08, 0.12), (-0.6, 0.45, 1.56), M('dark')))
    # marquesina de entrada
    o.append(box('canopy', (1.0, 0.7, 0.06), (-0.6, 0.2, 0.6), M('white'), bevel=0.02))
    o.append(box('door', (0.55, 0.04, 0.52), (-0.6, 0.39, 0.26), M('glass', 0.1)))
    for dx in (-0.45, 0.25):
        o.append(cyl('col', 0.03, 0.58, (-0.6 + dx + 0.1, -0.08, 0.29), M('white'), verts=10))
    # aparcamiento
    for i in range(4):
        o.append(box('line', (0.03, 0.6, 0.01), (0.55 + i * 0.45, -1.3, 0.005), M('white')))
    o += car(0.78, -1.3, math.pi / 2, 'indigo_l')
    o += car(1.68, -1.3, math.pi / 2, 'red')
    # banco y árboles
    o.append(box('bench', (0.6, 0.18, 0.05), (-1.3, -0.45, 0.17), M('wood')))
    o.append(box('benchleg', (0.5, 0.14, 0.15), (-1.3, -0.45, 0.075), M('dark')))
    o += tree_round(-1.75, -1.0, 0.45, 0.3)
    o += tree_round(-0.95, -1.55, 0.35, 0.26, 'leaf2')
    o += tree_round(-1.8, -1.75, 0.3, 0.22)
    return o


def restaurant():
    o = base('ground')
    # local
    o.append(box('r1', (2.8, 1.4, 1.2), (-0.2, 1.1, 0.6), M('terracotta', 0.85), bevel=0.02))
    o.append(box('roof', (3.0, 1.6, 0.1), (-0.2, 1.1, 1.25), M('roof')))
    o.append(box('chimney', (0.25, 0.25, 0.45), (0.8, 1.4, 1.5), M('wall2')))
    # escaparates
    for x in (-1.15, -0.2, 0.75):
        o.append(box('frame', (0.72, 0.05, 0.62), (x, 0.39, 0.42), M('dark')))
        o.append(box('shop', (0.62, 0.05, 0.52), (x, 0.375, 0.42), M('win', 0.4, emit=2.6)))
    # toldo a rayas
    n = 14
    for i in range(n):
        x = -1.55 + (i + 0.5) * (2.7 / n)
        aw = box('awn', (2.7 / n, 0.6, 0.03), (x, 0.15, 0.88), M('red' if i % 2 else 'white', 0.8))
        aw.rotation_euler = (math.radians(-18), 0, 0)
        o.append(aw)
    # letrero (GastroNova)
    o.append(box('sign', (1.4, 0.06, 0.24), (-0.2, 0.38, 1.05), M('indigo', 0.3, emit=2.2)))
    # terraza
    o.append(box('deck', (3.0, 1.5, 0.04), (-0.2, -0.75, 0.02), M('wood', 0.8)))
    for x, y in ((-1.2, -0.45), (-0.2, -0.95), (0.8, -0.45), (-1.2, -1.25), (0.8, -1.25)):
        o += table_set(x, y)
    o += parasol(-0.7, -0.7, 'white', 0.75, 0.45)
    o += parasol(0.3, -0.7, 'white', 0.75, 0.45)
    # guirnalda de luces
    poles = [(-1.75, -1.55), (1.35, -1.55)]
    for x, y in poles:
        o.append(cyl('lp', 0.025, 1.0, (x, y, 0.5), M('dark'), verts=8))
    for i in range(15):
        t = i / 14
        x = poles[0][0] + t * (poles[1][0] - poles[0][0])
        z = 0.98 - math.sin(t * math.pi) * 0.22
        o.append(sphere('bulb', 0.035, (x, -1.55, z), M('win', 0.3, emit=6), sub=1))
    # maceteros
    for x in (-1.85, 1.55):
        o.append(box('pot', (0.3, 0.3, 0.25), (x, 0.3, 0.125), M('wall2')))
        o.append(sphere('bush', 0.2, (x, 0.3, 0.34), M('leaf', 0.9)))
    return o


def apartments():
    o = base('ground')
    o.append(box('grass', (S - 0.3, 1.2, 0.04), (0, -1.45, 0.02), M('grass', 0.95)))
    # bloque de viviendas
    o.append(box('a1', (2.6, 1.3, 2.6), (-0.3, 1.0, 1.3), M('wall'), bevel=0.02))
    o.append(box('a2', (1.0, 1.1, 2.0), (1.45, 1.1, 1.0), M('terracotta', 0.85), bevel=0.02))
    for f in range(4):
        z = 0.65 * f + 0.33
        for x in (-1.05, 0.45):
            o.append(box('win', (0.42, 0.04, 0.36), (x, 0.34, z), M('win', 0.4, emit=2.4) if R.random() < 0.6 else M('glass', 0.15)))
        if f > 0:
            o.append(box('balc', (0.8, 0.35, 0.05), (-0.3, 0.2, z - 0.2), M('trim')))
            o.append(box('rail', (0.8, 0.02, 0.18), (-0.3, 0.03, z - 0.08), M('dark')))
            o.append(box('bwin', (0.5, 0.04, 0.42), (-0.3, 0.34, z), M('win', 0.4, emit=2.4) if f % 2 else M('glass', 0.15)))
            o.append(sphere('plant', 0.09, (-0.6, 0.12, z - 0.12), M('leaf', 0.9)))
        if f < 3:
            o.append(box('w2', (0.36, 0.04, 0.34), (1.45, 0.54, z), M('win', 0.4, emit=2.4) if R.random() < 0.5 else M('glass', 0.15)))
    # azotea con placas solares
    o.append(box('parapet', (2.65, 1.35, 0.08), (-0.3, 1.0, 2.64), M('trim')))
    for i in range(3):
        p = box('solar', (0.5, 0.7, 0.03), (-1.1 + i * 0.6, 1.0, 2.8), M('glass', 0.1))
        p.rotation_euler = (math.radians(-25), 0, 0)
        o.append(p)
    o.append(box('door', (0.4, 0.04, 0.5), (1.45, 0.54, 0.25), M('indigo', 0.5)))
    # naranjos (Murcia)
    for x in (-1.7, -0.6, 0.5, 1.6):
        o += tree_round(x, -1.45, 0.35, 0.26)
        for k in range(4):
            a = k * 1.7 + x
            o.append(sphere('orange', 0.04, (x + math.cos(a) * 0.22, -1.45 + math.sin(a) * 0.22, 0.62 + (k % 2) * 0.1), M('orange', 0.5), sub=1))
    # bici
    for dx in (-0.14, 0.14):
        o.append(cyl('wheel', 0.1, 0.02, (1.0 + dx, -0.4, 0.1), M('dark'), verts=16, rot=(math.pi / 2, 0, 0)))
    o.append(box('frame', (0.3, 0.02, 0.03), (1.0, -0.4, 0.17), M('red')))
    o.append(box('path', (0.5, 1.6, 0.02), (1.45, -0.3, 0.015), M('path')))
    return o


SCENES = {'hotel': hotel, 'clinica': clinic, 'restaurante': restaurant, 'apartamentos': apartments}


def light_rig():
    world(1.0, srgb('#3A4A78'))  # cielo de atardecer azulado (luz de relleno)
    s = sun((52, 0, -38), 3.2, 6)
    s.data.color = srgb('#FFD9A8')
    area((-5, -5, 6), 500, 6, color=srgb('#9FA6FF'))


def bake(objs, name, res, samples):
    o = join(objs, 'diorama_' + name)
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    smooth_by_angle(o, 30)
    # fuera las caras que nunca se ven (bases apoyadas en el suelo y fondo del zócalo)
    import bmesh
    bm = bmesh.new()
    bm.from_mesh(o.data)
    bm.normal_update()
    dead = [f for f in bm.faces if f.normal.z < -0.9 and f.calc_center_median().z < 0.06]
    bmesh.ops.delete(bm, geom=dead, context='FACES')
    bm.to_mesh(o.data)
    bm.free()
    # UV para la textura de luz
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=0.003, area_weight=0.0, scale_to_bounds=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    img = bpy.data.images.new('bake_' + name, res, res, alpha=False, float_buffer=True)
    for slot in o.material_slots:
        nt = slot.material.node_tree
        n = nt.nodes.new('ShaderNodeTexImage')
        n.image = img
        nt.nodes.active = n
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    s.cycles.device = 'CPU'
    s.cycles.samples = samples
    s.render.bake.margin = 6
    bpy.ops.object.bake(type='COMBINED')
    # material final: solo la textura horneada
    final = bpy.data.materials.new('baked_' + name)
    final.use_nodes = True
    nt = final.node_tree
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = img
    nt.links.new(tex.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    o.data.materials.clear()
    o.data.materials.append(final)
    return o, img


def save_img(img, path):
    img.filepath_raw = path
    img.file_format = 'JPEG' if path.endswith('.jpg') else 'PNG'
    s = bpy.context.scene
    s.render.image_settings.file_format = img.file_format
    s.render.image_settings.quality = 88
    s.view_settings.view_transform = 'Standard'
    s.view_settings.look = 'None'
    img.save_render(path, scene=s)


def preview(name, path):
    # render de comprobación con la iluminación real (sin hornear)
    light_rig()
    camera((7.5, -7.5, 6.6), (0, 0, 0.7), ortho=7.2)
    cycles(int(os.environ.get('SAMPLES', 24)), (900, 900))
    render(path)


if __name__ == '__main__':
    which = sys.argv[1:] or list(SCENES)
    mode = os.environ.get('MODE', 'bake')
    for name in which:
        reset()
        objs = SCENES[name]()
        if mode == 'preview':
            preview(name, f'/home/claude/out/d_{name}.png')
            continue
        light_rig()
        o, img = bake(objs, name, int(os.environ.get('RES', 1536)), int(os.environ.get('SAMPLES', 96)))
        jpg = os.path.join(OUT, f'{name}.jpg')
        save_img(img, jpg)
        # la textura va aparte (se carga en la web) para poder cambiarla sin tocar el modelo
        export_glb(os.path.join(OUT, f'{name}.glb'), [o], materials='NONE')
        bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, 'blender', f'{name}.blend'))
        print('OK', name)
