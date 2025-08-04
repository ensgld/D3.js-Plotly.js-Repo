/*
Şimdi bu bölümde bu öğrendiğimiz chartlara animasyon ve interaktif özellikler eklemeyim öğreneceğiz

Burada da event listener mantığı var mouseover click mouseout gibi olaylarla yapabiliriz


Histogram Nedir ve Ne İşe Yarar?
Histogram,bir veri setindeki değerlerin dağılımını gösterir
Yani hangi aralıktaki değerlerden kaç tane olduğunu gösterir.
Örneğin:Bir sınıftaki öğrencilerin boy uzunlukları -> 160-170 cm arası kaç kişi ,170-180 arası kaç kişi vs.


Histogramda X ekseni aralıkları gösterir mesela 10-20, 20-30,30-40 gibi
Y ekseni: O aralıkta kaç değer olduğunu gösterir.Mesela 10-20 arasında 4 sayı var gibi

Scatter Plottan farkı aralık göstermesidir aslında BarCharttan farkı da aralık göstermesidir BarChart Kateogrik bazlı veriyi gösterir(X ekseninde kategoriler vardır)


D3.js'in Rolü 
D3, bu aralıkları (bins) otomatik hesaplar 
Veriyi sayar ve grafiğe çevirir
İstersen manuel bin genişliği(örneğin 10'ar 10'ar) belirleyebilirsin.
Ayrıca D3 boş aralıkların gözükmesini engelleyebilir

Ekstra Median ve Mean Çizimini de yapabilirsin Grafik üzerinde

*/
async function draw() {
  //Data
  const dataset = await d3.json("data.json");

  let dimensions = {
    width: 800,
    height: 400,
    margins: 50,
  };
  dimensions.ctrWidth = dimensions.width - dimensions.margins * 2;
  dimensions.ctrHeight = dimensions.height - dimensions.margins * 2;

  const svg = d3
    .select("#chart")
    .append("svg")
    .attr("width", dimensions.width)
    .attr("height", dimensions.height);

  const ctr = svg
    .append("g")
    .attr(
      "transform",
      `translate(${dimensions.margins},${dimensions.margins})`
    );
  const labelsGroup = ctr.append("g").classed("bar-labels", true);
  const xAxisGroup = ctr
    .append("g")
    .style("transform", `translateY(${dimensions.ctrHeight}px)`);

  const meanLine = ctr.append("line").classed("mean-line", true);

  function histogram(metric) {
    const xAccessor = (d) => d.currently[metric];
    const yAccessor = (d) => d.length;
    //Scales
    //Burada xScale'i yapacağız
    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(dataset, xAccessor))
      .range([0, dimensions.ctrWidth])
      .nice();

    //Bin'i tanımlıyoruz:Şimdi histogramda aralık belirtiyoruz ya mesela x ekseni için arrayimizde 10-30 arasında tuttuğumuz verileri bir arrayde 30-50 arasında tuttuğumuz verileri başka bir arrayde tutmamız gerekiyor çünkü biz o aralıkta kaç tane veri var onunla ilgileniyoruz aslında
    const bin = d3
      .bin()
      .domain(xScale.domain()) //burada verinin aralığını veriyoruz
      .value(xAccessor) //burada hangi property üzerinden gruplanacak onu veriyoruz
      .thresholds(10); //burada da yaklaşık kaç grup oluşturulsun onu veriyoruz
    const newDataSet = bin(dataset); //newDataSet artık her biri bir aralık olan dizilerden oluşan bir array
    // console.log({ original: dataset, new: newDataSet }); buradaki newDataSete bakarsan x0 binin alt sınırı x1 binin üst sınırı Veriler de o aralığa düşen nesneler
    const padding = 1;

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(newDataSet, yAccessor)])
      .range([dimensions.ctrHeight, 0])
      .nice();

    const exitTransition = d3.transition().duration(500);
    const updateTransition = d3.transition().duration(500);

    //Draw Bars
    const temp = ctr
      .selectAll("rect")
      .data(newDataSet)
      .join(
        (enter) =>
          /*Enter Seçimi için
        Yeni barları önce başlangıç konumuna ayarla,

        Sonra transition ile hedef konuma götür.

        Exit Seçimi için
        Barları hemen silme,

        Önce transition ile boyunu/şeffaflığını azalt,

        Sonra .remove() ile kaldır. */
          enter
            .append("rect")
            .attr("width", (d) =>
              d3.max([0, xScale(d.x1) - xScale(d.x0) - padding])
            ) //burada bar genişliğini ayarlıyoruz
            .attr("height", 0) //yeni bir ekleme yapacağımız zaman önce height'ı sıfırlıyoruz
            .attr("x", (d) => xScale(d.x0))
            .attr("y", (d) => dimensions.ctrHeight)
            .attr("fill", "#b8de6f"),

        (update) => update,
        (exit) =>
          exit
            .attr("fill", "#f39233")
            .transition(exitTransition)
            .attr("y", dimensions.ctrHeight)
            .attr("height", 0)
            .remove()
      )
      .transition(updateTransition)
      .attr("width", (d) => d3.max([0, xScale(d.x1) - xScale(d.x0) - padding])) //burada bar genişliğini ayarlıyoruz
      .attr("height", (d) => dimensions.ctrHeight - yScale(yAccessor(d)))
      .attr("x", (d) => xScale(d.x0))
      .attr("y", (d) => yScale(yAccessor(d)))
      .attr("fill", "#01c5c4");

    labelsGroup
      .selectAll("text")
      .data(newDataSet)
      .join(
        (enter) =>
          enter
            .append("text")
            .attr("x", (d) => xScale(d.x0) + (xScale(d.x1) - xScale(d.x0)) / 2)
            .attr("y", dimensions.ctrHeight)
            .text((d) => yAccessor(d)),

        (update) => update,
        (exit) =>
          exit
            .transition(exitTransition)
            .attr("y", dimensions.ctrHeight)
            .remove()
      )

      .transition(updateTransition)
      .attr("x", (d) => xScale(d.x0) + (xScale(d.x1) - xScale(d.x0)) / 2)
      .attr("y", (d) => yScale(yAccessor(d)) - 10)
      .text((d) => yAccessor(d));

    const mean = d3.mean(dataset, xAccessor);
    meanLine
      .raise()
      .transition(updateTransition)
      .attr("x1", xScale(mean))
      .attr("y1", 0)
      .attr("x2", xScale(mean))
      .attr("y2", dimensions.ctrHeight);
    //Draw Axis
    const xAxis = d3.axisBottom(xScale);

    xAxisGroup.transition().call(xAxis);
  }

  d3.select("#metric").on("change", function (e) {
    e.preventDefault();
    histogram(this.value);
  });

  histogram("humidity");
}
draw();
