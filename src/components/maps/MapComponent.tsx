import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Map as MapIcon } from 'lucide-react';
import { mappls, mappls_plugin } from 'mappls-web-maps';
import { LocationData, MapComponentProps } from '../../types/advisory';
import { loadLeaflet } from './leafletFallback';

let mapplsSdkPromise: Promise<any> | null = null;

function loadMapplsSdk(token: string): Promise<any> {
  if (!mapplsSdkPromise) {
    mapplsSdkPromise = new Promise((resolve, reject) => {
      try {
        const mapplsObj = new (mappls as any)();
        mapplsObj.initialize(
          token,
          {
            map: true,
            plugins: ['placePicker', 'search'],
          },
          () => resolve(mapplsObj)
        );
      } catch (err) {
        reject(err);
      }
    });
  }
  return mapplsSdkPromise;
}

// Defensive coordinate validator to prevent North Pole (0,0) or NaN teleport bugs
function isValidCoordinate(lat: any, lng: any): { lat: number; lng: number } | null {
  if (lat === null || lat === undefined || lng === null || lng === undefined) return null;
  const numLat = Number(lat);
  const numLng = Number(lng);

  if (isNaN(numLat) || isNaN(numLng)) return null;
  if (numLat === 0 && numLng === 0) return null;
  if (numLat < -90 || numLat > 90) return null;
  if (numLng < -180 || numLng > 180) return null;

  // Handle accidental coordinate swapping (e.g., Lng given as Lat in India region)
  if (numLat > 50 && numLng < 40 && numLng > 5) {
    return { lat: numLng, lng: numLat };
  }

  return { lat: numLat, lng: numLng };
}

function getValidMapCenter(mapInstance: any): { lat: number; lng: number } | null {
  if (!mapInstance) return null;
  try {
    const center = mapInstance.getCenter();
    if (!center) return null;
    let rawLat: any = null;
    let rawLng: any = null;

    if (Array.isArray(center)) {
      rawLat = center[0];
      rawLng = center[1];
    } else if (typeof center === 'object') {
      rawLat = center.lat ?? center.latitude ?? (center[0] || null);
      rawLng = center.lng ?? center.longitude ?? (center[1] || null);
    }

    return isValidCoordinate(rawLat, rawLng);
  } catch (_) {
    return null;
  }
}

