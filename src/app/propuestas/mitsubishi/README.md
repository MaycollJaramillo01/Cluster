# Fuera de Ruta — configuración previa a compartir

Ruta: `/propuestas/mitsubishi`. Es una propuesta sin indexación, pero el enlace no requiere contraseña y puede ser visto por cualquiera que lo reciba.

Antes de enviar:

- Revisar las fotografías aprobadas de la L200 y confirmar el modelo comercializado en Honduras. Todas las fotografías de la propuesta provienen de la carpeta aprobada y se ampliaron con FFmpeg.
- El video local está incluido; configurar `NEXT_PUBLIC_MITSUBISHI_CAPTIONS_URL` con subtítulos WebVTT si no están integrados en el video. `NEXT_PUBLIC_MITSUBISHI_VIDEO_URL` permite cambiar el archivo.
- Revisar los cinco enlaces de YouTube y clips de Instagram facilitados por el equipo, su reproducción y subtítulos.
- Configurar `NEXT_PUBLIC_MITSUBISHI_CONTACT_URL` con el calendario o WhatsApp confirmado del director. Hasta entonces no aparece un enlace de contacto.
- Actualizar las estadísticas y su fecha, y revisar el contenido con el equipo comercial.
- Configurar la medición existente del sitio mediante `NEXT_PUBLIC_GTM_ID` o `NEXT_PUBLIC_GA4_ID` y comprobar en la herramienta de analítica los eventos `mitsubishi_proposal_view`, `mitsubishi_video_play`, `mitsubishi_interview_open`, `mitsubishi_instagram_clip_click` y `mitsubishi_contact_click`. Sin proveedor configurado, los eventos no se almacenan.

Las variables `NEXT_PUBLIC_` se incorporan al compilar; hay que reconstruir después de modificarlas.
