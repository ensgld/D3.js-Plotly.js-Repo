d3.dsv(";", "data.csv").then(function (rows) {
  //virgülleri noktaya çevirme number yapmak için
  const clean = rows.map((d) => ({
    MD: parseFloat(d["MD (m)"].replace(",", ".")),
    Inc: parseFloat(d["Inc (deg)"].replace(",", ".")),
    Azi: parseFloat(d["Azi (deg)"].replace(",", ".")),
    TVD: parseFloat(d["TVD (m)"].replace(",", ".")),
    VS: parseFloat(d["VS (m)"].replace(",", ".")),
    TVDSS: parseFloat(d["TVDSS (m)"].replace(",", ".")),
  }));

  const trace = {
    type: "scatter3d",
    mode: "lines",
    //VS tek başına kuyunun yatayda ne kadar sapma yaptığını gösterir ama sadece büyüklüğünü biz yön de istiyorsak Azi ile beraber yön de katmış oluyoruz
    //Burada d.Azi*Math.PI/180 yapmamızın sebebi Math.sin ve cos bizden radyan cinsinden veri beklemesi ama azimuth derece olduğundan radyana çeviriyoruz
    /*
    Azi (Azimuth) → pusula açısı.
    0° → kuzey
    90° → doğu
    180° → güney
    270° → batı
    */
    x: clean.map((d) => d.VS * Math.cos((d.Azi * Math.PI) / 180)), //Sapmasını almak için dikeyde kuyunun eğilmesini falan almak için Şimdi eğer sadece VS kullansaydık sağa mı sapıyor sola mı sapıyor anlayamazdık o yüzden biz burada Azimuth(derece) ile kullanıyoruz
    y: clean.map((d) => d.VS * Math.sin((d.Azi * Math.PI) / 180)),
    z: clean.map((d) => d.MD),
    text: clean.map(
      (d) => `Ölçülen derinlik:${d.MD}m 
      <br> Eğim Açısı:${d.Inc}°
      <br> Azimuth derece:${d.Azi}°
      <br>Gerçek Dikey Derinlik(m):${d.TVD}
      <br>Deniz Seviyesine göre dikey derinlik: ${d.TVDSS} m`
    ),
    hovertemplate: "%{text}<extra></extra>",
    line: { color: "blue", width: 10 },
    marker: { size: 4, color: "red" },
  };
  const layout = {
    title: "Kuyu 3D",
    scene: {
      xaxis: { title: { text: "Sapma VS X(m)" } },
      yaxis: { title: { text: "Sapma VS Y(m)" } },
      zaxis: {
        title: { text: "Dikey kesit MD(m)" },
        autorange: "reversed", //ekseni ters çevirdik çünkü yer yüzünün derinliği 0 ve bizim derinliğimiz arttıkça aşağı yönlü gidicez aslında
      },
      camera: { eye: { x: 1.5, y: 1.5, z: 0.8 } },
    },
    margin: { t: 50, l: 0, r: 0, b: 0 },
  };
  Plotly.newPlot("kuyu3d", [trace], layout, { responsive: true });
});
