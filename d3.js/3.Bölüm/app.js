/*Bu bölümde diğer D3 scale türlerini öğreneceğiz 
Scale verileri alıp onları grafiksel öğelere (mesela piksel koordinatlarına,renk tonlarına ya da boyutlara) dönüştüren bir foksiyondur.

Daha önce gördüğümüz linear scale(doğrusal ölçek) bir örnekti sayısal bir aralığı başka bir sayısal aralığa çeviriyordu.


Örnek: Veri 0-100 arası sınav notları
Ekranda çizilecek alan:0-500px genişlik
d3.scaleLinear().domain([0,100].range([0,500]))
Bu durumda 50 puan 250px olarak çizilir


Her şeyi linearScale() ile yapmak mümkün değil çünkü her veri türü için en uygun ölçekler farklıdır.
Mesela Logaritmik dağılımlar için d3.scaleLog
Kategorik veriler için d3.scaleBand veya d3.scaleOrdinal
Zaman Serileri için d3.scaleTime


🔑 3. Matematik Temeli: Continuous vs Discrete Data
➤ Continuous Data (Sürekli Veri)
Ölçülebilen verilerdir.
Ondalık sayılar, kesirler olabilir.
Sonsuza yakın veya çok geniş bir değer kümesi vardır.

Örnekler:
Sıcaklık (23.5 °C)
Boy uzunluğu (175.3 cm)
Zaman (12.57 saniye)
Mesafe (3.25 km)
📌 D3 Kullanımı:
Genelde d3.scaleLinear veya d3.scaleTime ile temsil edilir.





➤ Discrete Data (Kesikli Veri)
Sayılabilen verilerdir.
Yarım veya ondalık olmaz, yalnızca tam sayı değerler vardır.
Sonlu (finite) bir değer kümesine sahiptir.

Örnekler:
Bir konser için satılan bilet sayısı (0,1,2,3…)
Bir şirketteki çalışan sayısı
Bir gün atılan SMS sayısı
Bir kütüphanedeki kitap sayısı

📌 D3 Kullanımı:
Kategorik veriler genellikle d3.scaleBand veya d3.scaleOrdinal ile çizilir (özellikle bar chart, pie chart gibi grafiklerde).

Ölçek Seçerken En Önemli Soru
Metinde söylendiği gibi:
“Before choosing a scale, you need to ask yourself one very important question. Is your data continuous or discrete?”
Yani grafik yapmadan önce mutlaka şu soruyu sor:
👉 Benim verim sürekli mi yoksa kesikli mi?
Bu cevap sana hangi scale’i seçeceğini gösterecek.

linearScale():Continous - Contionus dönüşümü yapar yani domain de range de continous'tur
Yani domain aralığı sürekli olduğu için (10 ile 90 arasında 10.1, 10.01, 10.001 gibi sonsuz değer var),
Range de sürekli olduğundan (0 ile 720 arasında da aynı şekilde),
Girdi ve çıktı değerleri sonsuz sayıda olabilir.

Bu nedenle linear scale:
Continuous domain alır
Continuous range üretir







Şimdi burada biz HeatMap(ısı haritası) çizimine başalayacağız 
HeatMap nedir?
HeatMap verileri renkler aracılığıyla görselleştiren bir grafik türüdür.
Farklı renk tonları(hue) veya yoğunlukları (intensity) kullanılarak veriler arasındaki farkları göstermek amaçlanır
Örnek maçlardaki ısı haritaları

Yapı(Grid Tabanlı Çizim): HeatMap karelerden(rect) oluşur ve bunlar bir grid  halinde yerleştirilir
Her karenin rengi ilgili veri değerine karşılık gelir

*/

