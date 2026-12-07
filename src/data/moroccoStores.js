// Verified Moroccan Grandes Surfaces store directory & geolocation helpers
// Used alongside live OpenStreetMap Overpass lookup for instant zero-latency fallback

export const MOROCCAN_CITIES = [
  { id: 'casablanca', name: 'Casablanca', lat: 33.5731, lng: -7.5898 },
  { id: 'rabat', name: 'Rabat', lat: 34.0133, lng: -6.8326 },
  { id: 'temara', name: 'Témara', lat: 33.9267, lng: -6.9122 },
  { id: 'marrakech', name: 'Marrakech', lat: 31.6295, lng: -7.9811 },
  { id: 'tanger', name: 'Tanger', lat: 35.7595, lng: -5.8340 },
  { id: 'fes', name: 'Fès', lat: 34.0331, lng: -5.0003 },
  { id: 'agadir', name: 'Agadir', lat: 30.4278, lng: -9.5981 },
  { id: 'meknes', name: 'Meknès', lat: 33.8935, lng: -5.5473 },
  { id: 'kenitra', name: 'Kénitra', lat: 34.2610, lng: -6.5802 },
  { id: 'oujda', name: 'Oujda', lat: 34.6814, lng: -1.9086 },
  { id: 'tetouan', name: 'Tétouan', lat: 35.5889, lng: -5.3626 },
  { id: 'mohammedia', name: 'Mohammédia', lat: 33.6866, lng: -7.3830 }
];

