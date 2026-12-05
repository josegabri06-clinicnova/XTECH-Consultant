// Puntos interactivos sobre cada maqueta 3D. Cada punto señala la parte del negocio donde
// actúa un módulo del sistema (los textos salen de lib/content.js → projects[].modules).
// p = posición en la maqueta, en coordenadas de Blender (x, y, z con z hacia arriba).

export const hotspots = {
  stayra: [
    { module: 'Reservas multicanal', p: [-0.65, 0.95, 2.75] },
    { module: 'Recepción', p: [-0.65, 0.45, 0.45] },
    { module: 'Limpieza y mantenimiento', p: [1.45, 0.75, 1.5] },
    { module: 'Portal del huésped', p: [0.8, -0.9, 0.2] },
    { module: 'Copiloto con IA', p: [-1.7, 1.2, 2.2] },
  ],
  clinicnova: [
    { module: 'Asistente de citas en WhatsApp', p: [-0.6, 0.38, 2.2] },
    { module: 'Agenda por profesional', p: [1.15, 0.9, 1.15] },
    { module: 'Recordatorios interactivos', p: [-0.6, 0.2, 0.7] },
    { module: 'Cobros con tarjeta', p: [1.25, -1.3, 0.4] },
  ],
  '4stancias': [
    { module: 'Alojamientos', p: [-0.3, 0.34, 1.95] },
    { module: 'Panel de administración', p: [-0.5, 1.0, 2.95] },
    { module: 'Formulario de contacto', p: [1.45, 0.54, 0.6] },
    { module: 'Reseñas', p: [-0.6, -1.45, 0.75] },
  ],
};

// Qué maqueta se ve con cada proyecto.
export const projectModel = { stayra: 'hotel', clinicnova: 'clinica', '4stancias': 'apartamentos' };
