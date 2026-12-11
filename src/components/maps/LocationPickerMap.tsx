import { mappls, mappls_plugin } from 'mappls-web-maps';
import React, { useEffect, useRef, useState } from 'react';
import { LocationData } from '../../types/advisory';
import { loadLeaflet } from './leafletFallback';
import { reverseGeocode } from '../../services/geocoding';

interface LocationPickerMapProps {
  initialLocation?: LocationData | null;
  onLocationSelected?: (location: LocationData) => void;
  height?: string | number;
}

let mapplsSdkPromise: Promise<any> | null = null;

export function loadMapplsSdk(token: string): Promise<any> {
  if (!mapplsSdkPromise) {
    mapplsSdkPromise = new Promise((resolve, reject) => {
      try {
        const mapplsClassObject = new (mappls as any)();
        mapplsClassObject.initialize(
          token,
          {
            map: true,
            plugins: ['placePicker', 'search'],
          },
          () => {
            resolve(mapplsClassObject);
          }
        );
      } catch (err) {
        reject(err);
      }
    });
  }
  return mapplsSdkPromise;
}

export const LocationPickerMap: React.FC<LocationPickerMapProps> = ({
  initialLocation,
  onLocationSelected,
  height = '340px',
}) => {
  const mapRef = useRef<any>(null);
  const pickerRef = useRef<any>(null);
  const leafletPinRef = useRef<any>(null);
  const mapplsMarkerRef = useRef<any>(null);
  const mapplsObjRef = useRef<any>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const containerId = useRef(`picker-map-${Math.random().toString(36).substring(2, 9)}`).current;

  const token = (import.meta.env.VITE_MAPPLS_TOKEN as string) || '';

  // Initialize base Mappls Map (or Leaflet/OSM click-to-pick fallback when no token)
  useEffect(() => {
    let isMounted = true;

    if (!token) {
      loadLeaflet().then((L) => {
        if (!isMounted || mapRef.current) return;
        const initLat = initialLocation?.lat ? Number(initialLocation.lat) : 22.9734;
        const initLng = initialLocation?.lng ? Number(initialLocation.lng) : 78.6569;
        const initZoom = initialLocation?.lat ? 11 : 5;
        const map = L.map(containerId).setView([initLat, initLng], initZoom);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19,
        }).addTo(map);
        if (initialLocation?.lat && initialLocation?.lng) {
          leafletPinRef.current = L.circleMarker([initLat, initLng], {
            radius: 8,
            color: '#183c2b',
            fillColor: '#2d6a4f',
            fillOpacity: 0.9,
          }).addTo(map);
        }
        map.on('click', async (e: any) => {
          const { lat, lng } = e.latlng;
          if (leafletPinRef.current) leafletPinRef.current.remove();
          leafletPinRef.current = L.circleMarker([lat, lng], {
            radius: 8,
            color: '#183c2b',
            fillColor: '#2d6a4f',
            fillOpacity: 0.9,
          }).addTo(map);
          const geo = await reverseGeocode(lat, lng);
          onLocationSelected?.({
            address: geo.address,
            village: geo.village,
            district: geo.district || '',
            state: geo.state || '',
            lat,
            lng,
          });
        });
        mapRef.current = map;
      });
      return () => {
        isMounted = false;
        leafletPinRef.current = null;
        if (mapRef.current) {
          try { mapRef.current.remove(); } catch (_) {}
          mapRef.current = null;
        }
      };
    }

    loadMapplsSdk(token).then((mapplsClassObject) => {
      if (!isMounted || mapRef.current) return;
      mapplsObjRef.current = mapplsClassObject;

      const initLat = initialLocation?.lat ? Number(initialLocation.lat) : 22.9734;
      const initLng = initialLocation?.lng ? Number(initialLocation.lng) : 78.6569;
      const initZoom = initialLocation?.lat ? 11 : 4;

      try {
        const newMap = mapplsClassObject.Map({
          id: containerId,
          properties: {
            center: [initLat, initLng],
            zoom: initZoom,
            geolocation: false,
          },
        });

        mapRef.current = newMap;

        newMap.on('load', () => {
          if (isMounted) {
            setMapLoaded(true);
          }
        });
      } catch (err) {
        console.error('Error creating Location Picker Map:', err);
      }
    });

    return () => {
      isMounted = false;
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (_) {}
        mapRef.current = null;
      }
    };
  }, [token, containerId]);

  // Sync map center & pin when initialLocation updates from search or "Use Current Location"
  useEffect(() => {
    if (!mapRef.current) return;
    const lat = Number(initialLocation?.lat);
    const lng = Number(initialLocation?.lng);
    if (!lat || !lng || isNaN(lat) || isNaN(lng)) return;

    if (!token && (window as any).L) {
      const L = (window as any).L;
      mapRef.current.setView([lat, lng], 12);
      if (leafletPinRef.current) leafletPinRef.current.remove();
      leafletPinRef.current = L.circleMarker([lat, lng], {
        radius: 8,
        color: '#183c2b',
        fillColor: '#2d6a4f',
        fillOpacity: 0.9,
      })
        .bindPopup(`<strong>${initialLocation?.village || initialLocation?.address || 'Selected Location'}</strong>`)
        .addTo(mapRef.current);
      return;
    }

    if (token && mapLoaded && mapplsObjRef.current) {
      try {
        mapRef.current.setCenter([lat, lng]);
        mapRef.current.setZoom(12);
        if (mapplsMarkerRef.current) {
          try { mapplsMarkerRef.current.remove(); } catch (_) {}
        }
        mapplsMarkerRef.current = mapplsObjRef.current.Marker({
          map: mapRef.current,
          position: { lat, lng },
          icon: 'https://apis.mappls.com/map_v3/2.png',
          width: 32,
          height: 40,
          popupHtml: `<div style="padding:4px 8px;font-size:12px;font-weight:600;color:#183c2b;">${initialLocation?.village || initialLocation?.address || 'Selected Location'}</div>`,
        });
      } catch (err) {
        console.warn('Mappls marker sync warning:', err);
      }
    }
  }, [token, mapLoaded, initialLocation?.lat, initialLocation?.lng, initialLocation?.village, initialLocation?.address]);

  // Attach PlacePicker Plugin (Mappls only)
  useEffect(() => {
    if (!token || !mapLoaded || !mapRef.current) return;

    try {
      const mapplsPluginObject = new (mappls_plugin as any)();

      const options = {
        map: mapRef.current,
        search: true,
      };

      pickerRef.current = mapplsPluginObject.placePicker(
        options,
        (event: any) => {
          if (!event?.data) return;

          let latitude = event.data.lat;
          let longitude = event.data.lng;

          // If search result doesn't have lat/lng directly, extract from map center
          if ((!latitude || !longitude) && mapRef.current) {
            const center = mapRef.current.getCenter();
            if (center) {
              latitude = center.lat ?? center[0];
              longitude = center.lng ?? center[1];
            }
          }

          const numLat = Number(latitude);
          const numLng = Number(longitude);

          if (isNaN(numLat) || isNaN(numLng)) return;

          const selected: LocationData = {
            address: event.data.formatted_address || event.data.placeName || event.data.locality || '',
            village: event.data.locality || event.data.subSubLocality || event.data.district || '',
            district: event.data.district || '',
            state: event.data.state || '',
            lat: numLat,
            lng: numLng,
            eLoc: event.data.eLoc || '',
          };

          if (onLocationSelected) {
            onLocationSelected(selected);
          }
        }
      );
    } catch (err) {
      console.warn('PlacePicker plugin init warning:', err);
    }

    return () => {
      pickerRef.current = null;
    };
  }, [mapLoaded, onLocationSelected]);

  return (
    <div
      style={{
        width: '100%',
        height,
        position: 'relative',
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid #dbe5d4',
        background: '#f4f7f2',
      }}
    >
      <div
        id={containerId}
        style={{ width: '100%', height: '100%' }}
        aria-label="Interactive Mappls location picker map"
      />
    </div>
  );
};

export default LocationPickerMap;
