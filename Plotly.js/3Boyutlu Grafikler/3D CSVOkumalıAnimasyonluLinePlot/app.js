d3.csv("data.csv").then(function (rows) {
  //Burada d3 csv okuması yaparken Array of objects olarak tutar
  //[
  //{city:"İstanbul",x: 28.9784},y:"41.0082",z:"15"] gibi diğer satırarda da diğer şehirlerin propertyleri var

  //burada rows dediğimizde tüm satırlara erişmiş oluyoruz rows.map(d=> ) yapınca da her bir satırın nesnesi olmuş oluyor d.city de nesnedeki city alanı
  const sehirler = rows.map((d) => d.city);
  const x = rows.map((d) => +d.x);
  const y = rows.map((d) => +d.y);
  const z = rows.map((d) => +d.z);

  //Animasyonlarda hep bi initialData yapıp sonra başlangıç datası yani sonra frame'ler üzerinden yapıyorduk bu işi burada da istanbuldan mesela antalyaya yükseklik olarak gideceğiz o yüzden istanbulun verilerini başlangıçta göstereceğiz
  const data = [
    {
      type: "scatter3d", //3d scatterplot yapacağımızı söylüyoruz
      mode: "lines+markers", //noktalar ile beraber line'ları da kullanıyoruz noktaları line'lar ile birleştiriyoruz
      x: [x[0]],
      y: [y[0]],
      z: [z[0]],
      text: [`<b>${sehirler[0]}</b>`],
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
  //Şimdi frame'leri oluşturma zamanı(Rota adım adım uzayacak)
  const frames = sehirler.map((s, i) => ({
    //s o anki şehir i ise o şehrin dizideki indexi
    name: "frame" + i,
    data: [
      {
        x: x.slice(0, i + 1), //i arttıkça yani yeni frame'e geçtikçe aldığımız şey artacak slice yeni array yapıyor x arrayini 0.indexten başlayıp yani başta sadece istanbulun verisini tutuyor sonra diğer frame şehir gelince istanbul ve onun verilerini tutuyor daha sonra diğer şehir gelince 3 ünün verilerini tutuyor gibi
        y: y.slice(0, i + 1),
        z: z.slice(0, i + 1),
        text: sehirler
          .slice(0, i + 1)
          .map(
            (city, j) =>
              `<b>${city}</b><br>X: ${x[j]}<br>Y: ${y[j]}<br>Z: ${z[j]} km`
          ),
      },
    ],
  }));

  const layout = {
    title: "3D Rota Animasyonu",
    scene: {
      xaxis: { title: "Boylam" },
      yaxis: { title: "Enlem" },
      zaxis: { title: "Yükseklik (km)" },
      camera: { eye: { x: 1.5, y: 1.5, z: 1 } },
    },
    margin: { t: 70, l: 0, r: 0, b: 0 },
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
                frame: { duration: 1000, redraw: true },
                transition: { duration: 500 },
                fromcurrent: true,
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
                frame: { duration: 0, redraw: false },
                transition: { duration: 0 },
              },
            ],
          },
        ],
      },
    ],
  };

  Plotly.newPlot("line3d", data, layout, { responsive: true }).then(() => {
    Plotly.addFrames("line3d", frames);
  });
});
