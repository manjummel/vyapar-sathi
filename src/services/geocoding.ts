export interface ReverseGeocodeResult {
  address: string;
  village: string;
  district?: string;
  state?: string;
}

/**
 * Forward geocodes a human-readable address string into latitude and longitude coordinates.
 * Primary: OpenStreetMap Nominatim
 */
export async function forwardGeocode(query: string): Promise<{lat: number, lng: number} | null> {
  if (!query || query.trim() === '') return null;
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=jsonv2&limit=1`,
      {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'RuralEnterpriseAdvisoryApp/1.0',
        },
      }
    );
    clearTimeout(timeoutId);
    
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        if (!isNaN(lat) && !isNaN(lon)) {
          return { lat, lng: lon };
        }
      }
    }
  } catch (err) {
    console.warn('Nominatim forward geocode attempt failed:', err);
  }
  return null;
}

/**
 * Reverse geocodes latitude and longitude into a human-readable address.
 * Primary: OpenStreetMap Nominatim
 * Fallback: BigDataCloud Reverse Geocoding Client
 */
export async function reverseGeocode(
  lat: number,
  lng: number,
  language: string = 'en'
): Promise<ReverseGeocodeResult> {
  const isHindi = language === 'hi';

  // 1. Primary: OpenStreetMap Nominatim (Accurate Indian Village/Town/District data)
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=${isHindi ? 'hi,en' : 'en'}`,
      {
        signal: controller.signal,
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'RuralEnterpriseAdvisoryApp/1.0',
        },
      }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const addr = data.address || {};

      const village =
        addr.village ||
        addr.town ||
        addr.suburb ||
        addr.neighbourhood ||
        addr.hamlet ||
        addr.locality ||
        addr.city_district ||
        addr.city ||
        '';

      const district = addr.state_district || addr.county || addr.district || '';
      const state = addr.state || '';

      const parts = [village, district, state].filter(Boolean);
      const cleanAddress =
        parts.length > 0
          ? parts.join(', ')
          : data.display_name
          ? data.display_name.split(',').slice(0, 3).join(', ')
          : '';

      if (cleanAddress) {
        return {
          address: cleanAddress,
          village: village || cleanAddress,
          district,
          state,
        };
      }
    }
  } catch (err) {
    console.warn('Nominatim reverse geocode attempt failed:', err);
  }

  // 2. Backup Fallback: BigDataCloud Reverse Geocode API
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3500);

    const res = await fetch(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=${isHindi ? 'hi' : 'en'}`,
      { signal: controller.signal }
    );
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const village = data.locality || data.city || '';
      const district = data.localityInfo?.administrative?.[2]?.name || data.principalSubdivision || '';
      const state = data.principalSubdivision || '';

      const parts = [village, district, state].filter(Boolean);
      const cleanAddress = parts.join(', ');

      if (cleanAddress) {
        return {
          address: cleanAddress,
          village: village || cleanAddress,
          district,
          state,
        };
      }
    }
  } catch (err) {
    console.warn('BigDataCloud reverse geocode attempt failed:', err);
  }

  // 3. Coordinate fallback if both services fail
  const fallbackStr = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  return {
    address: fallbackStr,
    village: fallbackStr,
  };
}
