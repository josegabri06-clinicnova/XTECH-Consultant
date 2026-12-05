"""Regenera todos los modelos 3D de la web desde cero.

    pip install bpy          # Blender como módulo de Python (o usa el Python de Blender)
    python blender/build_all.py

Tarda unos minutos: el horneado de luz de las maquetas se hace con Cycles en CPU.
Variables útiles: RES (tamaño de textura, 2048), SAMPLES (muestras de horneado, 48).
"""
import os, subprocess, sys

here = os.path.dirname(os.path.abspath(__file__))
for script, args in (('logo.py', []), ('props.py', []), ('dioramas.py', [])):
    print('==>', script, *args)
    subprocess.run([sys.executable, os.path.join(here, script), *args], check=True)