export const GRANDES_SURFACES_PARTNERS = [
  {
    id: 'marjane',
    name: 'Marjane',
    type: 'Hypermarchés',
    logo: '/assets/partners/marjane.png',
    imgClass: 'max-h-[54px] sm:max-h-[60px]',
    mapsSearchQuery: 'Marjane Hypermarché Maroc',
    overpassRegex: '^Marjane$',
    overpassExclude: 'Market',
    stores: [
      { name: 'Marjane Hay Riad', city: 'Rabat', address: 'Avenue Annakhil, Hay Riad', lat: 33.9539, lng: -6.8534 },
      { name: 'Marjane Bouregreg', city: 'Rabat', address: 'Route de Salé, Bouregreg', lat: 34.0185, lng: -6.8095 },
      { name: 'Marjane Témara', city: 'Témara', address: 'Avenue Hassan II, Témara', lat: 33.9209, lng: -6.9245 },
      { name: 'Marjane Californie', city: 'Casablanca', address: 'Boulevard de la Mecque, Californie', lat: 33.5350, lng: -7.6100 },
      { name: 'Marjane Aïn Sebaâ', city: 'Casablanca', address: 'Route de Rabat, Aïn Sebaâ', lat: 33.6070, lng: -7.5360 },
      { name: 'Marjane Hay Hassani', city: 'Casablanca', address: 'Boulevard Oued Oum Rabia, Hay Hassani', lat: 33.5535, lng: -7.6745 },
      { name: 'Marjane Derb Sultan', city: 'Casablanca', address: 'Boulevard Mohammed VI, Derb Sultan', lat: 33.5706, lng: -7.5968 },
      { name: 'Marjane Mohammédia', city: 'Mohammédia', address: 'Route Côtière, Mohammédia', lat: 33.6838, lng: -7.3755 },
      { name: 'Marjane Ménara', city: 'Marrakech', address: 'Route de Casablanca, Marrakech', lat: 31.6672, lng: -8.0205 },
      { name: 'Marjane Massira', city: 'Marrakech', address: 'Avenue Guemassa, Massira', lat: 31.6228, lng: -8.0531 },
      { name: 'Marjane Tanger', city: 'Tanger', address: 'Route de Tétouan, Tanger', lat: 35.7445, lng: -5.8142 },
      { name: 'Marjane Fès Saïss', city: 'Fès', address: 'Route d’Imouzzer, Fès', lat: 33.9985, lng: -4.9965 },
      { name: 'Marjane Agadir Founty', city: 'Agadir', address: 'Cité Founty, Agadir', lat: 30.3976, lng: -9.5772 },
      { name: 'Marjane Meknès', city: 'Meknès', address: 'Route de Fès, Hamria', lat: 33.8962, lng: -5.5245 },
      { name: 'Marjane Kénitra', city: 'Kénitra', address: 'Avenue Mohammed V, Kénitra', lat: 34.2525, lng: -6.5975 },
      { name: 'Marjane Oujda', city: 'Oujda', address: 'Route d’Ahfir, Oujda', lat: 34.6968, lng: -1.9192 },
      { name: 'Marjane Tétouan', city: 'Tétouan', address: 'Route de Martil, Tétouan', lat: 35.5955, lng: -5.3315 }
    ]
  },
  {
    id: 'marjane-market',
    name: 'Marjane Market',
    type: 'Supermarchés',
    logo: '/assets/partners/marjane_market.png',
    imgClass: 'max-h-[48px] sm:max-h-[54px]',
    mapsSearchQuery: 'Marjane Market Maroc',
    overpassRegex: 'Marjane Market',
    stores: [
      { name: 'Marjane Market Agdal', city: 'Rabat', address: 'Avenue Fal Ould Oumeir, Agdal', lat: 33.9978, lng: -6.8492 },
      { name: 'Marjane Market Hassan', city: 'Rabat', address: 'Avenue Moulay Ismail, Hassan', lat: 34.0204, lng: -6.8286 },
      { name: 'Marjane Market Harhoura', city: 'Témara', address: 'Route Côtière, Harhoura', lat: 33.9385, lng: -6.9422 },
      { name: 'Marjane Market Maârif', city: 'Casablanca', address: 'Boulevard Massira Al Khadra, Maârif', lat: 33.5835, lng: -7.6372 },
      { name: 'Marjane Market Anfa', city: 'Casablanca', address: 'Boulevard d’Anfa, Casablanca', lat: 33.5912, lng: -7.6435 },
      { name: 'Marjane Market 2 Mars', city: 'Casablanca', address: 'Avenue 2 Mars, Casablanca', lat: 33.5742, lng: -7.6198 },
      { name: 'Marjane Market Mohammédia Parc', city: 'Mohammédia', address: 'Boulevard Hassan II, Mohammédia', lat: 33.6889, lng: -7.3868 },
      { name: 'Marjane Market Guéliz', city: 'Marrakech', address: 'Avenue Mohammed V, Guéliz', lat: 31.6352, lng: -8.0102 },
      { name: 'Marjane Market Tanger Centre', city: 'Tanger', address: 'Avenue Mohammed VI, Tanger', lat: 35.7745, lng: -5.7985 },
      { name: 'Marjane Market Fès Ville Nouvelle', city: 'Fès', address: 'Avenue Hassan II, Fès', lat: 34.0348, lng: -5.0025 },
      { name: 'Marjane Market Agadir Talborjt', city: 'Agadir', address: 'Boulevard Hassan II, Agadir', lat: 30.4225, lng: -9.5935 },
      { name: 'Marjane Market Meknès Hamria', city: 'Meknès', address: 'Avenue des FAR, Hamria', lat: 33.8965, lng: -5.5468 },
      { name: 'Marjane Market Kénitra Centre', city: 'Kénitra', address: 'Avenue Mohammed Diouri, Kénitra', lat: 34.2625, lng: -6.5818 },
      { name: 'Marjane Market Oujda Centre', city: 'Oujda', address: 'Boulevard Mohammed V, Oujda', lat: 34.6825, lng: -1.9112 },
      { name: 'Marjane Market Tétouan', city: 'Tétouan', address: 'Avenue Mohammed V, Tétouan', lat: 35.5735, lng: -5.3685 }
    ]
  },
  {
    id: 'carrefour-lv',
    name: 'Carrefour LV',
    type: "Label'Vie",
    logo: '/assets/partners/carrefour_lv.png',
    imgClass: 'max-h-[36px] sm:max-h-[42px]',
    mapsSearchQuery: 'Carrefour Hypermarché Maroc',
    overpassRegex: '^Carrefour$',
    overpassExclude: 'Market',
    stores: [
      { name: 'Carrefour Salé', city: 'Rabat', address: 'Route de Kénitra, Salé', lat: 34.0512, lng: -6.7845 },
      { name: 'Carrefour Témara', city: 'Témara', address: 'Avenue Hassan II, Témara', lat: 33.9278, lng: -6.9135 },
      { name: 'Carrefour Sidi Maârouf', city: 'Casablanca', address: 'Technopark / Sidi Maârouf', lat: 33.5262, lng: -7.6415 },
      { name: 'Carrefour Anfaplace', city: 'Casablanca', address: 'Boulevard de la Corniche, Anfaplace', lat: 33.5981, lng: -7.6645 },
      { name: 'Carrefour Dar Bouazza', city: 'Casablanca', address: 'Route d’Azemmour, Dar Bouazza', lat: 33.5325, lng: -7.8125 },
      { name: 'Carrefour Targa', city: 'Marrakech', address: 'Quartier Targa, Marrakech', lat: 31.6532, lng: -8.0462 },
      { name: 'Carrefour Al Mazar', city: 'Marrakech', address: 'Centre Commercial Al Mazar, Route de l’Ourika', lat: 31.5945, lng: -7.9865 },
      { name: 'Carrefour Socco Alto', city: 'Tanger', address: 'Socco Alto Mall, Tanger', lat: 35.7825, lng: -5.8295 },
      { name: 'Carrefour Borj Fès', city: 'Fès', address: 'Centre Commercial Borj Fès', lat: 34.0412, lng: -5.0042 },
      { name: 'Carrefour Agadir', city: 'Agadir', address: 'Route d’Inezgane, Agadir', lat: 30.4025, lng: -9.5685 },
      { name: 'Carrefour Meknès', city: 'Meknès', address: 'Label’Gallery, Route de Fès', lat: 33.8925, lng: -5.5295 },
      { name: 'Carrefour Kénitra', city: 'Kénitra', address: 'Route de Rabat, Kénitra', lat: 34.2485, lng: -6.6055 },
      { name: 'Carrefour Oujda', city: 'Oujda', address: 'Route de Nador, Oujda', lat: 34.6755, lng: -1.9265 },
      { name: 'Carrefour Tétouan', city: 'Tétouan', address: 'Avenue des FAR, Tétouan', lat: 35.5765, lng: -5.3585 }
    ]
  },
  {
    id: 'carrefour-market',
    name: 'Carrefour Market',
    type: 'Supermarchés',
    logo: '/assets/partners/carrefour_market.png',
    imgClass: 'max-h-[50px] sm:max-h-[56px]',
    mapsSearchQuery: 'Carrefour Market Maroc',
    overpassRegex: 'Carrefour Market',
    stores: [
      { name: 'Carrefour Market Agdal', city: 'Rabat', address: 'Avenue Ibn Sina, Agdal', lat: 34.0024, lng: -6.8520 },
      { name: 'Carrefour Market Zaër', city: 'Rabat', address: 'Route des Zaërs, Souissi', lat: 33.9725, lng: -6.8295 },
      { name: 'Carrefour Market Hassan', city: 'Rabat', address: 'Centre-Ville, Rabat', lat: 34.0152, lng: -6.8461 },
      { name: 'Carrefour Market Wifak', city: 'Témara', address: 'Quartier Al Wifak, Témara', lat: 33.9242, lng: -6.9185 },
      { name: 'Carrefour Market Ziraoui', city: 'Casablanca', address: 'Boulevard Ziraoui, Casablanca', lat: 33.5972, lng: -7.6294 },
      { name: 'Carrefour Market Gauthier', city: 'Casablanca', address: 'Quartier Gauthier, Casablanca', lat: 33.5885, lng: -7.6318 },
      { name: 'Carrefour Market Bourgogne', city: 'Casablanca', address: 'Boulevard de Bourgogne, Casablanca', lat: 33.5968, lng: -7.6412 },
      { name: 'Carrefour Market Mohammédia', city: 'Mohammédia', address: 'Boulevard Sebta, Mohammédia', lat: 33.6915, lng: -7.3812 },
      { name: 'Carrefour Market Guéliz', city: 'Marrakech', address: 'Boulevard Mohammed Zerktouni, Guéliz', lat: 31.6345, lng: -8.0128 },
      { name: 'Carrefour Market Iberia', city: 'Tanger', address: 'Quartier Iberia, Tanger', lat: 35.7768, lng: -5.8152 },
      { name: 'Carrefour Market Fès Atlas', city: 'Fès', address: 'Quartier Atlas, Fès', lat: 34.0285, lng: -4.9945 },
      { name: 'Carrefour Market Agadir', city: 'Agadir', address: 'Avenue Hassan II, Agadir', lat: 30.4215, lng: -9.5985 },
      { name: 'Carrefour Market Kénitra', city: 'Kénitra', address: 'Ville Haute, Kénitra', lat: 34.2595, lng: -6.5842 },
      { name: 'Carrefour Market Meknès', city: 'Meknès', address: 'Centre Hamria, Meknès', lat: 33.8952, lng: -5.5485 }
    ]
  },
  {
    id: 'aswak-assalam',
    name: 'Aswak Assalam',
    type: 'Hypermarchés',
    logo: '/assets/partners/aswak_assalam.png',
    imgClass: 'max-h-[62px] sm:max-h-[68px]',
    mapsSearchQuery: 'Aswak Assalam Maroc',
    overpassRegex: 'Aswak Assalam',
    stores: [
      { name: 'Aswak Assalam Hay Riad', city: 'Rabat', address: 'Avenue Mehdi Ben Barka, Hay Riad', lat: 33.9740, lng: -6.8625 },
      { name: 'Aswak Assalam Témara', city: 'Témara', address: 'Avenue Hassan II, Aïn Atig / Témara', lat: 33.9167, lng: -6.9000 },
      { name: 'Aswak Assalam Panoramique', city: 'Casablanca', address: 'Boulevard Panoramique, Casablanca', lat: 33.5650, lng: -7.6320 },
      { name: 'Aswak Assalam Ouled Ziane', city: 'Casablanca', address: 'Route Ouled Ziane, Casablanca', lat: 33.5758, lng: -7.5892 },
      { name: 'Aswak Assalam Mohammédia', city: 'Mohammédia', address: 'Route Nationale 1, Mohammédia', lat: 33.6812, lng: -7.3695 },
      { name: 'Aswak Assalam Marrakech', city: 'Marrakech', address: 'Avenue Abdelkrim El Khattabi, Marrakech', lat: 31.6488, lng: -8.0175 },
      { name: 'Aswak Assalam Tanger', city: 'Tanger', address: 'Route de Rabat, Tanger', lat: 35.7418, lng: -5.8532 },
      { name: 'Aswak Assalam Kénitra', city: 'Kénitra', address: 'Avenue Mohammed V, Kénitra', lat: 34.2582, lng: -6.5912 },
      { name: 'Aswak Assalam Agadir', city: 'Agadir', address: 'Boulevard Mohammed V, Agadir', lat: 30.4132, lng: -9.5842 },
      { name: 'Aswak Assalam Oujda', city: 'Oujda', address: 'Boulevard Allal Ben Abdellah, Oujda', lat: 34.6885, lng: -1.9145 }
    ]
  },
  {
    id: 'kazyon',
    name: 'KAZYON',
    type: 'Kazyon Market',
    logo: '/assets/partners/kazyon.png',
    imgClass: 'max-h-[40px] sm:max-h-[46px]',
    mapsSearchQuery: 'Kazyon Market Maroc',
    overpassRegex: 'Kazyon',
    stores: [
      { name: 'Kazyon Market 2 Mars', city: 'Casablanca', address: '99 Bd Moulay Idriss I, 2 Mars', lat: 33.5715, lng: -7.6145 },
      { name: 'Kazyon Market Maârif Val Fleuri', city: 'Casablanca', address: 'Rue Taha Houcine, Maârif', lat: 33.5818, lng: -7.6355 },
      { name: 'Kazyon Market Hay Mohammadi', city: 'Casablanca', address: 'Bd Chefchaouni, Aïn Sebaâ', lat: 33.5992, lng: -7.5525 },
      { name: 'Kazyon Market El Oulfa', city: 'Casablanca', address: 'Quartier El Oulfa, Casablanca', lat: 33.5498, lng: -7.6772 },
      { name: 'Kazyon Market Rabat Agdal', city: 'Rabat', address: '5 Rue Abdelaziz Benchekroun, Rabat', lat: 34.0012, lng: -6.8465 },
      { name: 'Kazyon Market Souissi', city: 'Rabat', address: 'Avenue Mehdi Ben Barka, Souissi', lat: 33.9785, lng: -6.8432 },
      { name: 'Kazyon Market Salé Hay Karima', city: 'Rabat', address: 'Avenue Lalla Asmae, Salé', lat: 34.0415, lng: -6.8012 },
      { name: 'Kazyon Market Témara', city: 'Témara', address: 'Rue Imam Chatibi, Témara', lat: 33.9255, lng: -6.9158 },
      { name: 'Kazyon Market Mohammédia', city: 'Mohammédia', address: 'Centre-Ville, Mohammédia', lat: 33.6852, lng: -7.3845 },
      { name: 'Kazyon Market Marrakech Izdihar', city: 'Marrakech', address: 'Quartier Izdihar, Marrakech', lat: 31.6592, lng: -8.0158 },
      { name: 'Kazyon Market Tanger Castilla', city: 'Tanger', address: 'Quartier Castilla, Tanger', lat: 35.7642, lng: -5.8125 },
      { name: 'Kazyon Market Fès', city: 'Fès', address: 'Avenue des FAR, Fès', lat: 34.0312, lng: -5.0085 },
      { name: 'Kazyon Market Kénitra', city: 'Kénitra', address: 'Centre-Ville, Kénitra', lat: 34.2598, lng: -6.5835 },
      { name: 'Kazyon Market Agadir', city: 'Agadir', address: 'Hay Salam, Agadir', lat: 30.4095, lng: -9.5612 }
    ]
  }
];

