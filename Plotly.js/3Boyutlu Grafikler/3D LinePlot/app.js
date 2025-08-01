const sehirler = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya"];
const x = [28.9784, 32.8597, 27.1384, 29.061, 30.7133]; // boylam
const y = [41.0082, 39.9334, 38.4192, 40.1885, 36.8969]; // enlem
const z = [15, 20, 10, 18, 5]; // rastgele yükseklik (örn. deniz seviyesinden yükseklik km)

const data = [
  {
    type: "scatter3d", //3d scatterplot yapacağımızı söylüyoruz
    mode: "lines+markers", //noktalar ile beraber line'ları da kullanıyoruz noktaları line'lar ile birleştiriyoruz
    x: x,
    y: y,
    z: z,
    text: sehirler.map(
      //Hover da görünecek yer
      (s, i) => `<b>${s}</b><br>X: ${x[i]}<br>Y: ${y[i]}<br>Z: ${z[i]} km`
    ),
    hovertemplate: "%{text}<extra></extra>",
    marker: {
      size: 6,
      color: "red", // z değerine göre renklendir
      opacity: 0.9,
    },
    line: {
      color: "blue", //Çizgi Rengi
      width: 4, //Çizgi kalınlığı
    },
  },
];

const layout = {
  title: "Türkiyedeki 5 şehrin 3D konum grafiği",
  scene: {
    xaxis: { title: "Boylam" },
    yaxis: { title: "Enlem" },
    zaxis: { title: "Yükseklik (km)" },
    camera: {
      eye: { x: 1.8, y: 1.5, z: 0.8 }, //kameranın bakış açısı
    },
  },
  margin: { t: 70, l: 0, r: 0, b: 0 },
};
Plotly.newPlot("line3d", data, layout, { responsive: true });
