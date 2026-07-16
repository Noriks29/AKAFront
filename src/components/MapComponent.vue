<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
// Импортируем Mapbox GL
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
// Инициализируем карту
function initMap() {
  const map = new maplibregl.Map({
    container: 'map',
    style: {
        version: 8,
        sources: {
        'local-tiles': {
            type: 'raster',
            tiles: ['https://a.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png'],
            tileSize: 256,
            minzoom: 1, 
            maxzoom: 12
        }
        },
        layers: [{
        id: 'tiles-layer',
        type: 'raster',
        source: 'local-tiles',
        }]
    },
    center: [0, 0], // starting position [lng, lat]
    zoom: 2, // starting zoom
    });

    map.on('style.load', () => {
      console.log(map)
        map.setProjection({
            type: 'globe', // Set projection to globe
        });
    });
    return map
}
const mapInstance = ref(null)
onMounted(() => {
  try {
    mapInstance.value = initMap()
    
    mapInstance.value.on('load', () => {
      console.log('Карта загружена!')
      
      // Здесь можно добавлять маркеры, слои и т.д.
      // mapInstance.value.addLayer(...)
    })
    
    mapInstance.value.on('error', (e) => {
      console.error('Ошибка Mapbox:', e.error)
    })
  } catch (error) {
    console.error('Ошибка инициализации карты:', error)
    const mapElement = document.getElementById('map')
    if (mapElement) {
      mapElement.innerHTML = `
        <div style="
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          color: #666;
          font-size: 18px;
          padding: 20px;
          text-align: center;
        ">
          ❌ Ошибка загрузки карты: ${error.message}
        </div>
      `
    }
  }
})
// Очистка при размонтировании компонента
onUnmounted(() => {
  if (mapInstance.value) {
    mapInstance.value.remove()
    mapInstance.value = null
  }
})
</script>

<template>
    <div id="map"></div>
</template>

<style>
#map {
  flex: 1;
  overflow: hidden;
  height: 100%;
}
</style>
