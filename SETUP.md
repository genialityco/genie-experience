# 🔧 Configuración e Instrucciones

## 📋 Pasos para configurar el proyecto

### 1. Desplegar Cloud Function en Firebase

Tu función `processGoatShotHttp` ya debe estar desplegada en Firebase. Si no lo está:

```bash
cd functions
npm install
firebase deploy --only functions:processGoatShotHttp
```

Anota la URL que te da Firebase al desplegar (algo como):
```
https://us-central1-tu-proyecto.cloudfunctions.net/processGoatShotHttp
```

### 2. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```bash
# .env
VITE_FIREBASE_FUNCTION_URL=https://us-central1-tu-proyecto.cloudfunctions.net/processGoatShotHttp
```

**⚠️ Importante:** 
- NO subas este archivo a Git (ya está en .gitignore)
- NO compartas tu API key públicamente
- Usa `.env.example` como referencia

### 3. Instalar y ejecutar

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build
```

## 🎮 Cómo usar la aplicación

### Flujo de la experiencia:

1. **Pantalla de inicio:** Haz clic en "Comenzar Experiencia"
2. **Stage 1 - Liberar al Genio:** Sopla en el micrófono para liberar al genio
3. **Stage 2 - Formulario:** Ingresa tu nombre y tu deseo
4. **Stage 3 - Cámara:** Toma tu foto
5. **Stage 4 - Vista previa:** Revisa tu foto (puedes repetir o continuar)
6. **Stage 4.5 - Generación IA:** Espera mientras Gemini genera tu imagen transformada (10-30 segundos)
7. **Stage 5 - Revelar:** Sopla para quitar la arena y revelar tu imagen transformada
8. **Stage 6 - Completado:** ¡Disfruta tu transformación mágica!

## 🔧 Ajustar sensibilidad del micrófono

En el **Stage 2 (Formulario)**, encontrarás un slider de sensibilidad:
- **Más bajo (0.05-0.08):** Requiere soplar más fuerte
- **Medio (0.10-0.15):** Balance recomendado
- **Más alto (0.18-0.25):** Detecta soplidos más suaves

Ajusta según tu micrófono y ambiente.

## 🎨 Personalizar el prompt de IA

Para cambiar cómo la IA transforma las fotos, edita el prompt en tu Cloud Function:

```typescript
functions/src/index.ts
```

Busca `DEFAULT_PROMPT` o `basePrompt` en Firestore (colección `photo_booth_prompts`) y modifica:
- La vestimenta del personaje
- El fondo/ambiente
- El estilo artístico
- Los colores y efectos de iluminación

También puedes pasar el parámetro `brand` para usar prompts personalizados por marca.

## 🐛 Solución de problemas comunes

### "Error de cuota excedido" o "Error 502"
- **Causa:** Tu Cloud Function puede tener problemas con la API de Gemini o límites de cuota
- **Solución:** 
  - Verifica los logs de Firebase: `firebase functions:log`
  - Asegúrate que el secret `GEMINI_API_KEY` esté configurado en Firebase
  - Habilita billing en Google Cloud Console si es necesario

### "No se detecta el micrófono"
- **Causa:** Permisos de navegador bloqueados
- **Solución:** Permite el acceso al micrófono en la configuración del navegador (icono de candado/configuración en la barra de direcciones)

### "La cámara no funciona"
- **Causa:** Permisos bloqueados o cámara en uso
- **Solución:** 
  - Permite el acceso a la cámara
  - Cierra otras aplicaciones que usen la cámara
  - Recarga la página

### "Error de conexión" o "Failed to fetch"
- **Causa:** La URL de Firebase no está configurada o es incorrecta
- **Solución:** 
  - Verifica que el archivo `.env` exista y tenga la URL correcta
  - Asegúrate que la Cloud Function esté desplegada
  - Verifica CORS si usas un dominio personalizado

## 📱 Compatibilidad

### Navegadores soportados:
- ✅ Chrome/Edge (recomendado)
- ✅ Firefox
- ✅ Safari (iOS 14+)
- ⚠️ Mobile browsers (algunas funciones pueden variar)

### Requisitos:
- Micrófono funcional
- Cámara web/frontal
- Conexión a internet (para llamadas a Gemini API)

## 🚀 Deploy en producción

### Opción 1: Vercel

```bash
npm install -g vercel
vercel
```

**Importante:** Configura la variable de entorno `VITE_FIREBASE_FUNCTION_URL` en el dashboard de Vercel.

### Opción 2: Netlify

```bash
npm run build
# Sube la carpeta dist/ a Netlify
```

Configura la variable de entorno en la configuración del sitio.

### Opción 3: GitHub Pages

```bash
npm run build
# Sube el contenido de dist/ a tu repositorio gh-pages
```

## 📊 Monitoreo de uso de API

Puedes monitorear el uso de tu Cloud Function en:

- **Firebase Console:** Logs, métricas, y estadísticas de invocaciones
- **Google Cloud Console:** Uso de Gemini API, costos, y cuotas
- Comando: `firebase functions:log --only processGoatShotHttp`

## 🤝 Soporte

Si encuentras problemas:
1. Revisa la consola del navegador (F12) para ver logs
2. Verifica que los permisos de micrófono/cámara estén habilitados
3. Confirma que tu API key sea válida y tenga cuota disponible

---

**¡Disfruta la experiencia mágica! 🧞‍♂️✨**
