import { mappls } from 'mappls-web-maps';
import React, { useEffect, useRef } from 'react';
import { MapPin, Map as MapIcon } from 'lucide-react';
import { LocationData } from '../../types/advisory';
import { loadLeaflet } from './leafletFallback';

interface AnalysisMapProps {
  location?: LocationData | null;
  radiusKm?: number;
  height?: string | number;
  className?: string;
}

let mapplsSdkPromise: Promise<any> | null = null;

function loadMapplsSdk(token: string): Promise<any> {
  if (!mapplsSdkPromise) {
    mapplsSdkPromise = new Promise((resolve, reject) => {
      try {
        const mapplsClassObject = new (mappls as any)();
        mapplsClassObject.initialize(
          token,
          { map: true },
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

export const AnalysisMap: React.FC<AnalysisMapProps> = ({
  location,
  radiusKm = 10,
  height = '330px',
  className = '',
}) => {
  const mapRef = useRef<any>(null);
  const markerRef = useRef<any>(null);
  const circleRef = useRef<any>(null);
  const containerId = useRef(`analysis-map-${Math.random().toString(36).substring(2, 9)}`).current;

  const token = (import.meta.env.VITE_MAPPLS_TOKEN as string) || '';

  const numLat = location?.lat ? Number(location.lat) : null;
  const numLng = location?.lng ? Number(location.lng) : null;
  const hasValidCoords = numLat !== null && numLng !== null && !isNaN(numLat) && !isNaN(numLng) && (numLat !== 0 || numLng !== 0);

  useEffect(() => {
    if (!hasValidCoords) return;

    let isMounted = true;
    if (!token) {
      loadLeaflet().then((L) => {
        if (!isMounted || numLat === null || numLng === null) return;
        if (mapRef.current) {
          try { mapRef.current.remove(); } catch (_) {}
          mapRef.current = null;
        }
        const map = L.map(containerId).setView([numLat, numLng], 11);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19,
        }).addTo(map);
        L.circleMarker([numLat, numLng], {
          radius: 8,
          color: '#183c2b',
          fillColor: '#2d6a4f',
          fillOpacity: 0.9,
          weight: 2,
        })
          .bindPopup(`<strong>${location?.village || location?.address || 'Selected Location'}</strong>`)
          .addTo(map);
        if (radiusKm > 0) {
          L.circle([numLat, numLng], {
            radius: radiusKm * 1000,
            color: '#2d6a4f',
            fillColor: '#76a866',
            fillOpacity: 0.12,
            weight: 2.5,
          }).addTo(map);
        }
        mapRef.current = map;
      });
      return () => {
        isMounted = false;
        if (mapRef.current) {
          try { mapRef.current.remove(); } catch (_) {}
          mapRef.current = null;
        }
      };
    }

    loadMapplsSdk(token).then((mapplsClassObject) => {
      if (!isMounted) return;

      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (_) {}
        mapRef.current = null;
      }

      const isValid = numLat !== null && !isNaN(numLat) && numLat !== 0 && numLng !== null && !isNaN(numLng) && numLng !== 0;

      if (!isValid) {
        return; // Cannot render map without coordinates
      }

      try {
        const newMap = mapplsClassObject.Map({
          id: containerId,
          properties: {
            center: [numLat, numLng],
            zoom: 11,
            geolocation: false,
          },
        });

        mapRef.current = newMap;

        newMap.on('load', () => {
          if (!isMounted) return;

          // Timeout ensures the canvas WebGL context is fully flushed and sized
          // before adding geometry layers, fixing the "only appears after interaction" bug.
          setTimeout(() => {
            if (!isMounted) return;

            // Selected location marker
            markerRef.current = mapplsClassObject.Marker({
              map: newMap,
              position: { lat: numLat, lng: numLng },
              icon: 'https://apis.mappls.com/map_v3/2.png',
              width: 32,
              height: 42,
              offset: [0, 0],
              popupHtml: `
                <div style="padding:4px 8px;font-size:12px;font-weight:700;color:#183c2b;">
                  ${location?.village || location?.address || 'Selected Location'}
                </div>
              `,
            });

            // Catchment radius circle (e.g. 10 km = 10,000 meters)
            if (radiusKm > 0) {
              circleRef.current = mapplsClassObject.Circle({
                map: newMap,
                center: { lat: numLat, lng: numLng },
                radius: radiusKm * 1000,
                strokeColor: '#2d6a4f',
                strokeOpacity: 0.9,
                strokeWeight: 2.5,
                fillColor: '#76a866',
                fillOpacity: 0.12,
              });
            }

            
            // Force redraw 
            if (mapRef.current) {
              mapRef.current.resize();
            }
          }, 150);
        });
      } catch (err) {
        console.error('Error instantiating Analysis Map:', err);
      }
    });

    return () => {
      isMounted = false;
      markerRef.current = null;
      circleRef.current = null;
      if (mapRef.current) {
        try {
          mapRef.current.remove();
        } catch (_) {}
        mapRef.current = null;
      }
    };
  }, [token, numLat, numLng, radiusKm, containerId]);

  return (
    <div
      className={`analysis-map-component-wrap ${className}`}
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
        aria-label="Catchment analysis map"
      />

      {!hasValidCoords && (
        <div className="map-empty-canvas">
          <div className="map-empty-content">
            <MapIcon size={24} className="map-empty-icon" />
            <strong className="map-empty-title">Catchment Map Canvas</strong>
            <p className="map-empty-sub">5–10 km catchment radius will be mapped around your selected location.</p>
          </div>
        </div>
      )}

      {hasValidCoords && (
        <div className="map-badge-overlay">
          <MapPin size={13} />
          <span>{location?.village || location?.address || 'Selected Location'} ({radiusKm} km radius)</span>
        </div>
      )}
    </div>
  );
};

export default AnalysisMap;
