export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
export const MEDIA_URL = import.meta.env.VITE_MEDIA_URL || "http://localhost:3000/media";
export const IMG_URL = MEDIA_URL;

export const getImageUrl = (img) => {
  const fallback = "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800";
  if (!img) return fallback;

  const rawUrl = typeof img === "string" ? img : img.url;
  if (!rawUrl) return fallback;

  // Cloudinary / external HTTPS URL asel tar direct return kar
  if (rawUrl.startsWith("http://") || rawUrl.startsWith("https://")) {
    return rawUrl;
  }

  // Local media filename asel tar slash barobar jod
  const cleanPath = rawUrl.replace(/^\/+/, "");
  return `${IMG_URL}/${cleanPath}`;
};