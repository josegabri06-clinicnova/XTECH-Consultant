"""Objetos del "caos" del día a día (portada) e iconos 3D de los servicios.

Se exportan solo geometrías: los materiales se ponen en la web (instancias con color propio).
"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import bmesh


def bend(o, angle=20, axis='X'):
    m = o.modifiers.new('bend', 'SIMPLE_DEFORM')
    m.deform_method = 'BEND'
    m.angle = math.radians(angle)
    m.deform_axis = axis


def subdiv_plane(name, w, h, cuts=10):
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=cuts, y_subdivisions=cuts, size=1)
    o = bpy.context.active_object
    o.name = name
    o.scale = (w, h, 1)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    s = o.modifiers.new('sol', 'SOLIDIFY')
    s.thickness = 0.012
    return o


def postit():
    o = subdiv_plane('prop_postit', 0.5, 0.5)
    bend(o, -35, 'X')  # esquina levantada
    return o


def paper():
    o = subdiv_plane('prop_paper', 0.46, 0.64, 12)
    bend(o, 18, 'Y')
    return o


def ticket():
    # tique con borde en dientes de sierra
    bm = bmesh.new()
    w, h, n = 0.24, 0.62, 7
    pts = [(-w / 2, h / 2), (w / 2, h / 2)]
    for i in range(n * 2 + 1):
        x = w / 2 - i * (w / (n * 2))
        y = -h / 2 + (0.025 if i % 2 else 0)
        pts.append((x, y))
    vs = [bm.verts.new((x, y, 0)) for x, y in pts]
    f = bm.faces.new(vs)
    me = bpy.data.meshes.new('ticket')
    bm.to_mesh(me)
    o = bpy.data.objects.new('prop_ticket', me)
    bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    o.modifiers.new('tri', 'TRIANGULATE')
    s = o.modifiers.new('sol', 'SOLIDIFY')
    s.thickness = 0.01
    return o


def phone():
    return box('prop_phone', (0.3, 0.6, 0.045), (0, 0, 0), bevel=0.05, segs=4)


def bubble():
    # bocadillo de mensaje (WhatsApp)
    b = box('b', (0.62, 0.36, 0.08), (0, 0, 0), bevel=0.09, segs=5)
    t = cyl('t', 0.08, 0.08, (-0.22, -0.2, 0), verts=3, rot=(0, 0, math.radians(200)))
    return join([b, t], 'prop_bubble')


def envelope():
    b = box('e', (0.62, 0.4, 0.03), (0, 0, 0), bevel=0.01)
    # solapa como pirámide plana
    bm = bmesh.new()
    v = [bm.verts.new(p) for p in [(-0.3, 0.19, 0.016), (0.3, 0.19, 0.016), (0, -0.02, 0.03)]]
    bm.faces.new(v)
    me = bpy.data.meshes.new('flap')
    bm.to_mesh(me)
    fl = bpy.data.objects.new('flap', me)
    bpy.context.collection.objects.link(fl)
    s = fl.modifiers.new('sol', 'SOLIDIFY')
    s.thickness = 0.01
    return join([b, fl], 'prop_envelope')


def coin():
    o = cyl('prop_coin', 0.16, 0.035, (0, 0, 0), verts=32)
    m = o.modifiers.new('bev', 'BEVEL')
    m.width = 0.008
    m.segments = 2
    return o


# ---------- iconos de servicios: pieza principal (cerámica) + acento (índigo) ----------

def gear(name, r=0.55, teeth=10, depth=0.22):
    bm = bmesh.new()
    pts = []
    for i in range(teeth * 4):
        a = i / (teeth * 4) * math.tau
        rr = r if (i % 4) in (0, 1) else r * 0.8
        pts.append((math.cos(a) * rr, math.sin(a) * rr))
    vs = [bm.verts.new((x, y, -depth / 2)) for x, y in pts]
    f = bm.faces.new(vs)
    ext = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, verts=[e for e in ext['geom'] if isinstance(e, bmesh.types.BMVert)], vec=(0, 0, depth))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    hole = cyl('h', r * 0.32, depth * 3, (0, 0, 0), verts=32)
    bo = o.modifiers.new('hole', 'BOOLEAN')
    bo.object = hole
    bo.operation = 'DIFFERENCE'
    apply_mods(o)
    bpy.data.objects.remove(hole)
    o.modifiers.new('tri', 'TRIANGULATE')
    m = o.modifiers.new('bev', 'BEVEL')
    m.width = 0.02
    m.segments = 2
    m.limit_method = 'ANGLE'
    return o


def icon_auto():
    g1 = gear('icon_auto_main', 0.55, 10)
    g2 = gear('icon_auto_accent', 0.34, 8, 0.18)
    g2.location = (0.7, -0.45, 0.05)
    g2.rotation_euler = (0, 0, math.radians(11))
    return [g1, g2]


def icon_data():
    base = box('icon_data_main', (1.2, 0.5, 0.08), (0, 0, -0.5), bevel=0.03)
    bars = []
    for i, h in enumerate([0.35, 0.6, 0.95]):
        bars.append(box(f'bar{i}', (0.26, 0.26, h), (-0.36 + i * 0.36, 0, -0.46 + h / 2), bevel=0.03))
    main = join([base] + bars[:2], 'icon_data_main')
    acc = bars[2]
    acc.name = 'icon_data_accent'
    return [main, acc]


def icon_soft():
    p1 = box('p1', (1.1, 0.75, 0.06), (0, 0, -0.25), bevel=0.05, segs=3)
    p2 = box('p2', (1.1, 0.75, 0.06), (0.12, 0.12, 0.0), bevel=0.05, segs=3)
    main = join([p1, p2], 'icon_soft_main')
    acc = box('icon_soft_accent', (1.1, 0.75, 0.06), (0.24, 0.24, 0.25), bevel=0.05, segs=3)
    for o in (main, acc):
        o.rotation_euler = (math.radians(-60), 0, 0)
    return [main, acc]


def icon_crm():
    nodes = [(-0.5, -0.35, 0), (0.5, -0.3, 0.1), (-0.3, 0.45, -0.1), (0.45, 0.4, 0.05)]
    parts = []
    from mathutils import Vector
    for i, a in enumerate(nodes):
        for b in nodes[i + 1:]:
            va, vb = Vector(a), Vector(b)
            d = vb - va
            c = cyl('l', 0.035, d.length, tuple((va + vb) / 2), verts=10)
            c.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
            parts.append(c)
    for p in nodes:
        parts.append(sphere('n', 0.14, p, sub=3))
    main = join(parts, 'icon_crm_main')
    acc = sphere('icon_crm_accent', 0.24, (0, 0, 0.05), sub=3)
    return [main, acc]


def icon_route():
    # chincheta de mapa: hoja de ruta
    s = sphere('s', 0.42, (0, 0, 0.3), sub=4)
    c = cyl('c', 0.36, 0.7, (0, 0, -0.2), verts=32, r2=0.0, rot=(math.pi, 0, 0))
    main = join([s, c], 'icon_route_main')
    acc = sphere('icon_route_accent', 0.17, (0, -0.3, 0.32), sub=3)
    return [main, acc]


if __name__ == '__main__':
    reset()
    props = [postit(), paper(), ticket(), phone(), bubble(), envelope(), coin()]
    for o in props:
        apply_mods(o)
        o.location = (0, 0, 0)
        smooth_by_angle(o, 40)
    export_glb(os.path.join(OUT, 'props.glb'), props, materials='NONE')

    reset()
    icons = icon_auto() + icon_data() + icon_soft() + icon_crm() + icon_route()
    for o in icons:
        apply_mods(o)
        smooth_by_angle(o, 35)
    export_glb(os.path.join(OUT, 'icons.glb'), icons, materials='NONE')

    # Hoja de contacto de los iconos para revisarlos
    white = mat('w', '#F2F2EC', 0.3)
    ind = mat('i', '#4B4AE4', 0.25, emit=1.5)
    groups = {}
    for o in icons:
        k = o.name.split('_')[1]
        groups.setdefault(k, []).append(o)
        assign(o, ind if o.name.endswith('accent') else white)
    for i, (k, objs) in enumerate(groups.items()):
        piv = bpy.data.objects.new('piv' + k, None)
        bpy.context.collection.objects.link(piv)
        for o in objs:
            o.parent = piv
        piv.location = (-5 + i * 2.5, 0, 0)
        piv.rotation_euler = (math.radians(20), math.radians(-20), 0)
    world(0.3, srgb('#0C1320'))
    area((-3, 4, 8), 1500, 10)
    area((6, -4, 4), 600, 6, color=srgb('#8C8BFF'))
    camera((0, 0, 14), lens=50)
    cycles(24, (1400, 500))
    render('/home/claude/out/icons.png')
