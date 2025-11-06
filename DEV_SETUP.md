# 🧪 Configuración para Desarrollo Local

## Opciones de desarrollo sin Firebase

Si quieres desarrollar localmente sin usar Firebase, tienes estas opciones:

### Opción 1: Mock/Simulación (Desarrollo rápido)

Edita `src/utils/geminiService.ts` y activa el modo de desarrollo:

```typescript
const DEV_MODE = true; // Cambiar a false en producción

export async function generateImageWithGemini(params: GenerateImageParams) {
  if (DEV_MODE) {
    // Simular delay de API
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Devolver la imagen original (sin transformación)
    return {
      success: true,
      imageDataUrl: params.photoDataUrl,
    };
  }
  
  // ... código real de Firebase
}
```

### Opción 2: Firebase Emulator

Ejecuta las Cloud Functions localmente:

```bash
cd functions
firebase emulators:start --only functions
```

Luego configura `.env`:
```bash
VITE_FIREBASE_FUNCTION_URL=http://127.0.0.1:5001/tu-proyecto/us-central1/processGoatShotHttp
```

### Opción 3: Usar OpenAI directamente (Alternativa)

Si prefieres no usar Gemini, puedes integrar OpenAI DALL-E:

```bash
npm install openai
```

```typescript
// src/utils/openaiService.ts
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Solo para desarrollo
});

export async function generateWithDALLE(photoDataUrl: string, prompt: string) {
  const response = await openai.images.edit({
    image: photoDataUrl,
    prompt: prompt,
    n: 1,
    size: "1024x1024",
  });
  
  return response.data[0].url;
}
```

**Nota:** Usar la API directamente desde el navegador expone tu API key. En producción siempre usa un backend.

## Variables de entorno para desarrollo

Crea `.env.local` (tiene prioridad sobre `.env`):

```bash
# Para desarrollo local con emulators
VITE_FIREBASE_FUNCTION_URL=http://127.0.0.1:5001/tu-proyecto/us-central1/processGoatShotHttp

# O para testing rápido (sin transformación real)
VITE_DEV_MODE=true
```

## Testing sin transformación de IA

Si solo quieres probar el flujo sin esperar la transformación:

1. Edita `Stage4AIGeneration.tsx`
2. Reduce el timeout:

```typescript
// Simular generación instantánea para testing
setTimeout(() => {
  onComplete(photoDataUrl); // Devuelve la imagen original
}, 1000); // 1 segundo en lugar de esperar la API
```

## Debugging

Para ver logs detallados de la generación:

```typescript
// En geminiService.ts, activa logs verbose
console.log("Request body:", JSON.stringify({
  inputB64: photoDataUrl.substring(0, 50) + "...",
  mime: "image/png",
  brand,
  color,
}));
```

Abre las DevTools del navegador (F12) → Console para ver todos los logs.
