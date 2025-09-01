// src/utils/faceApi.js
import * as faceapi from '@vladmandic/face-api';

let modelsLoaded = false;

export async function loadFaceModels(modelUrl = '/models') {
  if (modelsLoaded) return;
  // Cargar solo los modelos necesarios para SSD Mobilenet
  await faceapi.nets.ssdMobilenetv1.loadFromUri(modelUrl);
  await faceapi.nets.faceLandmark68Net.loadFromUri(modelUrl);
  await faceapi.nets.faceRecognitionNet.loadFromUri(modelUrl);
  modelsLoaded = true;
}

export function getDetectorOptions() {
  // Puedes ajustar inputSize (160/224/320) y scoreThreshold
  return new faceapi.SsdMobilenetv1Options({ minConfidence: 0.5 });
}

/**
 * Devuelve un descriptor (Float32Array de 128) de una sola cara en `input` (video/canvas/img).
 * Si no encuentra una cara, retorna null.
 */
export async function computeSingleDescriptor(input) {
  const det = await faceapi
    .detectSingleFace(input, getDetectorOptions())
    .withFaceLandmarks()
    .withFaceDescriptor();

  if (!det) return null;
  return det.descriptor; // Float32Array(128)
}

/**
 * Toma varios samples del video y devuelve el promedio (más estable).
 */
export async function averageDescriptorFromVideo(videoEl, samples = 5, delayMs = 120) {
  const descs = [];
  for (let i = 0; i < samples; i++) {
    const d = await computeSingleDescriptor(videoEl);
    if (d) descs.push(d);
    await new Promise((r) => setTimeout(r, delayMs));
  }
  if (descs.length === 0) return null;

  const len = descs[0].length; // 128
  const out = new Float32Array(len);
  for (const d of descs) {
    for (let i = 0; i < len; i++) out[i] += d[i];
  }
  for (let i = 0; i < len; i++) out[i] /= descs.length;
  return out;
}
