# Estructura de Componentes - Genie Experience

## 📁 Organización del Proyecto

```
src/
├── components/          # Componentes de las etapas
│   ├── StartScreen.tsx       # Pantalla inicial con solicitud de micrófono
│   ├── Stage1Lamp.tsx        # Soplar para liberar al genio
│   ├── Stage2Form.tsx        # Formulario de nombre y deseo
│   ├── Stage3Camera.tsx      # Captura de foto
│   ├── Stage4PhotoPreview.tsx # Previsualización de foto
│   ├── Stage5Reveal.tsx      # Revelado con soplido
│   └── Stage6Complete.tsx    # Pantalla de finalización
├── utils/
│   └── styles.ts        # Estilos compartidos (btn, input)
├── App.tsx              # Componente principal con lógica de estado
└── main.tsx             # Punto de entrada
```

## 🎯 Componentes

### StartScreen
**Responsabilidad:** Pantalla de bienvenida inicial
- Solicita permisos de micrófono
- Muestra título y descripción de la experiencia

**Props:**
- `onStart: () => void` - Callback al iniciar la experiencia

---

### Stage1Lamp
**Responsabilidad:** Primera etapa - Liberar al genio
- Detecta soplido mediante Web Audio API
- Muestra progreso visual con barra
- Detecta niveles de audio RMS vs umbral
- Permite simulación manual de soplido

**Props:**
- `blowDetected: boolean` - Si se detectó soplido
- `micStatus: "idle" | "ok" | "denied"` - Estado del micrófono
- `genieRevealed: boolean` - Si el genio fue revelado
- `blowProgress: number` - Progreso del soplido (0-100)
- `isBlowing: boolean` - Si está soplando actualmente
- `currentRMS: number` - Nivel actual de audio RMS
- `threshold: number` - Umbral de detección
- `simulateBlow: () => void` - Función para simular soplido

**Características:**
- Visualización de lámpara mágica con gradientes
- Feedback visual del nivel de audio en tiempo real
- Barra de progreso durante el soplido
- Botón de simulación para casos sin micrófono

---

### Stage2Form
**Responsabilidad:** Segunda etapa - Captura de datos
- Formulario para capturar nombre del usuario
- Campo para escribir el deseo
- Control deslizante para ajustar sensibilidad de detección

**Props:**
- `name: string` - Nombre del usuario
- `wish: string` - Deseo del usuario
- `setName: (v: string) => void` - Setter del nombre
- `setWish: (v: string) => void` - Setter del deseo
- `onSubmit: (e: FormEvent) => void` - Handler del formulario
- `threshold: number` - Umbral actual de sensibilidad
- `setThreshold: (v: number) => void` - Setter del umbral

**Características:**
- Validación de campos requeridos
- Ajuste de sensibilidad de 0.05 a 0.3
- Diseño de formulario consistente

---

### Stage3Camera
**Responsabilidad:** Tercera etapa - Captura de foto
- Activa cámara del dispositivo
- Preview en tiempo real del video
- Captura foto cuando el usuario confirma

**Props:**
- `videoRef: RefObject<HTMLVideoElement | null>` - Referencia al elemento video
- `photoCanvasRef: RefObject<HTMLCanvasElement | null>` - Referencia al canvas
- `cameraReady: boolean` - Si la cámara está lista
- `takePhoto: () => void` - Función para capturar foto

**Características:**
- Preferencia de cámara frontal (`facingMode: "user"`)
- Resolución ideal de 720x1280
- Canvas oculto para procesamiento
- Feedback visual del estado de la cámara

---

### Stage4PhotoPreview
**Responsabilidad:** Cuarta etapa - Previsualización
- Muestra la foto capturada
- Permite repetir la foto o continuar
- Redibuja foto desde data URL

**Props:**
- `photoCanvasRef: RefObject<HTMLCanvasElement | null>` - Referencia al canvas
- `onRepeat: () => void` - Volver a tomar foto
- `onReveal: () => void` - Continuar al revelado
- `name: string` - Nombre del usuario (para saludo)
- `photoDataUrl: string | null` - Data URL de la foto
- `redrawPhotoFromDataURLAsync: (canvas, dataURL) => Promise<void>` - Función asíncrona de redibujado

**Características:**
- Redibujado asíncrono de la imagen
- Dos opciones: repetir o continuar
- Saludo personalizado al usuario

---

### Stage5Reveal
**Responsabilidad:** Quinta etapa - Revelado del deseo
- Cubre la foto con textura de arena
- Detecta soplido en tiempo real
- Borra arena gradualmente mientras se sopla
- Muestra información de debug del micrófono

**Props:**
- `photoCanvasRef: RefObject<HTMLCanvasElement | null>` - Canvas de la foto
- `sandCanvasRef: RefObject<HTMLCanvasElement | null>` - Canvas de arena
- `revealedPct: number` - Porcentaje revelado (0-100)
- `isBlowing: boolean` - Si está soplando
- `simulateBlow: () => void` - Simulación manual
- `micStatus: "idle" | "ok" | "denied"` - Estado del mic
- `currentRMS: number` - Nivel de audio actual
- `threshold: number` - Umbral de detección
- `name: string` - Nombre del usuario
- `wish: string` - Deseo del usuario
- `photoDataUrl: string | null` - Data URL de la foto
- `redrawPhotoFromDataURLAsync: (canvas, dataURL) => Promise<void>`
- `initSandLayer: (w, h) => void` - Inicializar capa de arena
- `sandReady: boolean` - Si la arena está lista

