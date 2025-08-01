/*
Şimdi ikinci bölüme geçtik
Artık grafik çizmeye başlıyoruz.İlk grafiğimiz scatter plot (serpilme grafiği) 

Scatter Plot Nedir?
Scatter Plot iki veri seti arasındaki ilişkiyi gösteren grafiklerdir
Gösterimi Noktalar(x ve y koordinatlarıyla )olur

Örnek Sorular:
Ağaç yüksekliği ile gövde çapı arasında ilişki var mı?
İnsan boyu arttıkça kilo da artıyor mu?
Nem oranı arttıkça hissedilen sıcaklık artar mı?

*/

/* Çizime hazırlıkta ne yapacağız onu yazalım öncelikle veriyi çekeceğiz bunun için  async bir fonksiyon kullanıyoruz*/
async function draw() {
  //Data
  let dataset = await d3.json("data.json");
  const xAccessor = (d) => d.currently.humidity;
  const yAccessor = (d) => d.currently.apparentTemperature;
  //Dimensions:Boyutları belirtiyoruz buradaki boyutlar css deki boyutlarla eşleşmeli yoksa sıkıntılı değiştireceksek css'den de değiştirmemiz gerek
  let dimensions = {
    width: 800,
    height: 800,
    margin: {
      //her svg ile chart arasına her tarafına 50px margin ekledik
      top: 50,
      bottom: 50,
      left: 50,
      right: 50,
    },
  };
  dimensions.containerWidth = //burada scale için sadece container'ın boyutunu hesaplıyoruz
    dimensions.width - dimensions.margin.left - dimensions.margin.right;

  dimensions.containerHeight =
    dimensions.height - dimensions.margin.top - dimensions.margin.bottom;
  //Draw Image
  const svg = d3
    .select("#chart")
    .append("svg")
    .attr("width", dimensions.width)
    .attr("height", dimensions.height);
  /*
    
     G Elemanı (Group) ile İç Konteyner
      <g> (group) SVG’de özel bir elemandır

      Kendisi şekil çizmez, çocuk şekilleri gruplayıp taşır

      Avantaj: transform gibi özellikleri bir kere uygularız, tüm çocuk şekiller etkilenir
    
    */
  const ctr = svg.append("g").attr(
    "transform", //burada group elemanlarının içindekilerin hepsi transform sayesinde margin.left kadar sağa taşındı margin.top kadar da aşağıya taşındı yani container'ı oluşturmuş olduk
    `translate(${dimensions.margin.left},${dimensions.margin.top})`
  );
  // ctr.append("circle").attr("r", 15);

  //Scales(Ölçeklendirme):
  const xScale = d3
    .scaleLinear()
    .domain(d3.extent(dataset, xAccessor))
    .rangeRound([0, dimensions.containerWidth])
    //burada nice kullanmadık çünkü xScale xAccessor'e bakarsan humidity değerini tutuyor bu da 0 ile 1 arasında değerlerdir bunu nice ile domaini'ni tam sayılara yuvarlarsak hepsi ya 0 ya 1 olucak anlamsız olur yani
    .clamp(true);
  //buradaki nice() ve rangeBounds() fonksiyonlarının işlevleri
  //nice():domain giriş aralığı değerlerini yakınındaki tam sayılara yuvarlar özellikle ondalıklı veriler kullanıldığında işe yarar
  //rangeRound(): Çıkış(range) aralığını tam sayıya yuvarlar Bu ikisinin farkı nice domain için çalışır rangeBound range için çalışır
  //Ek olarak bir de .clamp(true) fonksiyonu var bu ise domain dışında değer verilirse sonucu range'in dışına taşırmaz

  const yScale = d3
    .scaleLinear()
    .domain(d3.extent(dataset, yAccessor))
    .rangeRound([dimensions.containerHeight, 0])
    .nice()
    .clamp(true);

  //Draw Circles
  /*Accessor Functions:Scatter Plot'ta her bir nokta bir veri kaydını temsil eder.
  Bizim veri setimiz dataset 365 günlük hava durumu
  x konumu humidity y konumu apparentTemperature işte bu seçimi yapacak küçük fonksiyonlara accessor functions denir
  */
  // const xAccessor = (d) => d.currently.humidity;
  // const yAccessor = (d) => d.currently.apparentTemperature;
  ctr
    .selectAll("circle")
    .data(dataset)
    .join("circle")
    .attr("cx", (d) => xScale(xAccessor(d))) //dairenin x koordinatı.
    .attr("cy", (d) => yScale(yAccessor(d))) //dairenin y koordinatı.
    .attr("r", 5)
    .attr("fill", "red");
  /*Şimdi bunu yapınca veriler anlamsız şekilde solda birikti çünkü bu ölçeksizlikten kaynaklanıyor 
    const scale = d3.scaleLinear()
    .domain([100, 500])   // verinin aralığı
    .range([10, 350]);    // SVG üzerinde gösterim aralığı
    gibi bir kullanım yaparsak bu düzelir

    const scale = d3.scaleLinear()
    .domain([d3.min(slices), d3.max(slices)])
    .range([10, 350]);
    
    const scale = d3.scaleLinear()
    .domain(d3.extent(slices)) // [min, max]
    .range([10, 350]);
    
    */

  //Axes Ekleme: Şimdi veriyi kullanıcının anlaması için grafiği daha okunabilir kılmak için sayı doğrusu gibi yapmak için Axis'ler ekleyeceğiz
  const xAxis = d3
    .axisBottom(xScale)
    .ticks(5)
    .tickFormat((d) => `${d * 100}%`); //burada tick 5 tane koy diyoruz ve özelleştiriyoruz
  const yAxis = d3.axisLeft(yScale);
  const xAxisGroup = ctr
    .append("g")
    .call(xAxis) //burada container'a group ekliyoruz ve xAxis'i de onun içinde çiziyoruz .call(xAxis) ekseni çizmeye yarıyor
    .style("transform", `translateY(${dimensions.containerHeight}px)`)
    .classed("axis", true);

  xAxisGroup //burada text ekliyoruz Humidity diye
    .append("text")
    .attr("x", dimensions.containerWidth / 2) //burada da bu text'in x ve y de nerede olacağını belirliyoruz
    .attr("y", dimensions.margin.bottom - 10)
    .attr("fill", "black")
    .text("Humidity");

  const yAxisGroup = ctr.append("g").call(yAxis).classed("axis", true);

  yAxisGroup
    .append("text")
    .attr("x", -dimensions.containerHeight / 2)
    .attr("y", -dimensions.margin.left + 15)
    .attr("fill", "black")
    .style("transform", "rotate(-90deg)")
    .style("text-anchor", "middle")
    .html("Temperature &deg;F");
}
draw();
//Çektiğimiz veriyi inceleyip tarayıcıdan Bizim ilgilendiğimiz: humidity (nem) apparentTemperature (hissedilen sıcaklık) olduğu için bunlarla çalışıcaz

/*
5. Hipotez
Soru: Nem arttıkça hissedilen sıcaklık da artar mı?

Scatter Plot ile Test:

X ekseni → Humidity (nem)

Y ekseni → Apparent Temperature (hissedilen sıcaklık)

Noktalar → her günün verisi
 */
