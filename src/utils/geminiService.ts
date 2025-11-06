// URL de tu Cloud Function de Firebase
const FIREBASE_FUNCTION_URL = import.meta.env.VITE_FIREBASE_FUNCTION_URL || 
  "https://us-central1-lenovo-experiences.cloudfunctions.net/generateImageGemini";

export interface GenerateImageParams {
  photoDataUrl: string;
  name: string;
  wish: string;
  brand?: string;
  color?: string;
}

export interface GenerateImageResult {
  success: boolean;
  imageDataUrl?: string;
  error?: string;
}

/**
 * Genera una imagen usando tu Cloud Function de Firebase (processGoatShotHttp)
 * que internamente usa Gemini para transformar la foto
 */
export async function generateImageWithGemini(
  params: GenerateImageParams
): Promise<GenerateImageResult> {
  try {
    const { photoDataUrl, name, wish } = params;

    // Construir prompt personalizado basado en el deseo del usuario
    const prompt = `Transform the uploaded photo of a person into a photorealistic, cinematic portrait that brings their wish to life. The person's facial identity must be preserved faithfully, while appearing attractive, youthful, and flattering. Emphasize smooth natural skin, wrinkle-free complexion, clear bright eyes, natural symmetry, healthy glow, and subtle photogenic enhancements. Hair color and hairstyle must remain exactly as in the uploaded photo, with no changes.

The transformation should fulfill their specific wish: "${wish}"

Create a scene that represents their dream coming true:
- If it's about being a professional (doctor, engineer, athlete, etc.), show them in that professional context with appropriate attire and environment
- If it's about personal achievements (being famous, successful, etc.), create an inspiring scene that represents that success
- If it's about physical transformation (being stronger, more confident, etc.), enhance their appearance while maintaining their identity
- If it's about experiences (traveling, performing, etc.), place them in that dream scenario

Style Guidelines:
- Photorealistic and cinematic quality
- Professional lighting that enhances their features
- Rich, vibrant colors that convey success and achievement
- Background that supports and enhances the wish fulfillment
- Overall composition should feel inspiring and aspirational

Personal Context:
- Person's name: ${name}
- Their specific wish: ${wish}

Make the transformation feel personal, meaningful, and true to their specific dream while maintaining their recognizable identity.`;

    // Llamar a tu Cloud Function generateImageGemini
    const response = await fetch(FIREBASE_FUNCTION_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: prompt,
        inputB64: photoDataUrl,
        mime: "image/png",
        model: "gemini-2.5-flash-image-preview",
        saveToStorage: false, // Devolver base64 directamente
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      return {
        success: false,
        error: `Error ${response.status}: ${errorText}`,
      };
    }

    const result = await response.json();

    if (result.status === "done") {
      if (result.b64) {
        // Respuesta con base64 directo
        return {
          success: true,
          imageDataUrl: result.b64, // Ya viene en formato data:image/png;base64,...
        };
      } else if (result.url) {
        // Respuesta con URL (si saveToStorage fuera true)
        const imageResponse = await fetch(result.url);
        const imageBlob = await imageResponse.blob();
        
        const imageDataUrl = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(imageBlob);
        });

        return {
          success: true,
          imageDataUrl,
        };
      }
    }
    
    return {
      success: false,
      error: result.error || "No se pudo generar la imagen",
    };
  } catch (error) {    
    const errorMessage = error instanceof Error ? error.message : String(error);
    
    // Detectar errores de red
    if (errorMessage.includes("Failed to fetch") || errorMessage.includes("NetworkError")) {
      return {
        success: false,
        error: "Error de conexión. Verifica tu internet y que la URL de Firebase esté configurada correctamente.",
      };
    }

    return {
      success: false,
      error: errorMessage || "Error desconocido al generar la imagen",
    };
  }
}
