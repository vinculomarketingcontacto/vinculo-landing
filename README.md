# Vínculo — Landing de conversión (flow de 3 pasos)

Landing page diseñada para campañas de Facebook enfocadas en el público colombiano.  
Incluye un flujo guiado en 3 pasos para convertir visitantes en solicitudes (lead capture).

## Estructura
```
/vinculo-platform-flow
  /site
    index.html
    styles.css
    script.js
    /images
      logo.jpg
  Dockerfile
  README.md
  LICENSE
  .gitignore
```
## Qué incluye
- Diseño centrado en el logo con margen visual elegante y corporativo.
- Flujo de pasos: datos del negocio → selección de plan → formulario final.
- Textos en español adaptados al público colombiano.
- `Dockerfile` listo para desplegar en Zeabur (usar la opción Dockerfile).
- Placeholder en `script.js` para integrar webhook o Google Sheets.

## Probar localmente
```bash
docker build -t vinculo-flow .
docker run --rm -p 8080:80 vinculo-flow
# Abrir http://localhost:8080
```

## Despliegue en Zeabur
1. Subir este repositorio a GitHub.
2. Crear un Service en Zeabur, conectar el repo y seleccionar usar `Dockerfile`.
3. Desplegar — Zeabur construirá la imagen y servirá el sitio.
4. Configurar dominio y variables si lo requiere.

## Integraciones sugeridas
- Guardar leads en Google Sheets (Apps Script / webhook).
- Enviar notificación por correo al equipo o integrarlo con Zapier/Make.
- Conectar WhatsApp Business API para respuestas automáticas.

---
Si quieres que integre el envío real (Google Sheets o correo) lo dejo listo y te explico cómo conectar las credenciales sin exponer datos en público.
