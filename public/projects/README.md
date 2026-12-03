# Cómo agregar screenshots reales y nuevos proyectos

## 1. Reemplazar capturas de proyectos actuales
Podés guardar tus capturas reales en formato `.png`, `.jpg` o `.webp` dentro de cada carpeta:
- `public/projects/tutorias-app/`
- `public/projects/proyecto-tareas/`
- `public/projects/chatbot-ai/`

Luego actualizá las rutas `coverImage` y `screenshots` en `data/projects.ts`.

## 2. Agregar un proyecto nuevo
1. Creá la carpeta `public/projects/mi-nuevo-proyecto/` y subí tus screenshots (ej. `cover.png`, `screen-1.png`, `screen-2.png`).
2. Abrí `data/projects.ts` y agregá un nuevo objeto al array `projects`.
3. Automáticamente aparecerá en:
   - La sección de Proyectos Destacados de la Home (si `featured: true`)
   - El catálogo filtrable `/proyectos`
   - Su página propia de caso de estudio `/proyectos/mi-nuevo-proyecto` con galería + lightbox.