async function draw(element, scaleType) {
  //Data
  const dataset = await d3.json("data.json");
  dataset.sort((a, b) => a - b);
  //Dimensions
  let dimensions = {
    width: 600,
    height: 150,
  };
  const box = 30;

  //Draw Image
  const svg = d3
    .select(element)
    .append("svg")
    .attr("width", dimensions.width)
    .attr("height", dimensions.height);

  let colorScale; //şimdi burada scaleDeğişkeni oluşturuyoruz çünkü ileride farklı renk scale'leri deneyeceğiz linear,quatize sequential gibi
  if (scaleType == "linear") {
    colorScale = d3
      .scaleLinear()
      .domain(d3.extent(dataset))
      .range(["white", "red"]); //Şimdi burada verileri color code'una göre scale yaptık ama bunu bu şekilde yapmamız biraz sıkıntılı bunu scaleQuantize() fonksiyonu ile yapsak contionus bir domain alıp onu discrete bir range'e dönüştürmemiz daha doğru

    /* 
      Quantize Scale,continous bir domain alır ve onu discrete bir range'e dönüştürür.
      Yani Domain sonsuz ara değerleri olan bir domain 
      Range Belirli sayıda renk (örnek 3 renk)

      Quantize Scale domain'i eşit parçalara ayırır.Bu parçalara bucket denir
      ve bu ayırdığı bucket'lara göre verir değerlerini
      */
  } else if (scaleType == "quantize") {
    colorScale = d3
      .scaleQuantize()
      .domain(d3.extent(dataset))
      .range(["white", "pink", "red"]);
  } else if (scaleType == "quantile") {
    /*Şimdi ise quantileScale() fonksiyonunu inceleyeceğiz scaleQuantile()  ile scaleQuantize() birbirine benzerdir ikiside continous veriyi discrete'e çevirir ancak farkı quantizeScale değerlere göre bucket'lara böler quantileScale() ise veri sayısına göre eşit parçalara böler yani mesela 100 veri var bu 100 veriyi range sayısına böler 3 renk var 33  olursa her renk yaklaşık olarak 33 veriyi temsil eder
  en düşük 33 değer beyaz 
  sonraki 33 değer pembe 
  en yüksek 34 değer kırmızı 

Quantize:Hangi değer aralığındasın sorusunu cevaplıyor
Quantile: Veri dağılımında hangi yüzde dilimindesin sorusunu cevaplıyor


   */
    colorScale = d3
      .scaleQuantile()
      .domain(dataset) //Quantile'da tüm dataset'i veririz çünkü veri sayısı da bize lazım extent edersek sadece max ve min bilgisini almış oluruz buna aralık olarak böler biz bunu istemiyoruz bizim istediğimiz veri sayısına göre bölmesi
      .range(["white", "pink", "red"]);
  } else if (scaleType == "threshold") {
    /*Şimdi ise thresholdScale öğreneceğiz 
      Türkçesi eşik anlamına gelir yani bize bir sınır belirli değer verir
      Threshold scale continous bir domain'i discrete range'e dönüştürür
      Ama farkı şudur 
      Quantize =>Domaini eşit aralıklara böler
      Quantile =>Veri sayısını eşit gruplara böler
      Threshold=>Eşikleri biz belirleriz
      Bu sayede veriyi tam istediğimiz gibi sınıflandırabiliriz
      

      Mesela Gelir Dağılımı < 45,200 $ → Alt sınıf

      45,200 – 135,600 $ → Orta sınıf

      135,600 $ → Üst sınıf 
      ise domain'i 45200,135600 yaparız altındakiler beyaz  ortadakiler pembe üsttekiler red olsun 
    */
    colorScale = d3
      .scaleThreshold()
      .domain([45200, 135600]) //normalde buraya hep data ile ilişkili bir şey atardık ama bu sefer range'i de elle belirleyip 45200ün altındaysa beyaz aradaysa pembe üstte ise kırmızı olsun dedik
      .range(d3.schemeReds[3]); //3 kırmızı tonlu hazır renk seti
    //şimdi bu renkleri biz elle veriyoruz ama aslında d3'de color'lar içinde bir paket bulunuyor bunu kullanacağız
    /* Renk Şemaları Türleri
      D3 Scale Chromatic üç ana kategori Sunar:
      
      1.Categorical(Kategorik)
      Birbirinden farklı ve belirgin renkler içerir
      Kategorik veriler örn ülkeler şehirler gruplar için ideal
      d3.schemeCategory10
      
      2.Diverging(Ayrışan): İki uçta farklı renk olup ortada birbirlerine karışırlar.Örn kırmızı beyaz mavi
      Erişim yolları:

        Interpolate Fonksiyonları
        d3.interpolateRdYlGn(0);   // kırmızı
        d3.interpolateRdYlGn(0.5); // ortadaki sarı/yeşil
        d3.interpolateRdYlGn(1);   // yeşil
      3. Sequential (Sıralı)
      Tek bir rengin tonları (açık → koyu) veya birkaç rengin ardışık geçişi.Kullanım: Sürekli veri → yoğunluğu göstermek (örn. sıcaklık, gelir, nüfus yoğunluğu).
      d3.interpolateReds(0.7)//koyu kırmızı
      d3.schemeReds[3]3 farklı kırımızı tonu

Aynı şekilde interpolate ve scheme property ile kullanılabilir.
       */
  }
  //Rectangles
  svg
    .append("g")
    .attr("transform", "translate(2,2)")
    .attr("stroke", "black")
    .selectAll("rect")
    .data(dataset)
    .join("rect")
    .attr("width", box - 3)
    .attr("height", box - 3)
    .attr("x", (d, i) => box * (i % 20))
    .attr("y", (d, i) => box * Math.floor(i / 20))
    .attr("fill", colorScale);
}
draw("#heatmap1", "linear");
draw("#heatmap2", "quantize");
draw("#heatmap3", "quantile");
draw("#heatmap4", "threshold");
