d3.dsv(";", "data.csv").then(function (rows) {
  //virgülleri noktaya çevirme number yapmak için
  const clean = rows.map((d) => ({
    MD: parseFloat(d["MD (m)"].replace(",", ".")),
    Inc: (parseFloat(d["Inc (deg)"].replace(",", ".")) * Math.PI) / 180,
    Azi: (parseFloat(d["Azi (deg)"].replace(",", ".")) * Math.PI) / 180,
    TVD: parseFloat(d["TVD (m)"].replace(",", ".")),
    VS: parseFloat(d["VS (m)"].replace(",", ".")),
    TVDSS: parseFloat(d["TVDSS (m)"].replace(",", ".")),
  }));

  //Şimdi burada x,y,z axisleri için başlangıç koordinatlarını veriyoruz yani kuyunun başlangıçta nereden başladığı
  let x = [0],
    y = [0],
    z = [0];

  for (let i = 1; i < clean.length; i++) {
    //Burada Csv'deki her satır için hesap yapıyoruz

    // Segmentini buluyoruz ve o segmentin hem dikeyde hem de yatayda nereye doğru saptığını ölçeceğiz segment'te her satırda MD'nin uzunluğunu bir önceki satırdakinden çıkararak buluruz
    const dTVD = clean[i].TVD - clean[i - 1].TVD; //Segment uzunluğu
    const inc = clean[i].Inc;
    const azi = clean[i].Azi;

    const dx = dTVD * Math.sin(inc) * Math.cos(azi); //burada da her kesitin dikey ile yaptığı açı+ yatayda(doğu-batı bileşeni) hesaplanıyor
    const dy = dTVD * Math.sin(inc) * Math.sin(azi); //burada da her kesitin dikey ile yaptığı açı+ yatayda(kuzey-güney bileşeni) hesaplanıyor
    const dz = dTVD * Math.cos(inc); //dMD kuyunun uzunluğu Math*cos(inc) ile de kuyunun yatay bir kuyu mu yoksa dikey mi olduğu anlaşılıyor Inc=0 ise cos(0)=1 yani dikey kuyu oluyor

    x.push(x[i - 1] + dx);
    y.push(y[i - 1] + dy);
    z.push(z[i - 1] + dz);
  }
  // const xMax = Math.max(...x);
  // const xMin = Math.min(...x);
  // const xLimit = Math.max(Math.abs(xMax), Math.abs(xMin));

  // const yMax = Math.max(...y);
  // const yMin = Math.min(...y);
  // const yLimit = Math.max(Math.abs(yMax), Math.abs(yMin));
  //Eksenleri range'lerini ayarlıyoruz max ve min yaparak hangisi max çıkarsa mesela y de mutlaklarda ona göre -2000,2000 arasında olucak mesela buna gerek yokmuş normal elle range girmek de oluyomuş ama daha hassas şeyler için gerekebilir

  // const xCenter = (Math.max(...x) + Math.min(...x)) / 2;
  // x = x.map((val) => val - xCenter); //Şimdi bunları niye yapıyoruz biz bu x ve y'yi hesapladık ama onların değerleri 0'dan başlamıyor ama biz 0'ı yani eksenin ortasına almak istiyoruz yani köşelere değil tam ortada olsun yani aslında X arrayinin merkezini 0 değil ama biz merkezini kaydırıyoruz

  // const yCenter = (Math.max(...y) + Math.min(...y)) / 2;
  // y = y.map((val) => val - yCenter);

  // const zCenter = (Math.max(...z) + Math.min(...z)) / 2;
  // z = z.map((val) => val - zCenter);

  const trace = {
    type: "scatter3d",
    mode: "lines+markers",

    //Burada d.Azi*Math.PI/180 yapmamızın sebebi Math.sin ve cos bizden radyan cinsinden veri beklemesi ama azimuth derece olduğundan radyana çeviriyoruz
    /*
    Azi (Azimuth) → pusula açısı. Kuyu yatayda hangi yöne doğru sapma yapıyorsa onu gösterir
    0° → kuzey
    90° → doğu
    180° → güney
    270° → batı
    */

    /* Inc(deg) Inclination:Eğim açısı yani kuyunun dikeyden sapma açısı
    0 derece:Tamamen Dikey 
    90 derece tamamen yatay
    
    
    */
    x: x, //Sapmasını almak için dikeyde kuyunun eğilmesini falan almak için Şimdi eğer sadece VS kullansaydık sağa mı sapıyor sola mı sapıyor anlayamazdık o yüzden biz burada Azimuth(derece) ile kullanıyoruz -----d.VS*Math.cos((d).Azi*Math.PI)/180) bu  yatay sapmanın doğu-batı bileşenini gösterir

    y: y, //bu sapmanın kuzey-güney bileşeni
    z: z,
    text: clean.map(
      (d) => `Ölçülen derinlik:${d.TVD}m 
      <br> Dikey Eğim Açısı:${((d.Inc * 180) / Math.PI).toFixed(2)} 
      <br> Yatay Açısı derece:${((d.Azi * 180) / Math.PI).toFixed(2)}
      <br>Gerçek Dikey Derinlik(m):${d.MD}
      <br>Deniz Seviyesine göre dikey derinlik: ${d.TVDSS} m`
    ),
    hovertemplate: "%{text}<extra></extra>",
    marker: {
      size: 2,
      color: z,
      colorscale: "Viridis",
      colorbar: { title: "Derinlik (m)" },
    },
    line: { color: "blue", width: 6 },
  };
  // Kuzey oku (cone)
  const northArrow = {
    type: "cone",
    x: [2000 - 300],
    y: [-2000 + 200], // kuzey yönüne
    z: [2000],
    u: [0],
    v: [1],
    w: [0], // yön: kuzey
    sizemode: "absolute",
    sizeref: 600,
    showscale: false,
    colorscale: [
      [0, "red"],
      [1, "red"],
    ],
  };

  const layout = {
    title: "Kuyu 3D Trajektorisi",
    scene: {
      aspectmode: "manual",
      aspectratio: { x: 1, y: 1, z: 0.7 },
      xaxis: {
        title: { text: "W–E (m)" },
        range: [-2000, 2000],

        gridcolor: "#ddd",
      },
      yaxis: {
        title: { text: "N–S (m)" },
        range: [-2000, 2000],

        gridcolor: "#ddd",
      },
      zaxis: {
        title: { text: "TVD (m)" },
        gridcolor: "#ddd",
        autorange: "reversed",
      },
      camera: { eye: { x: 1.8, y: 1.8, z: 1.2 }, center: { x: 0, y: 0, z: 0 } },
    },
    margin: { t: 50, l: 0, r: 0, b: 0 },
  };

  Plotly.newPlot("kuyu3d", [trace, northArrow], layout, { responsive: true });
});
