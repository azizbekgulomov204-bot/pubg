const PLACEHOLDER_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect fill='%231a1a1a' width='400' height='300'/%3E%3Crect fill='%23222' x='20' y='20' width='360' height='260' rx='4'/%3E%3Ctext fill='%23f0c040' font-family='Arial,sans-serif' font-size='18' font-weight='bold' text-anchor='middle' x='200' y='145'%3EPUBG HUB%3C/text%3E%3Ctext fill='%23666' font-family='Arial,sans-serif' font-size='12' text-anchor='middle' x='200' y='170'%3EImage Unavailable%3C/text%3E%3C/svg%3E`;

export function getSafeImage(primaryImage, fallbackImage = PLACEHOLDER_SVG) {
  if (!primaryImage || primaryImage === '') {
    return fallbackImage;
  }
  return primaryImage;
}

export function handleImageError(e, fallback) {
  if (e.target.src !== (fallback || PLACEHOLDER_SVG)) {
    e.target.onerror = null;
    e.target.src = fallback || PLACEHOLDER_SVG;
  }
}

export { PLACEHOLDER_SVG };
