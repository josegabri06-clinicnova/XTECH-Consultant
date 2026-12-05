"""Logo de XTech en 3D a partir de las piezas vectoriales oficiales (lib/logo-pieces.js).

Cada pieza se simplifica (el trazado original es un calco en escalera de píxeles), se extruye
y se bisela. Se exporta una pieza por objeto, con el origen en su centro, para animarlas
por separado en la web.
"""
import re, sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *
import bmesh

SRC = os.path.join(ROOT, 'lib', 'logo-pieces.js')
CX, CY = 310 + 635 / 2, 225 + 536 / 2
SCALE = 4.2 / 635  # ancho del símbolo: 4.2 unidades
DEPTH = 0.42


def pieces():
    txt = open(SRC).read()
    for m in re.finditer(r"id: '(\w+)'.*?d: '([^']+)'", txt):
        pts = [(float(a), float(b)) for a, b in re.findall(r'([\d.]+),([\d.]+)', m.group(2))]
        yield m.group(1), pts


def rdp(pts, eps):
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    n = math.hypot(dx, dy) or 1e-9
    dmax, idx = 0, 0
    for i in range(1, len(pts) - 1):
        x, y = pts[i]
        d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / n
        if d > dmax:
            dmax, idx = d, i
    if dmax > eps:
        return rdp(pts[: idx + 1], eps)[:-1] + rdp(pts[idx:], eps)
    return [pts[0], pts[-1]]


def simplify(pts, eps):
    # cerrar: partir por el punto más lejano al primero
    far = max(range(len(pts)), key=lambda i: (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2)
    a = rdp(pts[: far + 1], eps)
    b = rdp(pts[far:] + [pts[0]], eps)
    out = a[:-1] + b[:-1]
    # quitar duplicados consecutivos
    res = []
    for p in out:
        if not res or (abs(p[0] - res[-1][0]) > 0.5 or abs(p[1] - res[-1][1]) > 0.5):
            res.append(p)
    return res


def build():
    objs = []
    for pid, pts in pieces():
        eps = 2.2 if pid != 'left' else 1.6
        poly = simplify(pts, eps)
        verts2d = [((x - CX) * SCALE, -(y - CY) * SCALE) for x, y in poly]
        me = bpy.data.meshes.new(pid)
        bm = bmesh.new()
        vs = [bm.verts.new((x, y, -DEPTH / 2)) for x, y in verts2d]
        f = bm.faces.new(vs)
        bmesh.ops.recalc_face_normals(bm, faces=[f])
        if f.normal.z > 0:
            f.normal_flip()
        ext = bmesh.ops.extrude_face_region(bm, geom=[f])
        top = [e for e in ext['geom'] if isinstance(e, bmesh.types.BMVert)]
        bmesh.ops.translate(bm, verts=top, vec=(0, 0, DEPTH))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        bm.to_mesh(me)
        bm.free()
        o = bpy.data.objects.new('piece_' + pid, me)
        bpy.context.collection.objects.link(o)
        # triangulación limpia de las tapas antes de biselar
        bpy.context.view_layer.objects.active = o
        mod = o.modifiers.new('bev', 'BEVEL')
        mod.width = 0.035
        mod.segments = 4
        mod.limit_method = 'ANGLE'
        mod.angle_limit = math.radians(30)
        mod.harden_normals = True
        tri = o.modifiers.new('tri', 'TRIANGULATE')
        apply_mods(o)
        # origen en el centro de la pieza
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        bpy.ops.object.origin_set(type='ORIGIN_GEOMETRY', center='BOUNDS')
        smooth_by_angle(o, 30)
        # de "tumbado" (plano XY) a "de pie" mirando a cámara (plano XZ): así llega
        # bien orientado a three.js, donde Y es arriba y la cámara mira hacia -Z.
        from mathutils import Matrix
        o.matrix_world = Matrix.Rotation(math.radians(90), 4, 'X') @ o.matrix_world
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
        print(pid, len(poly), 'vértices de contorno', tuple(round(v, 3) for v in o.location))
        objs.append(o)
    return objs


if __name__ == '__main__':
    reset()
    objs = build()
    white = mat('Ceramica', '#F2F2EC', rough=0.28)
    indigo = mat('Indigo', '#4B4AE4', rough=0.2, emit=2.0)
    for o in objs:
        assign(o, indigo if o.name.endswith('accent') else white)
    export_glb(os.path.join(OUT, 'logo.glb'), objs, materials='NONE')

    # Render de comprobación / imagen estática de respaldo
    world(0.4, srgb('#0C1320'))
    for o in objs:
        o.rotation_euler = (math.radians(-12), math.radians(22), 0)
    bpy.ops.object.select_all(action='DESELECT')
    import mathutils
    piv = bpy.data.objects.new('piv', None)
    bpy.context.collection.objects.link(piv)
    for o in objs:
        o.rotation_euler = (0, 0, 0)
        o.parent = piv
    piv.rotation_euler = (math.radians(-6), 0, math.radians(-22))
    area((-4, -6, 3), 900, 6, target=(0, 0, 0))
    area((5, -3, -2), 600, 5, color=srgb('#8C8BFF'), target=(0, 0, 0))
    area((0, 3, 5), 300, 6, target=(0, 0, 0))
    camera((0, -11, 0), lens=60)
    cycles(int(os.environ.get('SAMPLES', 48)), (1600, 1200))
    bpy.context.scene.render.film_transparent = True
    render(os.path.join(OUT, 'hero-render.png'))
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ROOT, 'blender', 'logo.blend'))