**Características:**
- Generación procedural de textura de arena
- Borrado en tiempo real con composición `destination-out`
- Panel de debug con información del micrófono
- Progreso acumulativo del revelado
- Transición automática a etapa 6 al 100%

---

### Stage6Complete
**Responsabilidad:** Sexta etapa - Finalización
- Muestra la foto completamente revelada
- Mensaje de éxito personalizado
- Botón para reiniciar la experiencia

**Props:**
- `photoCanvasRef: RefObject<HTMLCanvasElement | null>` - Canvas de la foto
- `name: string` - Nombre del usuario
- `wish: string` - Deseo del usuario
- `photoDataUrl: string | null` - Data URL de la foto
- `redrawPhotoFromDataURLAsync: (canvas, dataURL) => Promise<void>`
- `onGoToStart: () => void` - Reiniciar experiencia completa

**Características:**
- Diseño con efectos de luz turquesa
- Mensaje personalizado con nombre y deseo
- Reinicio completo de estados y recursos
- Foto sin capa de arena

---

## 🎨 Utilities

### styles.ts
**Funciones exportadas:**
- `btn(): CSSProperties` - Estilos base para botones con gradiente
- `input(): CSSProperties` - Estilos base para inputs del formulario

---

## 🧠 App.tsx - Lógica Central

El componente `App` mantiene:

### Estado
- `stage` - Etapa actual (1-6)
- `started` - Si la experiencia inició
- `micStatus` - Estado del micrófono
- `blowProgress`, `isBlowing`, `currentRMS` - Estados de detección de soplido
- `threshold` - Sensibilidad de detección (ajustable)
- `name`, `wish` - Datos del usuario
- `photoTaken`, `photoDataUrl` - Estado de la foto
- `revealedPct`, `sandReady` - Estado del revelado

### Referencias
- `audioCtxRef`, `analyserRef`, `micStreamRef` - Web Audio API
- `rafRef` - RequestAnimationFrame para loop de audio
- `videoRef`, `photoCanvasRef`, `sandCanvasRef` - Elementos multimedia

### Funciones principales
- `handleStart()` - Inicializar micrófono y Web Audio API
- `loopAudio()` - Loop continuo de análisis de audio RMS
- `setupCamera()` - Activar MediaDevices para foto
- `takePhoto()` - Capturar foto desde video a canvas
- `redrawPhotoFromDataURLAsync()` - Redibujar imagen asíncronamente
- `initSandLayer()` - Generar textura de arena procedural
- `eraseSandBurst()` - Borrar arena en múltiples círculos
- `simulateBlow()` - Simular soplido para testing
- `handleGoToStart()` - Reset completo de la aplicación

### Detección de soplido
La detección usa:
1. Web Audio API con `AudioContext` y `AnalyserNode`
2. Cálculo de RMS (Root Mean Square) del buffer de audio
3. Comparación contra umbral configurable (default: 0.1)
4. RequestAnimationFrame para procesamiento en tiempo real
5. Acumulación de progreso por frame cuando se detecta soplido

---

## 🔄 Flujo de la Aplicación

```
StartScreen
    ↓ (Permisos de micrófono)
Stage1Lamp (Soplar 100%)
    ↓
Stage2Form (Nombre + Deseo)
    ↓
Stage3Camera (Capturar foto)
    ↓
Stage4PhotoPreview (Repetir ← → Continuar)
    ↓
Stage5Reveal (Soplar para revelar)
    ↓
Stage6Complete (Reiniciar → StartScreen)
```

---

## 🎮 Características Técnicas

### Web Audio API
- Análisis en tiempo real del micrófono
- Cálculo de RMS para detectar soplidos
- Umbral configurable por el usuario

### Canvas API
- Captura de video a imagen
- Generación procedural de texturas
- Composición `destination-out` para borrado
- Redibujado asíncrono de imágenes

### MediaDevices API
- Acceso a cámara con `getUserMedia`
- Preferencia de cámara frontal
- Manejo de permisos

### React Patterns
- Hooks: useState, useRef, useEffect
- Refs para elementos DOM y multimedia
- Gestión de estado centralizada en App
- Componentes funcionales con TypeScript

---

## 🐛 Debug Features

El componente Stage5Reveal incluye un panel de debug que muestra:
- Estado del micrófono (ok/denied)
- Si está detectando soplido en tiempo real
- Nivel RMS actual vs umbral configurado
- Estado de preparación de la arena
- Porcentaje de revelado

Además, hay logs en consola para:
- Inicialización de etapas
- Cambios en detección de soplido
- Errores en canvas o redibujado
- Progreso del revelado

---

## 🔧 Testing

Cada etapa que requiere soplido incluye un botón "Simular soplido" que:
- Funciona incluso si el micrófono está denegado
- Permite testing sin hardware de micrófono
- Simula progreso realista con intervalos
