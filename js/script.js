var map = L.map('map').setView([-10.996931, -37.083857], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

L.control.locate().addTo(map);

L.marker([-10.961329, -37.143555]).addTo(map);
L.marker([-10.996931, -37.083857]).addTo(map)
  .bindPopup("<b>Hello world!</b><br>Sou um popup aberto.").openPopup();
L.marker([-10.990739, -37.074995]).addTo(map);

L.circle([-10.996931, -37.083857], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0.5,
  radius: 500
}).addTo(map);

var popup = L.popup();

async function onMapClick(e) {
  const lat = e.latlng.lat;
  const lon = e.latlng.lng;

  const apiKey = 'b2cb6171b86dcadea67ce181fd570427';
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&lang=pt_br&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    let content = `<b>Coordenadas:</b> ${lat.toFixed(4)}, ${lon.toFixed(4)}<br>`;
    if (data.weather) {
      const clima = data.weather[0].description;
      const temp = data.main.temp;
      content += `<b>Clima:</b> ${clima}<br><b>Temperatura:</b> ${temp} °C`;
    } else {
      content += `<b>Erro:</b> Local não encontrado.`;
    }

    popup
      .setLatLng(e.latlng)
      .setContent(content)
      .openOn(map);

  } catch (error) {
    console.error('Erro ao buscar clima:', error);
    popup
      .setLatLng(e.latlng)
      .setContent("Erro ao obter clima. Veja o console.")
      .openOn(map);
  }
}

map.on('click', onMapClick);
