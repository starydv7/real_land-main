"use client";

/*
  This file is loaded via next/dynamic with ssr:false,
  so all top-level browser imports are safe.
*/
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";

/* ─── Types ────────────────────────────────────────────────────── */
export interface MapCity {
  id: string;
  name: string;
  lat: number;
  lng: number;
  hue: string;
}

export interface MapCityProject {
  id: string;
  name: string;
  url?: string;
}

interface Props {
  entered: boolean;
  cities: MapCity[];
  cityProjects: Record<string, MapCityProject[]>;
  selectedId: string | null;
  onCityClick: (city: MapCity, action: "single" | "double") => void;
  onInteract: () => void;
  viewState: "overview" | "zoomed" | "details";
}

/* ─── Constants ────────────────────────────────────────────────── */
const CENTER: [number, number] = [80.0, 27.6];
const ZOOM_OVERVIEW = 6.5;
const PITCH_OVERVIEW = 0; // 2D view by default
const BEARING_OVERVIEW = 0;

const TRAIL: [number, number][] = [
  [77.4538, 28.6692], // Ghaziabad
  [79.4304, 28.367],  // Bareilly
  [80.9462, 26.8467], // Lucknow
  [82.1998, 26.7922], // Ayodhya
];

/* ─── Style ────────────────────────────────────────────────────── */
const MAP_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    satellite: {
      type: "raster",
      tiles: [
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      ],
      tileSize: 256,
      maxzoom: 18,
    },
    terrain_dem: {
      type: "raster-dem",
      tiles: [
        "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      maxzoom: 14,
      encoding: "terrarium",
    },
    labels: {
      type: "raster",
      tiles: [
        "https://a.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 512,
      maxzoom: 16,
    },
  },
  layers: [
    {
      id: "sat",
      type: "raster",
      source: "satellite",
      paint: {
        "raster-saturation": 0.5,
        "raster-contrast": 0.12,
        "raster-brightness-max": 0.68,
        "raster-hue-rotate": 12,
      },
    },
    {
      id: "lbl",
      type: "raster",
      source: "labels",
      paint: { "raster-opacity": 0.32 },
    },
  ],
  terrain: {
    source: "terrain_dem",
    exaggeration: 4.5, // Increased 3D depth
  },
} as maplibregl.StyleSpecification;

