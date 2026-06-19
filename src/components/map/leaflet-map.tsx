"use client";

import { useEffect, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";

export interface TanahPolygon {
  id: string;
  name: string;
  latlngs: [number, number][];
  color?: string;
}

interface LeafletMapProps {
  onPolygonCreated?: (polygon: TanahPolygon) => void;
  onPolygonEdited?: (polygon: TanahPolygon) => void;
  onPolygonDeleted?: (id: string) => void;
  polygons?: TanahPolygon[];
  selectedPolygonId?: string | null;
}

export function LeafletMap({
  onPolygonCreated,
  onPolygonEdited,
  onPolygonDeleted,
  polygons = [],
  selectedPolygonId,
}: LeafletMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const drawnItemsRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mapInstanceRef.current) return;

    const L = require("leaflet");
    require("leaflet-draw");

    // Fix default marker icon
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });

    // Init map centered on Indonesia
    const map = L.map(mapRef.current!, {
      center: [-2.5, 117.5],
      zoom: 5,
      zoomControl: false,
    });

    // Add zoom control
    L.control.zoom({ position: "bottomright" }).addTo(map);

    // OpenStreetMap tile layer (free & open source)
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Feature group for drawn items
    const drawnItems = new L.FeatureGroup();
    map.addLayer(drawnItems);
    drawnItemsRef.current = drawnItems;

    // Draw control
    const drawControl = new L.Control.Draw({
      position: "topright",
      draw: {
        polygon: {
          allowIntersection: false,
          showArea: true,
          shapeOptions: {
            color: "#16a34a",
            fillColor: "#16a34a",
            fillOpacity: 0.2,
            weight: 2,
          },
        },
        polyline: false,
        rectangle: false,
        circle: false,
        circlemarker: false,
        marker: true,
      },
      edit: {
        featureGroup: drawnItems,
        edit: {
          selectedPathOptions: {
            color: "#16a34a",
            fillColor: "#16a34a",
            fillOpacity: 0.3,
          },
        },
      },
    });
    map.addControl(drawControl);

    // Load existing polygons
    polygons.forEach((poly) => {
      if (poly.latlngs.length < 3) return;
      const latlngs = poly.latlngs.map((ll) => [ll[0], ll[1]] as [number, number]);
      const polygon = L.polygon(latlngs, {
        color: poly.color || "#16a34a",
        fillColor: poly.color || "#16a34a",
        fillOpacity: 0.2,
        weight: 2,
      });
      polygon.bindPopup(`
        <div class="font-medium text-sm">
          <strong>${poly.name}</strong>
        </div>
      `);
      drawnItems.addLayer(polygon);

      // Fit bounds to show all polygons
      map.fitBounds(drawnItems.getBounds().pad(0.1));
    });

    // Handle polygon created
    map.on(L.Draw.Event.CREATED, (e: any) => {
      const layer = e.layer;
      drawnItems.addLayer(layer);

      const latlngs: [number, number][] = layer.getLatLngs()[0].map(
        (ll: any) => [ll.lat, ll.lng] as [number, number]
      );

      const id = `tanah_${Date.now()}`;
      const name = `Tanah ${polygons.length + 1}`;

      layer.options.color = "#16a34a";
      layer.options.fillColor = "#16a34a";
      layer.options.fillOpacity = 0.2;

      // Add area to popup
      const area = L.GeometryUtil.geodesicArea(layer.getLatLngs()[0]);
      const areaM2 = area.toFixed(2);
      const areaHa = (area / 10000).toFixed(2);

      layer.bindPopup(`
        <div class="font-medium text-sm">
          <strong>${name}</strong><br/>
          <span class="text-xs text-muted-foreground">Luas: ${areaM2} m² (${areaHa} Ha)</span>
        </div>
      `);

      onPolygonCreated?.({ id, name, latlngs });
    });

    // Handle polygon edited
    map.on(L.Draw.Event.EDITED, (e: any) => {
      e.layers.eachLayer((layer: any) => {
        const latlngs: [number, number][] = layer.getLatLngs()[0].map(
          (ll: any) => [ll.lat, ll.lng] as [number, number]
        );

        const area = L.GeometryUtil.geodesicArea(layer.getLatLngs()[0]);
        const areaM2 = area.toFixed(2);
        const areaHa = (area / 10000).toFixed(2);

        layer.bindPopup(`
          <div class="font-medium text-sm">
            <strong>Tanah</strong><br/>
            <span class="text-xs text-muted-foreground">Luas: ${areaM2} m² (${areaHa} Ha)</span>
          </div>
        `);

        // Find matching polygon
        const idx = polygons.findIndex((p) => {
          if (p.latlngs.length !== latlngs.length) return false;
          return p.latlngs.every((pl, i) => {
            const l = latlngs[i];
            return l && Math.abs(pl[0] - l[0]) < 0.0001 && Math.abs(pl[1] - l[1]) < 0.0001;
          });
        });

        if (idx >= 0) {
          onPolygonEdited?.({ ...polygons[idx], latlngs });
        }
      });
    });

    // Handle polygon deleted
    map.on(L.Draw.Event.DELETED, (e: any) => {
      e.layers.eachLayer((layer: any) => {
        // We just notify - the parent handles state
        onPolygonDeleted?.("deleted");
      });
    });

    mapInstanceRef.current = map;
    setMapReady(true);

    // Force map to redraw
    setTimeout(() => map.invalidateSize(), 300);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={mapRef}
      className="w-full h-full rounded-xl overflow-hidden border border-border"
      style={{ minHeight: "500px" }}
    />
  );
}