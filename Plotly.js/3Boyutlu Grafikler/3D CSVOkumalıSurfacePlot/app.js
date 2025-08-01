d3.csv("data.csv").then(function (rows) {
  //burada yılları aldık ve sıralayıp distinct şekilde tuttuk
  const years = Array.from(new Set(rows.map((d) => d.year))).sort();

  // Bir matrisi oluşturmak için yardımcı fonksiyon

  // Bir matrisi oluşturmak için yardımcı fonksiyon
  function buildMatrix(year) {
    const yearData = rows.filter((d) => d.year === year);
    const xs = Array.from(new Set(yearData.map((d) => +d.x))).sort(
      (a, b) => a - b
    );
    const ys = Array.from(new Set(yearData.map((d) => +d.y))).sort(
      (a, b) => a - b
    );

    // Z matrisi oluştur
    const zMatrix = ys.map((yVal) =>
      xs.map((xVal) => {
        const cell = yearData.find((d) => +d.x === xVal && +d.y === yVal);
        return cell ? +cell.z : null;
      })
    );
    return { x: xs, y: ys, z: zMatrix };
  }
  // İlk yılın verisi
  const firstYear = years[0];
  const { x, y, z } = buildMatrix(firstYear);

  const data = [
    {
      type: "surface",
      x: x,
      y: y,
      z: z,
      colorscale: "Viridis",
      contours: {
        z: {
          show: true,
          usecolormap: true,
          highlightcolor: "#42f462",
          project: { z: true },
        },
      },
    },
  ];
  // Frame'leri oluştur
  const frames = years.map((year) => {
    const { x, y, z } = buildMatrix(year);
    return {
      name: year,
      data: [
        {
          x: x,
          y: y,
          z: z,
        },
      ],
    };
  });
  // Layout
  const layout = {
    title: "3D Surface - Yıllara Göre Değişim",
    scene: {
      xaxis: { title: "X Koordinatı" },
      yaxis: { title: "Y Koordinatı" },
      zaxis: { title: "Yükseklik" },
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
                frame: { duration: 1500, redraw: true },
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
              frame: { duration: 1000 },
              transition: { duration: 500 },
            },
          ],
        })),
      },
    ],
  };

  Plotly.newPlot("surface3d", data, layout, { responsive: true }).then(() => {
    Plotly.addFrames("surface3d", frames);
  });
});
