import { Hairstyle, UserImage } from '../constants/types';

/**
 * Configuration for Replicate API
 * To use this service, you'll need to:
 * 1. Sign up at https://replicate.com
 * 2. Get your API token
 * 3. Set it as an environment variable or replace REPLICATE_API_TOKEN
 */
const REPLICATE_API_TOKEN = process.env.EXPO_PUBLIC_REPLICATE_API_TOKEN || '';
const REPLICATE_API_URL = 'https://api.replicate.com/v1/predictions';

interface ReplicateResponse {
  id: string;
  status: 'starting' | 'processing' | 'succeeded' | 'failed' | 'canceled';
  output?: string[];
  error?: string;
}

interface ProcessImageParams {
  imageUri: string;
  hairstyle: Hairstyle;
}

/**
 * Uploads an image to a temporary storage (you'll need to implement this)
 * For production, use a service like Cloudinary, AWS S3, or similar
 */
async function uploadImageToPublicUrl(uri: string): Promise<string> {
  // TODO: Implement actual image upload
  // For now, return the local URI (won't work with Replicate)
  console.warn('Image upload not implemented. Using local URI:', uri);
  return uri;
}

/**
 * Process an image with a hairstyle using Replicate API
 *
 * Example model: You can use models like:
 * - "stability-ai/sdxl" for general image generation
 * - Custom models for hairstyle transfer
 *
 * Note: This is a template. You'll need to choose an appropriate model
 * from Replicate's model library for hairstyle transformation.
 */
export async function processImageWithHairstyle({
  imageUri,
  hairstyle,
}: ProcessImageParams): Promise<string> {
  try {
    if (!REPLICATE_API_TOKEN) {
      throw new Error(
        'Replicate API token not configured. Please set EXPO_PUBLIC_REPLICATE_API_TOKEN'
      );
    }

    // Upload image to public URL
    const publicImageUrl = await uploadImageToPublicUrl(imageUri);

    // Create prediction
    const response = await fetch(REPLICATE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${REPLICATE_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        // Replace with actual model version
        version: 'YOUR_MODEL_VERSION_HERE',
        input: {
          image: publicImageUrl,
          prompt: `Apply ${hairstyle.name} hairstyle to the person in the image`,
          // Add other parameters as needed by your chosen model
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Replicate API error: ${response.statusText}`);
    }

    const prediction: ReplicateResponse = await response.json();

    // Poll for results
    return await pollForResult(prediction.id);
  } catch (error) {
    console.error('Error processing image with Replicate:', error);
    throw error;
  }
}

/**
 * Poll Replicate API for prediction results
 */
async function pollForResult(predictionId: string): Promise<string> {
  const maxAttempts = 60; // 60 attempts * 2 seconds = 2 minutes max
  let attempts = 0;

  while (attempts < maxAttempts) {
    const response = await fetch(
      `${REPLICATE_API_URL}/${predictionId}`,
      {
        headers: {
          'Authorization': `Token ${REPLICATE_API_TOKEN}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to get prediction status: ${response.statusText}`);
    }

    const prediction: ReplicateResponse = await response.json();

    if (prediction.status === 'succeeded') {
      if (prediction.output && prediction.output.length > 0) {
        return prediction.output[0];
      }
      throw new Error('No output from prediction');
    }

    if (prediction.status === 'failed') {
      throw new Error(prediction.error || 'Prediction failed');
    }

    if (prediction.status === 'canceled') {
      throw new Error('Prediction was canceled');
    }

    // Wait 2 seconds before polling again
    await new Promise((resolve) => setTimeout(resolve, 2000));
    attempts++;
  }

  throw new Error('Prediction timed out');
}

/**
 * Process multiple images with multiple hairstyles
 * Returns a map of image IDs to processed image URLs
 */
export async function processImagesWithHairstyles(
  images: UserImage[],
  hairstyles: Hairstyle[]
): Promise<Map<string, string[]>> {
  const results = new Map<string, string[]>();

  for (const image of images) {
    const processedImages: string[] = [];

    for (const hairstyle of hairstyles) {
      try {
        const processedUrl = await processImageWithHairstyle({
          imageUri: image.uri,
          hairstyle,
        });
        processedImages.push(processedUrl);
      } catch (error) {
        console.error(
          `Failed to process image ${image.id} with hairstyle ${hairstyle.name}:`,
          error
        );
        // Continue with other hairstyles even if one fails
      }
    }

    results.set(image.id, processedImages);
  }

  return results;
}

/**
 * Mock function for testing without actual API calls
 * Returns fake processed image URLs after a delay
 */
export async function mockProcessImages(
  images: UserImage[],
  hairstyles: Hairstyle[]
): Promise<Map<string, string[]>> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const results = new Map<string, string[]>();

  for (const image of images) {
    const mockResults = hairstyles.map(() => image.uri);
    results.set(image.id, mockResults);
  }

  return results;
}
