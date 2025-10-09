 mapboxgl.accessToken = map_token;

  if (!coordinates || coordinates.length !== 2) {
    console.error("Invalid coordinates:", coordinates);
  } else {
    const map = new mapboxgl.Map({
      container: 'map',
      style: 'mapbox://styles/mapbox/outdoors-v12',
      center: coordinates, 
      zoom: 10,
      attributionControl: false
    });

    map.addControl(new mapboxgl.NavigationControl());

    

    new mapboxgl.Marker({ color: '#ff385c' })
      .setLngLat(coordinates)
      .setPopup(new mapboxgl.Popup().setHTML(`<h6>${title1}</h6><p>${loc}</p>`))
      .addTo(map);
  }