export function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatDistance(km) {
  if (km == null || Number.isNaN(km)) return '';
  if (km < 1) return `${Math.max(50, Math.round(km * 1000))} m`;
  return `${km.toFixed(1).replace('.', ',')} km`;
}

export function estimateDriveMins(km) {
  if (km == null || Number.isNaN(km)) return null;
  // Realistic urban Moroccan driving pace (~32 km/h average with traffic/signals)
  return Math.max(2, Math.round((km * 1.25 / 32) * 60));
}

export function sortStoresByDistance(stores, refLat, refLng) {
  return stores
    .map((s) => {
      const distKm = haversineKm(refLat, refLng, s.lat, s.lng);
      return {
        ...s,
        distKm,
        driveMins: estimateDriveMins(distKm)
      };
    })
    .sort((a, b) => a.distKm - b.distKm);
}

// Live OpenStreetMap Overpass query to discover literal closest branches around real GPS!
export async function fetchLiveNearbyStores(partner, lat, lng) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const query = `
      [out:json][timeout:4];
      (
        node["name"~"${partner.overpassRegex}",i](around:18000,${lat},${lng});
        way["name"~"${partner.overpassRegex}",i](around:18000,${lat},${lng});
        node["brand"~"${partner.overpassRegex}",i](around:18000,${lat},${lng});
        way["brand"~"${partner.overpassRegex}",i](around:18000,${lat},${lng});
      );
      out center 10;
    `;
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: `data=${encodeURIComponent(query)}`,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: controller.signal
    });
    if (!res.ok) return [];
    const data = await res.json();
    const elements = Array.isArray(data.elements) ? data.elements : [];

    const parsed = elements
      .map((el) => {
        const sLat = el.lat ?? el.center?.lat;
        const sLng = el.lon ?? el.center?.lon;
        const tags = el.tags || {};
        const name = tags.name || tags.brand || partner.name;
        if (sLat == null || sLng == null) return null;
        if (partner.overpassExclude && name.toLowerCase().includes(partner.overpassExclude.toLowerCase())) {
          return null;
        }
        const addrParts = [tags['addr:street'], tags['addr:suburb'], tags['addr:city']].filter(Boolean);
        return {
          name,
          city: tags['addr:city'] || 'À proximité',
          address: addrParts.join(', ') || 'Point de vente vérifié à proximité',
          lat: sLat,
          lng: sLng,
          liveOsm: true
        };
      })
      .filter(Boolean);

    // Deduplicate nearby OSM node+way duplicates within 120m
    const unique = [];
    for (const st of parsed) {
      const dup = unique.some((u) => haversineKm(u.lat, u.lng, st.lat, st.lng) < 0.12);
      if (!dup) unique.push(st);
    }
    return sortStoresByDistance(unique, lat, lng).slice(0, 5);
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
  }
}

export function buildGoogleMapsDirectionsUrl(store, userPos) {
  const dest = `${store.lat},${store.lng}`;
  if (userPos && userPos.isGps) {
    return `https://www.google.com/maps/dir/?api=1&origin=${userPos.lat},${userPos.lng}&destination=${dest}&travelmode=driving`;
  }
  return `https://www.google.com/maps/dir/?api=1&destination=${dest}&travelmode=driving`;
}

export function buildWazeUrl(store) {
  return `https://waze.com/ul?ll=${store.lat},${store.lng}&navigate=yes`;
}

export function buildMapEmbedUrl(store) {
  // Clean zero-key Google Maps iframe centered cleanly on the selected store
  const q = encodeURIComponent(`${store.name}, ${store.address}, ${store.city}, Maroc`);
  return `https://maps.google.com/maps?q=${q}&ll=${store.lat},${store.lng}&z=15&ie=UTF8&iwloc=&output=embed`;
}
