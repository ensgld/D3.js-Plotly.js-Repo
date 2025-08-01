/*Şimdi burada bir grafik oluştururken dikkat etmemiz gereken noktalar 
X,Y ve gerekiyorsa Z değerlerinin aynı uzunlukta diziler olmalı

Sayısal grafiklerde veri türü number tipinde olmalı
Tarih verileri varsa new Date() formatı kullanılmalı 

Eksik (null,undefined) ya da hatalı değerler varsa grafik bozulabilir.Gerekirse D3.js ile önceden filtreleme yapabilirsin


Veriyi sabir bir arrayden mi yoksa bir CSV/JSON API'den mi alacaksın buna karar ver.
Dinamik verilerde örneğin canlı sensör verisi Plotly.update() veya Plotly.react() kullanmak gerekir.



//Tasarım konusunda da grafik türü seçimini iyi yapmak gerekir:scatter,bar,line,pie,heatmap,streamtube gibi doğru grafik tipini seçmek çok önemlidir
Örnek:Kategorik veriler için bar chart zaman serileri için line chart,dağılım analizi için scatter plot 

Renk kullanımı renkler anlamlı olmalı


Eksen Ayarları: Başlıklar (xaxis:{title:"Günler"}) mutlaka eklenmeli 
Eğer değer aralıkları çok farklıysa,logaritmik eksen düşünebilirsin(type:"log")

Etiketler ve Başlık layout.title ile grafiğe genel başlık ekleyebiliriz.Kullanıcı veriyi hızlı anlamalı 

Margin/Padding: 
Başlık ve legend çakışmaması için margin:{t:50,b:40} gibi ayar yapabilirsin


Kullanıcı Interactivity:

Hover Bilgileri: Varsayılan olarak Plotly hover efektleri veriyor 
Kendi hover metnini tanımlayabilirsin: text:["A","B","C"],hoverinfo:"text"


Zoom ve Pan özelliği:Plotly grafiklerinde kullanıcı mouse ile zoom yapabiliyor
İstersen layout.dragmode="zoom" ile özelleştirebilirsin

Legend(Açıklama Kutusu):Kullanıcı hangi rengin hangi veriyi temsil ettiğini anlamalı.Özellikle birden fazla seri(trace) varsa legend çok önemli


Responsive Tasarım

Grafiğin ekran boyutuna göre uyum sağlaması için CSS ile width:100% yapabilirsin.

Ayrıca Plotly.Plots.resize(TESTER); ekleyerek pencere boyutlandığında grafiğin otomatik uyumlu olmasını sağlayabilirsin.


*/

TESTER = document.querySelector("#tester"); //Şimdi bak burada grafiği yerleştirmemiz için belirlediğimiz div'i seçiyoruz daha sonra
//Plotly.newPlot diyerek çizim yapacağımızı belirtiyoruz aslında Plotly objesi üzerinden .newPlot() deyince çizmi yapmaya başlıyoruz
Plotly.newPlot(TESTER, [
  //burada ilk parametre grafik nereye çizilecek o sonra 2. parametre grafiğin verileri x ve y koordinatları
  {
    x: [1, 2, 3, 4, 5],
    y: [1, 2, 4, 8, 16],
  },
  {
    //3.parametre ise layout yani nasıl göründüğü
    margin: { t: 0 },
  },
]);

const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran"];
const satislar = [120, 150, 90, 180, 200, 170];
//bar-chart için veri
const barChartData = [
  {
    type: "bar",
    x: aylar,
    y: satislar,
    marker: {
      color: ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f", "#edc948"],
    },
    text: satislar.map((s) => s + "adet"),
    textposition: "auto", //bar üstüne yazdır
    hoverinfo: "x+y", //hoverda hem ay hem satış göster
  },
];

const layout = {
  title: "2025 İlk 6 ay Satış Raporu",
  xaxis: {
    title: "Aylar",
  },
  yaxis: {
    title: "Satış Miktarı(Adet)",
    range: [0, 220], //veriye göre uygun ölçek
  },
  margin: { t: 60, l: 70, r: 30, b: 60 },
  bargap: 0.3, //barlar arası boşluk
  plot_bgcolor: "#f9f9f9",
  paper_bgcolor: "#ffffff",
};
//LineChart
const lineChartData = [
  {
    type: "scatter",
    mode: "lines+markers", // çizgi + nokta
    x: aylar,
    y: satislar,
    line: {
      color: "#4e79a7",
      width: 3,
    },
    marker: {
      size: 10,
      color: "#e15759",
    },
    text: satislar.map((s) => s + " adet"),
    hoverinfo: "x+y+text",
  },
];

//Grafiği çizme
Plotly.newPlot("barchart", barChartData, layout, { responsive: true });

Plotly.newPlot("linechart", lineChartData, layout, { responsive: true });

//ScatterPlot
const boy = [160, 165, 170, 175, 180, 185, 190];
const kilo = [55, 60, 70, 75, 80, 90, 95];
const scatterPlotData = [
  {
    type: "scatter",
    mode: "markers", //Sadece noktalar yaptık istersek lines+markers'da yapabilirdik
    x: boy,
    y: kilo,
    marker: {
      size: 12,
      color: kilo, //renkleri kiloya göre ayarla
      colorscale: "Viridis", //renk skalası
      showScale: true,
    },
    text: kilo.map((k, i) => `Boy: ${boy[i]} cm<br>Kilo: ${k} kg`),
    hoverinfo: "text",
  },
];
// Layout ayarları
const scatterLayout = {
  title: "Öğrencilerin Boy-Kilo Dağılımı",
  xaxis: {
    title: "Boy (cm)",
  },
  yaxis: {
    title: "Kilo (kg)",
  },
  margin: { t: 60, l: 70, r: 30, b: 60 },
  plot_bgcolor: "#f9f9f9",
  paper_bgcolor: "#ffffff",
};
Plotly.newPlot("scatterplot", scatterPlotData, layout, {
  responsive: true,
});

//Pie Chart
const pieChartData = [
  {
    type: "pie", //Grafik Tipi
    labels: ["Apple", "Samsung", "Xiaomi", "Huawei", "Oppo"], //Dilim isimleri
    values: [30, 25, 20, 15, 10], //Her dilimin Büyüklüğü
    hole: 0.4, //bunu yaparsak pie chart donut'a dönüşür yapmazsak pie chart olur
    hovertemplate:
      "<b>%{label}</b><br>Pay: %{percent}<br>Satış: %{value} milyon<br><extra></extra>",
    textinfo: "label+percent", //Dilimin üstünde ne yazacağı
    marker: {
      colors: ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f"],
      line: { color: "#fff", width: 2 }, // dilimler arası beyaz çizgi
    },
    insidetextorientation: "radial", //yazılar dilimin ortasında ve eğimli
  },
];
const pieChartLayout = {
  title: "Akıllı Telefon Pazar Payı",
  margin: { t: 60, l: 30, r: 30, b: 30 },
  legend: { orientation: "h", y: -0.2 }, // legend alt tarafa yatay
};

Plotly.newPlot("pieChart", pieChartData, pieChartLayout, { responsive: true });
