# FREYA — Landing Page

Landing de impacto (no e-commerce) para FREYA: moda sostenible tejida a mano por mujeres tejedoras.

## Cómo abrir el proyecto
No necesita build ni instalación. Abre `index.html` directamente en el navegador, o sirve la carpeta con:

```bash
npx serve .
# o
python3 -m http.server 8080
```

## Estructura
```
freya-landing/
├── index.html          → todo el contenido y secciones
├── css/styles.css       → paleta, tipografía, layout (variables CSS en :root)
├── js/main.js           → WhatsApp routing, selector de color, animaciones
└── assets/img/          → fotos reales extraídas del catálogo PDF
```

## Pendientes a editar (buscar `EDITA` / `TODO` en el código)
1. **Número de WhatsApp** — `js/main.js`, constante `WHATSAPP_NUMBER`. Puse `51993003788` como referencia, confirmar si es el definitivo.
2. **Cifras de impacto** — `index.html`, secciones `.hero-badge` e `.impact-grid` (número de tejedoras, etc.) son placeholders, reemplazar con datos reales.
3. **Correo y ubicación** en el footer (`hola@freya.pe` y "Perú" son placeholders).
4. **Colores simulados**: en el selector de color de cada producto, los swatches de Terracota, Oliva y Mostaza usan un filtro CSS (`data-filter`) sobre la foto neutra porque aún no hay foto real en ese color. En cuanto tengan esa pieza fotografiada, reemplacen `data-img` con la foto real y quiten `data-filter="..."` (dejarlo en `"none"`).
5. **Fotos de las tejedoras**: no se incluyeron fotos de personas reales (no las tenía). La sección "Nosotras" usa una foto de producto como visual — si tienen fotos reales del equipo tejiendo, se recomienda reemplazarlas ahí para más impacto emocional.

## Botón de WhatsApp (flujo triple)
El botón flotante (esquina inferior derecha) despliega 3 opciones, cada una con su propio mensaje prellenado, definidas en `js/main.js` → `WA_MESSAGES`:
- `tejedora` → postular al equipo
- `b2c` → interés en comprar una pieza
- `b2b` → alianza corporativa / ferias / regalos

Todos los botones "Quiero una pieza", "Postular", "Hablar sobre pedido B2B", etc. en el resto de la página usan la misma lógica vía la clase `wa-trigger` + atributo `data-wa`.

## Siguientes pasos sugeridos
- Conectar dominio/hosting (GoDaddy) — subir esta carpeta tal cual a un hosting estático.
- Agregar Google Analytics / Meta Pixel si van a correr campañas.
- Reemplazar textos de impacto por datos reales antes de publicar.
- Opcional: mover `WHATSAPP_NUMBER` y mensajes a variables de entorno si en el futuro se agrega backend.
