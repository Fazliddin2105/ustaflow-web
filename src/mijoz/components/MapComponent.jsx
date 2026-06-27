import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import L from 'leaflet'
import { useThemeStore } from '../store'

// Fix leaflet default icons
delete L.Icon.Default.prototype._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

// Custom icons
const customerIcon = L.divIcon({
  html: `<div style="background: linear-gradient(135deg, #3b82f6, #2563eb); color: white; padding: 8px; border-radius: 50%; font-size: 20px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.4);">📍</div>`,
  iconSize: [44, 44],
  className: 'custom-icon'
})

const workerIcon = L.divIcon({
  html: `<div style="background: linear-gradient(135deg, #10b981, #059669); color: white; padding: 8px; border-radius: 50%; font-size: 20px; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); animation: pulse 2s infinite;">👨‍🔧</div>`,
  iconSize: [44, 44],
  className: 'custom-icon'
})

const MapComponent = ({ customerLocation, workerLocation }) => {
  const { isDark } = useThemeStore()
  const tileLayerUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'

  return (
    <MapContainer
      center={[
        (customerLocation.lat + workerLocation.lat) / 2,
        (customerLocation.lng + workerLocation.lng) / 2,
      ]}
      zoom={15}
      style={{ width: '100%', height: '100%' }}
    >
      <style>{`
        @keyframes pulse {
          0%, 100% { box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4); }
          50% { box-shadow: 0 4px 25px rgba(16, 185, 129, 0.8); }
        }
        .leaflet-container {
          background: ${isDark ? '#1f2937' : '#f3f4f6'};
        }
      `}</style>
      
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url={tileLayerUrl}
      />

      {/* Customer Location */}
      <Marker position={[customerLocation.lat, customerLocation.lng]} icon={customerIcon}>
        <Popup>
          <div>
            <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Sizning joying</p>
            <p style={{ fontSize: '12px', margin: '0' }}>Lat: {customerLocation.lat.toFixed(4)}</p>
            <p style={{ fontSize: '12px', margin: '0' }}>Lng: {customerLocation.lng.toFixed(4)}</p>
          </div>
        </Popup>
      </Marker>

      {/* Worker Location */}
      <Marker position={[workerLocation.lat, workerLocation.lng]} icon={workerIcon}>
        <Popup>
          <div>
            <p style={{ fontWeight: 'bold', marginBottom: '4px' }}>Usta joving</p>
            <p style={{ fontSize: '12px', margin: '0' }}>Lat: {workerLocation.lat.toFixed(4)}</p>
            <p style={{ fontSize: '12px', margin: '0' }}>Lng: {workerLocation.lng.toFixed(4)}</p>
          </div>
        </Popup>
      </Marker>

      {/* Route Line */}
      <Polyline
        positions={[
          [customerLocation.lat, customerLocation.lng],
          [workerLocation.lat, workerLocation.lng],
        ]}
        color="#3b82f6"
        weight={3}
        opacity={0.8}
        dashArray="5, 5"
      />
    </MapContainer>
  )
}

export default MapComponent
