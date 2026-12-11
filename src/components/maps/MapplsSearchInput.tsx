/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef } from 'react';
import { mappls_plugin } from 'mappls-web-maps';
import { loadMapplsSdk } from './LocationPickerMap';
import { LocationData } from '../../types/advisory';
import { forwardGeocode } from '../../services/geocoding';

interface MapplsSearchInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onLocationSelected: (loc: LocationData) => void;
  placeholder?: string;
}

export const MapplsSearchInput: React.FC<MapplsSearchInputProps> = ({
  value,
  onChange,
  onLocationSelected,
  placeholder,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const searchPluginRef = useRef<any>(null);
  const containerId = useRef(`search-input-${Math.random().toString(36).substring(2, 9)}`).current;
  const onLocSelectedRef = useRef(onLocationSelected);

  useEffect(() => {
    onLocSelectedRef.current = onLocationSelected;
  }, [onLocationSelected]);

  // Sync external value changes to the uncontrolled input
  useEffect(() => {
    if (inputRef.current && value !== undefined && inputRef.current.value !== value) {
      // Only sync if the user isn't actively typing to prevent cursor jumps
      if (document.activeElement !== inputRef.current) {
        inputRef.current.value = value;
      }
    }
  }, [value]);

  useEffect(() => {
    const token = (import.meta.env.VITE_MAPPLS_TOKEN as string) || '';
    if (!token) {
      const q = (value || '').trim();
      if (q.length < 3) return;
      const timer = setTimeout(() => {
        forwardGeocode(`${q}, India`).then((geo) => {
          if (geo) {
            onLocSelectedRef.current({
              address: q,
              village: q,
              lat: geo.lat,
              lng: geo.lng,
            });
          }
        });
      }, 650);
      return () => clearTimeout(timer);
    }
    if (!inputRef.current) return;

    let isMounted = true;

    loadMapplsSdk(token).then(() => {
      if (!isMounted || !inputRef.current) return;

      try {
        const mapplsPluginObject = new (mappls_plugin as any)();
        
        searchPluginRef.current = mapplsPluginObject.search(
          document.getElementById(containerId),
          {
            region: "IND",
          },
          (data: any) => {
            if (!data || (Array.isArray(data) && data.length === 0)) return;
            const eventData = Array.isArray(data) ? data[0] : data;
            
            const eLoc = eventData.eLoc || '';
            const placeName = eventData.placeName || eventData.formatted_address || eventData.placeAddress || eventData.locality || '';
            
            const handleFinalSelection = (finalLat?: number, finalLng?: number) => {
              const selected: LocationData = {
                address: placeName,
                village: eventData.locality || eventData.subSubLocality || eventData.district || '',
                district: eventData.district || '',
                state: eventData.state || '',
                lat: finalLat,
                lng: finalLng,
                eLoc: eLoc,
              };
              onLocSelectedRef.current(selected);
            };

            const findCoords = (obj: any, maxDepth = 4): {lat: number, lng: number} | null => {
              if (maxDepth < 0 || !obj || typeof obj !== 'object') return null;
              
              const lat = obj.latitude ?? obj.lat;
              const lng = obj.longitude ?? obj.lng ?? obj.lon;
              
              if (lat !== undefined && lng !== undefined && !isNaN(Number(lat)) && !isNaN(Number(lng)) && Number(lat) !== 0) {
                return { lat: Number(lat), lng: Number(lng) };
              }
              
              for (const key of Object.keys(obj)) {
                if (typeof obj[key] === 'object') {
                  const res = findCoords(obj[key], maxDepth - 1);
                  if (res) return res;
                }
              }
              return null;
            };

            const coords = findCoords(eventData);

            if (!coords && eLoc) {
              // Attempt to fallback to OSM forward geocode using the place name
              const fallbackQuery = [
                placeName,
                eventData.district || '',
                eventData.state || ''
              ].filter(Boolean).join(', ');
              
              forwardGeocode(fallbackQuery).then(geo => {
                if (geo) {
                  handleFinalSelection(geo.lat, geo.lng);
                } else {
                  handleFinalSelection(undefined, undefined);
                }
              }).catch(err => {
                console.warn('forwardGeocode failed', err);
                handleFinalSelection(undefined, undefined);
              });
            } else {
              handleFinalSelection(coords?.lat, coords?.lng);
            }
          }
        );
      } catch (err) {
        console.warn('Search plugin init warning:', err);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [containerId, value]);

  return (
    <div style={{ position: 'relative', width: '100%', zIndex: 99999 }}>
      <input
        ref={inputRef}
        id={containerId}
        defaultValue={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck="false"
        style={{ width: '100%', background: 'transparent', border: 'none', outline: 'none' }}
      />
    </div>
  );
};