/* ─── Component ────────────────────────────────────────────────── */
export default function DestinationMap({
  entered,
  cities,
  cityProjects,
  selectedId,
  onCityClick,
  onInteract,
  viewState,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  /* ── Create map once ───────────────────────────────────────── */
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE,
      center: CENTER,
      zoom: ZOOM_OVERVIEW,
      pitch: PITCH_OVERVIEW,
      bearing: BEARING_OVERVIEW,
      minZoom: 5.5,
      maxZoom: 18,
      maxPitch: 85,
      attributionControl: false,
      canvasContextAttributes: {
        antialias: true,
      },
      dragRotate: true,
      pitchWithRotate: true,
    });

    map.addControl(new maplibregl.NavigationControl({
      visualizePitch: true,
      showZoom: true,
      showCompass: true,
    }), 'bottom-left');

    mapRef.current = map;

    map.on("dragstart", onInteract);
    map.on("zoomstart", onInteract);

    map.on("load", () => {
      // 2.5D Gesture - two-finger scroll
      if (containerRef.current) {
        containerRef.current.addEventListener("wheel", (e) => {
          // deltaY < 0 is scroll up, deltaY > 0 is scroll down
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            // Only trigger if it's primarily vertical scrolling
            const currentPitch = map.getPitch();
            if (e.deltaY < -10 && currentPitch < 45) {
              map.flyTo({ pitch: 75, duration: 1000, bearing: 15 });
            } else if (e.deltaY > 10 && currentPitch > 15) {
              map.flyTo({ pitch: PITCH_OVERVIEW, duration: 1000, bearing: BEARING_OVERVIEW });
            }
          }
        }, { passive: true });
      }

      /* Fog */
      try {
        (map as any).setFog({
          color: "rgba(18,28,14,0.7)",
          "high-color": "rgba(36,58,26,0.45)",
          "horizon-blend": 0.06,
          "space-color": "rgba(8,14,8,1)",
          "star-intensity": 0,
        });
      } catch { /* not supported — fine */ }

      /* Trail source */
      map.addSource("trail", {
        type: "geojson",
        data: {
          type: "Feature",
          geometry: { type: "LineString", coordinates: TRAIL },
          properties: {},
        },
      });

      /* Trail glow */
      map.addLayer({
        id: "trail-glow",
        type: "line",
        source: "trail",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#f4ead2",
          "line-width": 5,
          "line-opacity": 0.15,
          "line-blur": 4,
        },
      });

      /* Trail dash */
      map.addLayer({
        id: "trail-dash",
        type: "line",
        source: "trail",
        layout: { "line-cap": "butt", "line-join": "round" },
        paint: {
          "line-color": "#f4ead2",
          "line-width": 1.6,
          "line-opacity": 0.65,
          "line-dasharray": [0, 2, 4, 2],
        },
      });

      /* Animate dashes */
      const seqs = [
        [0,2,4,2],[0.5,1.5,4,2],[1,1,4,2],[1.5,0.5,4,2],
        [2,0,4,2],[2.5,0,3.5,2],[3,0,3,2],[3.5,0,2.5,2],
        [4,0,2,2],[0,0.5,1.5,2.5],[0,1,1,3],[0,1.5,0.5,3.5],
      ];
      let step = 0;
      let lastTime = 0;
      const tick = (time: number) => {
        if (!mapRef.current) return;
        if (time - lastTime > 80) { // Limit style updates to ~12 FPS
          step = (step + 1) % seqs.length;
          try { map.setPaintProperty("trail-dash", "line-dasharray", seqs[step]); } catch {}
          lastTime = time;
        }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Sync markers ──────────────────────────────────────────── */
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const rebuild = () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      cities.forEach((city) => {
        const active = city.id === selectedId;
        const projects = (cityProjects[city.id] ?? []).filter((p) => p.url);
        const hasLinkedProjects = projects.length > 0;

        const el = document.createElement("div");
        el.className = `ml-pin-wrap${hasLinkedProjects ? " ml-pin-wrap--has-projects" : ""}`;

        const menuHtml = hasLinkedProjects
          ? `<div class="ml-pin-menu" role="menu">
              ${projects
                .map(
                  (project) =>
                    `<a class="ml-pin-menu__item" href="${project.url}" role="menuitem" data-project-id="${project.id}">${project.name}</a>`
                )
                .join("")}
            </div>`
          : "";

        el.innerHTML = `
          <div class="ml-pin ${active ? "ml-pin--active" : ""}" style="--pin-hue:${city.hue}">
            <div class="ml-pin__pulse"></div>
            <div class="ml-pin__dot"></div>
            <div class="ml-pin__label">${city.name}</div>
          </div>
          ${menuHtml}`;

        if (hasLinkedProjects) {
          el.querySelectorAll<HTMLAnchorElement>(".ml-pin-menu__item").forEach((link) => {
            link.addEventListener("click", (e) => {
              e.stopPropagation();
              e.preventDefault();
              const projectId = link.dataset.projectId!;
              const project = projects.find((p) => p.id === projectId);
              if (project?.url) {
                window.location.href = project.url;
              }
            });
          });
        }

        let clickTimeout: NodeJS.Timeout | null = null;

        el.addEventListener("click", (e) => {
          if ((e.target as HTMLElement).closest(".ml-pin-menu__item")) return;

          e.stopPropagation();

          if (clickTimeout !== null) {
            clearTimeout(clickTimeout);
            clickTimeout = null;
            onCityClick(city, "double");
          } else {
            clickTimeout = setTimeout(() => {
              clickTimeout = null;
              onCityClick(city, "single");
            }, 250);
          }
        });

        const marker = new maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat([city.lng, city.lat])
          .addTo(map);
        markersRef.current.push(marker);
      });
    };

    if (map.isStyleLoaded()) rebuild();
    else map.once("load", rebuild);
  }, [cities, cityProjects, selectedId]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Fly to selected or overview ───────────────────────────── */
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const fly = () => {
      if (!entered || viewState === "overview") {
        map.flyTo({
          center: CENTER,
          zoom: ZOOM_OVERVIEW,
          pitch: PITCH_OVERVIEW,
          bearing: BEARING_OVERVIEW,
          duration: 1800,
        });
        return;
      }

      if (selectedId && (viewState === "zoomed" || viewState === "details")) {
        const city = cities.find((c) => c.id === selectedId);
        if (!city) return;
        
        // When panel is open, shift center slightly to the left so city isn't hidden
        const lngOffset = viewState === "details" ? -0.1 : 0;
        const targetZoom = viewState === "zoomed" ? 17.5 : 14.5;
        
        map.flyTo({
          center: [city.lng + lngOffset, city.lat],
          zoom: targetZoom,
          pitch: 75, // Maximize 3D depth when zoomed
          bearing: 25,
          duration: 2000,
        });
      }
    };

    if (map.isStyleLoaded()) fly();
    else map.once("load", fly);
  }, [selectedId, entered, viewState]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ── Trail brightness ──────────────────────────────────────── */
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const update = () => {
      try {
        if (map.getLayer("trail-dash")) {
          map.setPaintProperty("trail-dash", "line-opacity", entered ? 0.75 : 0.2);
          map.setPaintProperty("trail-glow", "line-opacity", entered ? 0.18 : 0.05);
        }
      } catch {}
    };
    if (map.isStyleLoaded()) update();
    else map.once("load", update);
  }, [entered]);

  return (
    <div
      ref={containerRef}
      className="estate-map"
      style={{ position: "absolute", inset: 0, zIndex: 0 }}
    />
  );
}
