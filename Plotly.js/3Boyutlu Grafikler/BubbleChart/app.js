/*Bubble Chart nedir? Aslında Bubble Chart ScatterPlot'un gelişmiş halidir
X ekseni bir değişkeni 
Y ekseni ikinci değişkeni
Baloncukların büyüklüğü üçüncü değişkeni
Renkler ise istersen dördüncü bir değişkeni temsil eder.
Böylece tek grafikte 4 boyutluya kadar bilgi gösterebilirsin

Temel Yapısı:
type:"scatter"-> scatter plottan üretiliyor
mode:"markers" sadece noktalar
marker.size Baloncukların boyutu
marker.color Renkler 4.değişken olabilir
hovertemplate->kullanıcıya detaylı bilgi vermek için
*/

const ulkeler = [
  "Türkiye",
  "Almanya",
  "Japonya",
  "ABD",
  "Brezilya",
  "Hindistan",
];
const gelir = [12, 50, 45, 65, 15, 7]; // bin $
const yasam = [78, 81, 84, 79, 75, 69]; // yaşam süresi
const nufus = [85, 83, 126, 331, 213, 1390]; // milyon
const kita = [
  "Asya",
  "Avrupa",
  "Asya",
  "Kuzey Amerika",
  "Güney Amerika",
  "Asya",
];

const bubbleChartData = [
  {
    type: "scatter",
    mode: "markers",
    x: gelir,
    y: yasam,
    text: ulkeler.map(
      (u, i) =>
        `<b>${u}</b><br>Kıta: ${kita[i]}<br>Gelir: ${gelir[i]}k $<br>Yaşam: ${yasam[i]} yıl<br>Nüfus: ${nufus[i]} milyon`
    ),
    hovertemplate: "%{text}<extra></extra>",
    marker: {
      size: nufus.map(
        (n) => n / 20
      ) /* büyük nüfus büyük nokta Nüfus değerlerini ölçekleyip baloncuk boyutuna çevirdik (nufus/20).
      Çok büyük sayılar varsa mutlaka ölçeklemek gerekir, yoksa ekranda dev gibi baloncuk olur.*/,
      sizemode: "area", // sizemode: "area" Boyutu çap yerine alan olarak ayarlıyor → daha doğru görselleştirme.
      color: gelir,
      colorscale: "Viridis",
      showscale: true,
      line: { color: "#333", width: 1 },
      opacity: 0.8,
    },
  },
];
const bubbleChartLayout = {
  title: "Gelir vs Yaşam Süresi (Baloncuk Boyutu: Nüfus)",
  xaxis: {
    title: "Kişi Başına Gelir (Bin $)",
    gridcolor: "#ddd",
  },
  yaxis: {
    title: "Ortalama Yaşam Süresi (Yıl)",
    gridcolor: "#ddd",
  },
  margin: { t: 70, l: 70, r: 40, b: 70 },
  plot_bgcolor: "#f9f9f9",
  paper_bgcolor: "#ffffff",
};

Plotly.newPlot("bubbleChart", bubbleChartData, bubbleChartLayout, {
  responsive: true,
});
