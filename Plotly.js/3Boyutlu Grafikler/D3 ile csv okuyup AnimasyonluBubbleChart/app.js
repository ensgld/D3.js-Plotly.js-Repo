//Şimdi burada öncelikle csv okumamız gerekiyor ve csv'deki bilgileri kaydetmemiz gerekiyor
d3.csv("data.csv").then(function (rows) {
  const years = Array.from(new Set(rows.map((d) => d.year))).sort(); //Şimdi burada Array yapmamızın sebebi csv'yi parse ederken arrayde tutmamız burada da her satır'dan map edip bütün yearların bilgisini alıyoruz

  //İlk yıl için başlangıç verisi
  const firstYear = years[0];
  const initialData = rows.filter((d) => d.year === firstYear); //bu da ilk gelen senenin dataları olarak tutulacak
  const data = [
    {
      type: "scatter",
      mode: "markers",
      x: initialData.map((d) => +d.income), //burada initialData üzerinden yani ilk yıldaki veriler üzerinden başlangıçta sayfa yüklendiğinde veriler yüklensin diye yapıyoru
      y: initialData.map((d) => +d.lifeExp), //+nın sebebi ise csv de veriler hep string olarak gelir + yaparak biz bunları number olarak tutabiliriz yani basit bir js hilesidir bu
      text: initialData.map(
        (d) =>
          `<b>${d.country}</b><br>Kıta: ${d.continent}<br>Gelir: ${
            d.income
          }k $<br>Yaşam: ${d.lifeExp} yıl<br>Nüfus: ${(
            d.population / 1e6
          ).toFixed(1)} milyon`
      ),
      hovertemplate: "%{text}<extra></extra>",

      marker: {
        text: initialData.map((d) => +d.population / 20000000),
        sizemode: "area",
        color: initialData.map((d) => +d.income),
        colorscale: "Viridis",
        showscale: true,
        line: { color: "#333", width: 1 },
        opacity: 0.8,
      },
    },
  ];

  // Frame'leri oluştur
  const frames = years.map((year) => {
    const yearData = rows.filter((d) => d.year === year);
    return {
      name: year,
      data: [
        {
          x: yearData.map((d) => +d.income),
          y: yearData.map((d) => +d.lifeExp),
          marker: {
            size: yearData.map((d) => +d.population / 20000000),
            color: yearData.map((d) => +d.income),
          },
          text: yearData.map(
            (d) =>
              `<b>${d.country}</b><br>Kıta: ${d.continent}<br>Gelir: ${
                d.income
              }k $<br>Yaşam: ${d.lifeExp} yıl<br>Nüfus: ${(
                d.population / 1e6
              ).toFixed(1)} milyon`
          ),
        },
      ],
    };
  });
  // Layout
  const layout = {
    title: "Gelir vs Yaşam Süresi (Baloncuk Boyutu: Nüfus, Renk: Gelir)",
    xaxis: { title: "Kişi Başına Gelir (Bin $)", gridcolor: "#ddd" },
    yaxis: { title: "Ortalama Yaşam Süresi (Yıl)", gridcolor: "#ddd" },
    margin: { t: 70, l: 70, r: 40, b: 70 },
    plot_bgcolor: "#f9f9f9",
    paper_bgcolor: "#ffffff",
    updatemenus: [
      {
        type: "buttons",
        showactive: false,
        x: 0.1,
        y: -0.2,
        buttons: [
          {
            label: "▶ Oynat",
            method: "animate",
            args: [
              null,
              {
                fromcurrent: true,
                frame: { duration: 1000, redraw: true },
                transition: { duration: 500 },
              },
            ],
          },
          {
            label: "⏸ Duraklat",
            method: "animate",
            args: [
              [null],
              {
                mode: "immediate",
                frame: { duration: 0 },
                transition: { duration: 0 },
              },
            ],
          },
        ],
      },
    ],
    sliders: [
      {
        x: 0.1,
        y: -0.3,
        currentvalue: { prefix: "Yıl: " },
        steps: years.map((year) => ({
          label: year,
          method: "animate",
          args: [
            [year],
            {
              mode: "immediate",
              frame: { duration: 500 },
              transition: { duration: 300 },
            },
          ],
        })),
      },
    ],
  };

  // Çizim
  Plotly.newPlot("bubbleChart", data, layout, { responsive: true }).then(() => {
    Plotly.addFrames("bubbleChart", frames);
  });
});

// Animasyon kareleri
/*Frame nedir: Frame grafiğin bir anlık görüntüsünü fotoğrafını temsil eder 
Animasyon aslında bu frame'lerin sırayla oynatılmasıdır.
Her frame -> x,y marker boyutu ve rengi gibi yeni değerleri içerir 
*/

// Layout + Oynatma Kontrolleri
// const layout = {
//   title: "Gelir vs Yaşam Süresi (2000-2020)", //grafik başlığı
//   xaxis: {
//     title: "Kişi Başına Gelir (Bin $)", //x ekseni başlığı
//     gridcolor: "#ddd", //ızgara çizgilerinin rengi
//   },
//   yaxis: { title: "Ortalama Yaşam Süresi (Yıl)", gridcolor: "#ddd" },
//   margin: { t: 70, l: 70, r: 40, b: 70 },
//   plot_bgcolor: "#f9f9f9", //grafik içi arka plan
//   paper_bgcolor: "#ffffff", //grafik kağıdı arka planı
//   updatemenus: [
//     {
//       //burada play ve pause butonları tanımlanıyor
//       type: "buttons",
//       showactive: false,
//       x: 0.1,
//       y: -0.2,
//       buttons: [
//         {
//           label: "▶ Oynat",
//           method: "animate", //frame animasyonu başlatıyor veya durduruyor
//           args: [
//             //burada hız ve geçiş ayarlarını belirliyor
//             null,
//             {
//               fromcurrent: true,
//               frame: { duration: 1000, redraw: true },
//               transition: { duration: 500 },
//             },
//           ],
//         },
//         {
//           label: "⏸ Duraklat",
//           method: "animate",
//           args: [
//             [null],
//             {
//               mode: "immediate",
//               frame: { duration: 0 },
//               transition: { duration: 0 },
//             },
//           ],
//         },
//       ],
//     },
//   ],
//   sliders: [
//     //Kaydırma çubuğu slider
//     {
//       x: 0.1,
//       y: -0.3,
//       currentvalue: { prefix: "Yıl: " },
//       steps: years.map((year) => ({
//         label: year.toString(),
//         method: "animate",
//         args: [
//           [year.toString()],
//           {
//             mode: "immediate",
//             frame: { duration: 500 },
//             transition: { duration: 300 },
//           },
//         ],
//       })),
//     },
//   ],
// };

// // Çizim
// Plotly.newPlot("bubbleChart", data, layout, { responsive: true }).then(() => {
//   Plotly.addFrames("bubbleChart", frames);
// });