export const MapComponent: React.FC<MapComponentProps> = ({
  location,
  radiusKm = 10,
  markers = [],
  enablePlacePicker = false,
  onLocationSelect,
  height = '320px',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const pickerRef = useRef<any>(null);
  const markerObjectsRef = useRef<any[]>([]);
  const circleObjectRef = useRef<any>(null);

  const [sdkStatus, setSdkStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [useLeaflet, setUseLeaflet] = useState<boolean>(!(import.meta.env.VITE_MAPPLS_TOKEN as string));
  const token = useLeaflet ? '' : ((import.meta.env.VITE_MAPPLS_TOKEN as string) || '');
  const leafletLayerRef = useRef<any>(null);
  const mapplsObjRef = useRef<any>(null);

  const containerId = useRef(`mappls-map-${Math.random().toString(36).substring(2, 9)}`).current;

  // Initialize Mappls SDK & Map (or Leaflet/OSM fallback when no token or Mappls fails/times out)
  useEffect(() => {
    let isMounted = true;
    setSdkStatus('loading');

    if (!token) {
      loadLeaflet()
        .then((L) => {
          if (!isMounted || !containerRef.current) return;
          const valid = isValidCoordinate(location?.lat, location?.lng);
          const center: [number, number] = valid ? [valid.lat, valid.lng] : [22.9734, 78.6569];
          const mapInstance = L.map(containerId).setView(center, valid ? 10 : 5);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          }).addTo(mapInstance);
          leafletLayerRef.current = L.layerGroup().addTo(mapInstance);
          mapRef.current = mapInstance;
          setSdkStatus('ready');
        })
        .catch((err) => {
          console.error('Leaflet fallback error:', err);
          if (isMounted) setSdkStatus('error');
        });

      return () => {
        isMounted = false;
        leafletLayerRef.current = null;
        if (mapRef.current) {
          try {
            mapRef.current.remove();
          } catch (_) {}
          mapRef.current = null;
        }
      };
    }

    const fallbackTimer = setTimeout(() => {
      if (isMounted && !mapRef.current) {
        console.warn('Mappls SDK timed out, falling back to OpenStreetMap Leaflet.');
        setUseLeaflet(true);
      }
    }, 4500);

    loadMapplsSdk(token)
      .then((mapplsObj) => {
        clearTimeout(fallbackTimer);
        if (!isMounted || !containerRef.current) return;
        mapplsObjRef.current = mapplsObj;

        const valid = isValidCoordinate(location?.lat, location?.lng);
        const initialZoom = valid ? 11 : 5;
        const centerPos: [number, number] = valid ? [valid.lat, valid.lng] : [22.9734, 78.6569];

        try {
          const mapInstance = mapplsObj.Map({
            id: containerId,
            properties: {
              center: centerPos,
              zoom: initialZoom,
              geolocation: false,
            },
          });


          mapRef.current = mapInstance;

          mapInstance.on('load', () => {
            if (isMounted) {
              setSdkStatus('ready');
              setTimeout(() => {
                if (mapRef.current) {
                  mapRef.current.resize();
                }
              }, 150);
            }
          });
        } catch (err) {
          console.error('Error instantiating Mappls Map, falling back to Leaflet:', err);
          if (isMounted) setUseLeaflet(true);
        }
      })
      .catch((err) => {
        clearTimeout(fallbackTimer);
        console.error('Error initializing Mappls SDK, falling back to Leaflet:', err);
        if (isMounted) setUseLeaflet(true);
      });

    return () => {
      clearTimeout(fallbackTimer);
      isMounted = false;
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (_) {}
        mapRef.current = null;
      }
    };
  }, [token, containerId]);

  // Handle PlacePicker setup (Mappls only)
  useEffect(() => {
    if (!token || sdkStatus !== 'ready' || !mapRef.current || !enablePlacePicker) return;

    try {
      const pluginObj = new (mappls_plugin as any)();
      pickerRef.current = pluginObj.placePicker(
        {
          map: mapRef.current,
          search: true,
        },
        (event: any) => {
          if (!event?.data) return;

          let validPos = isValidCoordinate(event.data.lat, event.data.lng);

          if (!validPos) {
            validPos = getValidMapCenter(mapRef.current);
          }

          if (!validPos) return;

          const selected: LocationData = {
            address: event.data.formatted_address || event.data.placeName || event.data.locality || '',
            village: event.data.locality || event.data.subSubLocality || event.data.district || '',
            district: event.data.district || '',
            state: event.data.state || '',
            lat: validPos.lat,
            lng: validPos.lng,
            eLoc: event.data.eLoc || '',
          };

          if (onLocationSelect) {
            onLocationSelect(selected);
          }
        }
      );
    } catch (err) {
      console.warn('PlacePicker plugin warning:', err);
    }

    return () => {
      pickerRef.current = null;
    };
  }, [sdkStatus, enablePlacePicker, onLocationSelect]);

  // Synchronize map center, radius & markers when location prop changes
  useEffect(() => {
    if (sdkStatus !== 'ready' || !mapRef.current) return;

    const mapInstance = mapRef.current;

    // Leaflet fallback rendering when VITE_MAPPLS_TOKEN is absent
    if (!token && leafletLayerRef.current && (window as any).L) {
      const L = (window as any).L;
      const layer = leafletLayerRef.current;
      layer.clearLayers();

      const validPos = isValidCoordinate(location?.lat, location?.lng);
      if (validPos) {
        mapInstance.setView([validPos.lat, validPos.lng], markers && markers.length > 1 ? 8 : 11);
        L.circleMarker([validPos.lat, validPos.lng], {
          radius: 8,
          color: '#183c2b',
          fillColor: '#2d6a4f',
          fillOpacity: 0.9,
          weight: 2,
        })
          .bindPopup(`<strong>${location?.village || location?.address || 'Selected Location'}</strong>`)
          .addTo(layer);

        if (radiusKm > 0) {
          L.circle([validPos.lat, validPos.lng], {
            radius: radiusKm * 1000,
            color: '#2d6a4f',
            fillColor: '#76a866',
            fillOpacity: 0.12,
            weight: 2,
          }).addTo(layer);
        }
      }

      if (markers && markers.length > 0) {
        markers.forEach((item) => {
          const itemPos = isValidCoordinate(item.lat, item.lng);
          if (!itemPos) return;
          const isUdyam = item.type === 'business';
          L.circleMarker([itemPos.lat, itemPos.lng], {
            radius: isUdyam ? 9 : 6,
            color: isUdyam ? '#14532d' : '#991b1b',
            fillColor: isUdyam ? '#16a34a' : '#ef4444',
            fillOpacity: 0.85,
            weight: 2,
          })
            .bindPopup(
              `<div style="font-size:12px;"><strong>${item.title}</strong>${
                item.description ? `<br/><span>${item.description}</span>` : ''
              }</div>`
            )
            .addTo(layer);
        });
      }
      return;
    }

    const mapplsObj = mapplsObjRef.current || new (mappls as any)();

    // Clear previous markers
    markerObjectsRef.current.forEach((m) => {
      try {
        m.remove();
      } catch (_) {}
    });
    markerObjectsRef.current = [];

    // Clear previous radius circle
    if (circleObjectRef.current) {
      try {
        circleObjectRef.current.remove();
      } catch (_) {}
      circleObjectRef.current = null;
    }

    const validPos = isValidCoordinate(location?.lat, location?.lng);

    if (validPos) {
      try {
        mapInstance.setCenter([validPos.lat, validPos.lng]);
        
        mapInstance.setZoom(11);

        // Center Location Marker
        const mainMarker = mapplsObj.Marker({
          map: mapInstance,
          position: { lat: validPos.lat, lng: validPos.lng },
          icon: 'https://apis.mappls.com/map_v3/2.png',
          width: 32,
          height: 40,
          popupHtml: `<div style="padding:4px 8px;font-size:12px;font-weight:600;color:#183c2b;">${location?.village || location?.address || 'Selected Location'}</div>`,
        });

        markerObjectsRef.current.push(mainMarker);

        // Catchment Radius Circle
        if (radiusKm > 0) {
          circleObjectRef.current = mapplsObj.Circle({
            map: mapInstance,
            center: { lat: validPos.lat, lng: validPos.lng },
            radius: radiusKm * 1000,
            strokeColor: '#2d6a4f',
            strokeOpacity: 0.85,
            strokeWeight: 2,
            fillColor: '#76a866',
            fillOpacity: 0.12,
          });
        }
      } catch (err) {
        console.warn('Error setting map center/circle:', err);
      }
    }

    // Render POI markers if any
    if (markers && markers.length > 0) {
      markers.forEach((item) => {
        const itemPos = isValidCoordinate(item.lat, item.lng);
        if (!itemPos) return;
        try {
          const markerInst = mapplsObj.Marker({
            map: mapInstance,
            position: { lat: itemPos.lat, lng: itemPos.lng },
            icon: 'https://apis.mappls.com/map_v3/2.png',
            width: 26,
            height: 34,
            popupHtml: `
              <div style="padding:6px;font-family:sans-serif;font-size:12px;">
                <strong style="color:#183c2b;display:block;">${item.title}</strong>
                ${item.description ? `<span style="color:#4b5563;font-size:11px;">${item.description}</span>` : ''}
              </div>
            `,
          });
          markerObjectsRef.current.push(markerInst);
        } catch (err) {
          console.warn('Error placing marker:', err);
        }
      });
    }
  }, [sdkStatus, location?.lat, location?.lng, radiusKm, markers]);

  const validLoc = isValidCoordinate(location?.lat, location?.lng);
  const isNoData = !validLoc && (!markers || markers.length === 0);

  return (
    <div
      className={`map-component-wrapper ${className}`}
      style={{ height, position: 'relative', width: '100%', borderRadius: '10px', overflow: 'hidden' }}
    >
      <div
        id={containerId}
        ref={containerRef}
        style={{ width: '100%', height: '100%', minHeight: '260px', background: '#f4f7f2' }}
        aria-label="Interactive Mappls map canvas"
      />

      {sdkStatus === 'loading' && (
        <div className="map-overlay-status">
          <div className="spinner-sm" />
          <span>Loading Mappls GIS map...</span>
        </div>
      )}

      {(sdkStatus === 'error' || isNoData) && sdkStatus !== 'loading' && !enablePlacePicker && (
        <div className="map-empty-canvas">
          <div className="map-empty-content">
            <MapIcon size={24} className="map-empty-icon" />
            <strong className="map-empty-title">
              {location?.village || location?.address ? 'Catchment Map Canvas' : 'Select a location to render geographic analysis'}
            </strong>
            <p className="map-empty-sub">
              5–10 km catchment radius will be mapped here.
            </p>
          </div>
        </div>
      )}

      {validLoc && (
        <div className="map-badge-overlay">
          <MapPin size={13} />
          <span>{location?.village || location?.address || 'Selected Location'} ({radiusKm} km radius)</span>
        </div>
      )}
    </div>
  );
};

export default MapComponent;
