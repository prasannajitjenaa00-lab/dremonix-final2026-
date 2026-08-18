export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

export const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY,
  apiSecret: import.meta.env.VITE_CLOUDINARY_API_SECRET,
  baseUrl: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME
    ? `https://res.cloudinary.com/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}`
    : '',
}

export function buildCloudinaryUrl(publicId, resourceType = 'image', options = {}) {
  const { cloudName } = cloudinaryConfig
  if (!cloudName || !publicId) return options.fallback || ''

  const transforms = options.transforms ? `${options.transforms}/` : ''
  const format = options.format ? `.${options.format}` : ''
  return `${cloudinaryConfig.baseUrl}/${resourceType}/upload/${transforms}${publicId}${format}`
}

export const appEnv = {
  firebase: firebaseConfig,
  cloudinary: cloudinaryConfig,
}
