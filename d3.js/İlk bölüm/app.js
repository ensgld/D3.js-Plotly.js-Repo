/*SVG nedir: Scalable Vector Grapichs: 
XML(metin tabanlı) tabanlı bir grafik formatıdır. Web sayfalarında vektörel grafikler çizmeye yarar 
Bu grafikleri oluştururken şekiller çizgiler,yazılar gibi ögeleri kullanabilirsin.

SVG'nin en güzel özelliği Büyütüldüğünde veya küçültüğünde kalitesi bozulmaz.(Pixelleşme yoktur)


<circle>	Daire çizer
<rect>	Dikdörtgen çizer
<line>	Düz çizgi çizer
<text>	Yazı ekler
<path>	Karmaşık şekiller

Neden SVG kullanıyoruz? 
Çünkü D3.js şekilleri çizmek için canvas yerine SVG kullanır çünkü SVG elemanları DOM içinde ayrı ayrı kontrol edilebilir 
Her şekle ID class animasyon,etkileşim eklemek basittir.Yönetimi daha kolay yani




App.js içerisinde Javascript kodlarımızı yazacağız ve Grafiklerimizi burada oluşturacağız

*/

/*Şimdi burada selection'ları öğreneceğiz
Normalde Javascript ile nasıl seçim yaparız document ile


*/
let pBrowser = document.querySelector("p"); //İlk bulduğu p elementini seçer JS ile Dom selection böyle yapılır ama D3'de biraz daha farklı seçim yapılır
console.log(pBrowser);

let pD3 = d3.select("p"); // İlk bulduğu p elementini seçer D3 ile d3.select("p"); şeklinde seçim yapılır şimdi bu neden böyle çünkü d3 kütüpanesi bize D3 Selection Object döndürür ve içinde özel methodlar vardır .style() .attr() .append() gibi yani daha gelişmiş işlemler yapabilmemizi sağlar
console.log(pD3);

let allPD3 = d3.selectAll("p"); //d3.selectAll("p") yapınca ise hepsini seçer
console.log(allPD3);
/*Şimdi D3 Selection Object dedik ya bunu konsoldan incelediğimiz zaman içinde prototype'ında methodları görebileceğimiz gibi bir de groups ve parent şeklinde property'ler de göreceğiz 

Groups:
Seçilen elementlerin listesi 
Tek element seçersen içinde bir tane olur 
selectAll kullanırsan birden fazla olur(NodeList döner)

Parents: Seçilen elementlerin parentlarını tutar body html falan gibi
*/
//D3 ile seçtiğimiz bir elementin içine .append("") ile yeni elementler ekleyebiliriz.
// const body = d3.select("body").append("p"); //burada return edilirken yeni eklenen element return edilir
const body = d3.select("body");

let p = body.append("p").text("Merhaba Dünya");

//d3.select("body").append("p").text("Merhaba Enes!"); mesela burada p nin içine "Merhaba enes yazar"
d3.select("body").append("p").attr("class", "foo").text("Merhaba Enes!");
//burada attr("class","foo") yerine .classed("foo",true) yapmak daha iyi çünkü birden fazla class eklemek istersek öncekini silmesin diye falan
d3.select("body")
  .append("p")
  .classed("foo", true)
  .classed("bar", true)
  .style("color", "blue")
  .text("Merhaba Enes!");

/*Bazen de okunabilirlik açısından böyle yapmak da fayda vardır

let body = d3.select("body"); 
let p = body.append("p");
p.text("Merhaba Enes!"); */
console.log(body);

/*
Data Join(Veri Bağlama):
D3 açısından veri metin ve sayılardır. Bizim bu verileri görselleştirmemiz gerekir
D3 bu noktada veri ile görseli birbirine bağlar.Bu sürece de joining data (veri bağlama) denir.

*/
const data = [5, 10, 15, 20, 25, 30, 35]; //bu şekilde bir data arrayi oluşturup

const el = d3.selectAll("li").data(data); //seçtiğimiz li tag'lerine data olarak ekleyebiliriz bu li elementlerinin __data__ properyt'si datadaki değerler ile doldurulmuştur
console.log(el);
//Şimdi bunu .data(data) ile yaptık ama mesela elemanlar 1'e 1 eşleşmezse sorun çıkar: Mesela daha fazla veri varsa veya daha fazla element varsa
//İşte bu durumda enter ve exit kavramları devreye giriyor.
//Enter Selection: .data() çağrısından sonra selection içinde enter diye yeni bir property çıkar. Enter-> henüz DOM'da karşılığı olmayan verilerin listesi. Yani veriye karşılık gelecek element yoksa,D3 onları virtual node (sanal düğüm) olarak tutar.

//Enter Selection kullanımı
// d3.select("ul")
//   .selectAll("li")
//   .data(data)
//   .join("li")
//   .text((d) => d);

/*şimdi burada data arrayinde 7 tane veri var html de ise 5 tane li tag'i var şimdi ilk 5'ini atıyor son 2'yi ise enter'da virtual node olarak tutuyor burada yaptığımız şey o son 2 tanesi için de dinamik şekilde li tagi ekleyip onların da data property'sini doldurmak


burada ul seçilmeli önce çünkü eğer seçilmezse parent selection html olur .join() yeni elementleri parent'a ekler yani yanlışlıkla html içine eklenir


.join() sonrası → selection artık hem eski hem yeni elementleri kapsar
Dolayısıyla .text() gibi transformation method’lar hepsini etkiler
Data bağlama sayesinde .text(d => d) gibi fonksiyonlarla her elemana kendi datasını yazdırabilirsin
*/

/*
Exit Selection:Fazlalık elemanların Silinmesi
Element var ama karşılık gelecek veri yoksa, fazlalık olan elementleri kaldırmamız gerekir
Bunu da aynı enter gibi kullanırız 
d3.select("ul")
.selectAll("li")
.data(data)
.join("li")
.text(d=>d); şeklinde buradaki join fazla olan li taglerini siler

 */

/* Şimdi burada biz Enter Selection Update Selection ve Exit Selection'ın ne olduğunu nasıl kullanıldığını öğrendik biz bunları özelleştirebiliriz aynı zamanda */
d3.select("ul")
  .selectAll("li")
  .data(data)
  .join(
    (enter) => {
      enter
        .append("li")
        .style("color", "purple")
        .text((d) => d);
    }, //enter selection var olan veriye yeni tag'ler ekler
    (update) => {
      update.style("color", "green").text((d) => d);
    }, //var olan elemanlar
    (exit) => {
      exit.remove();
    } //Veri yoksa tag'leri siler
  ); //tam kontrol sağlanır animasyon falan eklenebilir data değiştikçe DOM'u optimize bir şekilde güncellersin

/* 
  Veri Çekme(Requests)
  Üç yaygın kaynak vardır:
  1.JS içinde hard-coded 
  2.Harici Dosyalar(Json,CSV) en yaygın popüler
  3.API'ler dış kaynaklardan HTTP ile alınan data
  
  Bunları yapmak için D3-Fetch kütüphanesini kullanırız. D3'nin içinde varsayılan olarak gelir.Aslında Javascript'in fetch fonksiyonunu kullanır ama daha kolay bir API sunar.
  JSON,CSV gigi dosyaları direkt parse eder-> ekstra bir işlem yapmamıza gerek kalmaz
  */
async function getData() {
  // const data = await d3.json("data.json");
  //burada parse eilen json'ı data parametresi ile tutuyoruz

  const data = await d3.csv("TEST-4.csv");

  console.log(data);
}
getData();
