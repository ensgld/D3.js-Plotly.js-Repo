/*
Noktalar
4 taban noktası + 1 tepe noktası

js
Copy code
x = [0, 1, 1, 0, 0.5];
y = [0, 0, 1, 1, 0.5];
z = [0, 0, 0, 0, 1];
Yüzeyler (Üçgenler)
i, j, k → üçgenlerin köşe indexleri

İlk 4 üçgen → tepeyi taban kenarlarına bağlayan yüzeyler

Ekstra 2 üçgen → kare tabanı kapatıyor 


*/

// Noktalar (köşe koordinatları)
const x = [0, 1, 1, 0, 0.5];
const y = [0, 0, 1, 1, 0.5];
const z = [0, 0, 0, 0, 1];
/* 
      0----1
      |    |
      3----2   (taban kare)
         4      (tepe)
    */
// Üçgen yüzeyler: her biri (i,j,k) köşe indekslerinden oluşuyor
const i = [0, 1, 2, 0]; // üçgen köşe 1
const j = [1, 2, 3, 3]; // üçgen köşe 2
const k = [4, 4, 4, 4]; // üçgen köşe 3 (hep tepe noktası)

// Taban için ekstra yüzey (0-1-2-3)
const iBase = [0, 0];
const jBase = [1, 2];
const kBase = [2, 3];
const trace = {
  type: "mesh3d",
  x: x,
  y: y,
  z: z,
  i: i.concat(iBase),
  j: j.concat(jBase),
  k: k.concat(kBase),
  color: "orange",
  opacity: 0.6,
};
const layout = {
  title: "Piramit - 3D Mesh Plot",
  scene: {
    xaxis: { title: "X" },
    yaxis: { title: "Y" },
    zaxis: { title: "Z" },
    camera: { eye: { x: 1.5, y: 1.5, z: 1 } },
  },
  margin: { t: 70, l: 0, r: 0, b: 0 },
};

Plotly.newPlot("mesh3d", [trace], layout, { responsive: true });
