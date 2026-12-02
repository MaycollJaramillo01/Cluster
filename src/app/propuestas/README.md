# Propuestas de Fuera de Ruta

[Mitsubishi](./mitsubishi/content.ts) es la propuesta de referencia. El diseño y el reproductor están en [los componentes compartidos](./_components/Proposal.tsx), y la configuración de cada concesionaria va en su propia carpeta.

## Nueva concesionaria

1. Copia `mitsubishi/content.ts` a `propuestas/<marca>/content.ts`. Usa como `slug` el nombre de la carpeta. Cambia la marca, la persona destinataria, el vehículo, el año y el enlace de contacto.
2. Crea `propuestas/<marca>/page.tsx` con el ejemplo de abajo. La página quedará en `/propuestas/<marca>`.
3. Coloca las fotos aprobadas y el video de la marca en su carpeta dentro de `public/assets/` y actualiza sus rutas. `durationSeconds` muestra el tiempo total antes de que cargue el video. Activa `cropPortrait` si has revisado que el recorte favorece el encuadre del archivo vertical.

```tsx
import type { Metadata } from 'next';
import { Proposal } from '../_components/Proposal';
import { propuesta } from './content';

export const metadata: Metadata = { title: `Fuera de Ruta — Cluster × ${propuesta.brand}` };

export default function Page() {
  return <Proposal data={propuesta} />;
}
```

El ejemplo usa `propuesta` como nombre de la configuración exportada en `content.ts`.

Las propuestas llevan `noindex` y se pueden abrir con el enlace. Los eventos de analítica usan el `slug` de la marca como prefijo. La audiencia y las entrevistas de Cluster se comparten desde los componentes de propuestas.

## Mitsubishi

El video está incluido. `NEXT_PUBLIC_MITSUBISHI_VIDEO_URL` permite sustituirlo y `NEXT_PUBLIC_MITSUBISHI_CAPTIONS_URL` admite una pista WebVTT. Los cambios a estas variables se aplican al compilar.

Las cinco entrevistas provienen de la selección del equipo. El orden sigue las vistas públicas de YouTube consultadas el 2 de diciembre de 2026, dentro de ese conjunto. Eduardo Cáceres y Don Silvano abren la lista y presentan emprendimiento y trayectoria personal.

El PDF del equipo incluyó cinco URLs de reels. La landing enlaza a los reels de Cluster. Los enlaces individuales quedan aquí para una selección titulada.

- [DgbVLfAhZoW](https://www.instagram.com/reel/DgbVLfAhZoW/)
- [DgYyK0jBuzh](https://www.instagram.com/reel/DgYyK0jBuzh/)
- [DgYlIhVRPj1](https://www.instagram.com/reel/DgYlIhVRPj1/)
- [Df7h7SsPyPY](https://www.instagram.com/reel/Df7h7SsPyPY/)
- [DcRwTY6lC7d](https://www.instagram.com/reel/DcRwTY6lC7d/)
