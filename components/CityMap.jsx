"use client";

import React, { useState } from 'react';
import Map, { NavigationControl } from 'react-map-gl/maplibre';
import DeckGL from '@deck.gl/react';
import { ScatterplotLayer } from '@deck.gl/layers';
import 'maplibre-gl/dist/maplibre-gl.css';

// Initial View State (Delhi)
const INITIAL_VIEW_STATE = {
    latitude: 28.6139,
    longitude: 77.2090,
    zoom: 11,
    pitch: 45,
    bearing: 0
};

// Dark Matter Style
const MAP_STYLE = "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json";

export default function CityMap() {
    const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);

    const layers = [
        new ScatterplotLayer({
            id: 'scatterplot-layer',
            data: [
                { position: [77.2090, 28.6139], size: 100, color: [239, 68, 68] }
            ],
            getPosition: d => d.position,
            getFillColor: d => d.color,
            getRadius: d => d.size,
            radiusMinPixels: 5,
            radiusMaxPixels: 20
        })
    ];

    return (
        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl glass">
            <DeckGL
                initialViewState={INITIAL_VIEW_STATE}
                controller={true}
                layers={layers}
                style={{ width: '100%', height: '100%' }}
            >
                <Map
                    mapStyle={MAP_STYLE}
                    mapLib={import('maplibre-gl')}
                    attributionControl={false}
                >
                    <NavigationControl position="top-right" />
                </Map>
            </DeckGL>
        </div>
    );
}
