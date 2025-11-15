import { Injectable } from '@angular/core';
import { Chocolate } from '../models/chocolate.model';

@Injectable({
  providedIn: 'root'
})
export class ChocolateService {

  chocolates = [
    {
      id: 1,
      title: 'Divine Dark Chocolate Bar',
      price: 280,
      image: 'assets/images/divine dark.jpg',
      description: 'Indulge in the sublime richness of the Divine Dark Chocolate Bar. Crafted from expertly sourced cacao beans, this bar delivers a profoundly intense, yet surprisingly smooth, dark chocolate experience',
      category: 'Dark'
    },
    {
      id: 2,
      title: 'Almond Crisp Milk Chocolate',
      price: 180,
      image: 'assets/images/almon crisp.jpg',
      description: 'Enjoy the ultimate combination of creamy milk chocolate infused with almond pieces. Its a sweet, crunchy, and richly textured treat.',
      category: 'Milk'
    },
    {
      id: 3,
      title: 'Buko Pandan Glacier White',
      price: 185,
      image: 'assets/images/buko pandan.jpg',
      description: 'Indulge in the flavor of the classic Filipino dessert, re-imagined. This creamy white chocolate bar is infused with the refreshing, sweet essence of young coconut and the aromatic notes of pandan.',
      category: 'White'
    },
    {
      id: 4,
      title: 'Tokyo Matcha Dark Crunch',
      price: 300,
      image: 'assets/images/tokyo matcha.jpg',
      description: 'Experience the perfect harmony of flavor and texture. This intense dark chocolate bar is beautifully layered or infused with the vibrant, earthy complexity of authentic Japanese matcha.',
      category: 'Dark'
    },
    {
      id: 5,
      title: 'Swiss Milky Avalanche Bar',
      price: 195,
      image: 'assets/images/swiss avalanche.jpg',
      description: 'Experience the exquisite smoothness of authentic Swiss milk chocolate enveloping a cascade of creamy white chocolate. This chocolate delivers a rich, milky flavor and a delicate, satisfying avalanche of textures.',
      category: 'Milk'
    },
    {
      id: 6,
      title: 'Tokyo Strawberry Snow Bar',
      price: 280,
      image: 'assets/images/tokyo strawberry.jpg',
      description: 'This bar captures the essence of a Japanese winter. It features velvety white chocolate infused with the bright, slightly tart flavor of fresh strawberries. The finish is a delicate, powdery, "snow-like" texture, perhaps using freeze-dried strawberry powder or a light wafer crisp delivering a sophisticated and sweetly refreshing bite.',
      category: 'White'
    },
    {
      id: 7,
      title: 'Salted Almond Extra Dark Chocolate',
      price: 280,
      image: 'assets/images/salted almond.jpg',
      description: 'Indulge in the bold flavor of extra dark cacao, offering a deep, lingering bitterness. This rich base is generously loaded with whole, perfectly roasted almonds for an incredible crunch.',
      category: 'Dark'
    },
    {
      id: 8,
      title: 'Italian Hazelnut Latte Cream',
      price: 250,
      image: 'assets/images/italian hazelnut.jpg',
      description: 'Indulge in the velvety smoothness of fine Italian chocolate, enrobing a decadent, whipped latte cream center. This creamy filling is generously studded with crunchy, aromatic Piedmont hazelnuts, offering a perfect blend of espresso and nutty sweetness.',
      category: 'Milk'
    },
     {
      id: 9,
      title: 'Belgian Vanilla Latte White',
      price: 260,
      image: 'assets/images/belgian vanilla.jpg',
      description: 'Indulge in the velvety smoothness of genuine Belgian White Chocolate infused with the aromatic richness of a perfect vanilla latte. This bar melts exquisitely on the tongue, delivering the comforting, sweet notes of pure vanilla alongside a subtle, creamy coffee essence for a sophisticated, dessert-like treat',
      category: 'White'
    },
     {
      id: 10,
      title: 'Mexico Chili Cacao Fire',
      price: 280,
      image: 'assets/images/mexican chili.jpg',
      description: 'This bar revives the thrilling tradition of Aztec cacao. Deep, earthy dark cacao provides a robust, bittersweet foundation. It is subtly infused with the aromatic warmth of Mexican chili, delivering a slow, pleasant burn that builds to a captivating finish, perfectly balancing the chocolate’s richness with a spicy kick.',
      category: 'Dark'
    },
     {
      id: 11,
      title: 'Korean Banana Milk Classic',
      price: 180,
      image: 'assets/images/korean banana.jpg',
      description: 'It is a homage to the classic, sweet, and creamy taste of Korean Banana Milk. It features a layer of smooth milk chocolate blended with a distinct, sweet banana flavor, the exact taste of the famous Binggrae drink.',
      category: 'Milk'
    },
     {
      id: 12,
      title: 'Canadian Maple Snow Cream',
      price: 240,
      image: 'assets/images/canadian maple.jpg',
      description: 'Indulge in the creamy dream of a Canadian winter. This luscious white chocolate bar is infused with the unmistakable, rich sweetness of pure Canadian maple syrup. Each bite melts like freshly fallen snow, delivering a comforting, buttery maple flavor with subtle notes of cream, a truly unique and delightful treat.',
      category: 'White'
    },
     {
      id: 13,
      title: 'Swiss Alpine 80% Bitter Block',
      price: 250,
      image: 'assets/images/swiss apline 80.jpg',
      description: 'Crafted in the spirit of the Swiss Alps, this 80% Cacao block is designed for the discerning dark chocolate purist. Its deep, powerful, and nuanced flavor profile features rich notes of roasted coffee, dried fruit, and earth, culminating in a satisfyingly long bitter finish.',
      category: 'Dark'
    },
     {
      id: 14,
      title: 'Texas Caramel Crunch Rodeo',
      price: 220,
      image: 'assets/images/texas rodeo.jpg',
      description: 'It is a wild ride of flavor, starting with a thick layer of rich American-style milk chocolate. The chocolate is drizzled with golden caramel, accompanied by a massive crunchy toffee, and nuts for that authentic, satisfying “rodeo” snap. ',
      category: 'Milk'
    },
     {
      id: 15,
      title: 'Manila Macapuno Melt',
      price: 180,
      image: 'assets/images/manila macapuno.jpg',
      description: 'Indulge in the rich, creamy flavor of the tropics. This luscious white chocolate bar is generously studded with strands of sweet macapuno.',
      category: 'White'
    },
     {
      id: 16,
      title: 'Luna Noir',
      price: 270,
      image: 'assets/images/luna noir.jpg',
      description: 'Luna Noir is an ultimate expression of dark chocolate elegance. Created for an exceptionally smooth, near velvet texture, this bar features a rich and profound cacao. Named for the “Black Moon”, it promises a deep, luxurious, and mysterious melt that is both intense and deeply satisfying.',
      category: 'Dark'
    },
     {
      id: 17,
      title: 'Bicol Pili Milk Crunch',
      price: 190,
      image: 'assets/images/bicol pili.jpg',
      description: 'This artisanal bar celebrates the Bicol region by blending rich, slightly fruity milk chocolate with pili nuts. It offers a sophisticated, yet distinctly local sweet and nutty flavor profile.',
      category: 'Milk'
    },
     {
      id: 18,
      title: 'Alon Blanco',
      price: 250,
      image: 'assets/images/alon blanco.jpg',
      description: 'Alon Blanco is the epitome of white chocolate perfection. Crafted from the finest pure cocoa butter, this bar delivers an unparalleled velvety smooth melt and rich, comforting notes of vanilla and sweet cream. Its minimalist design reflects the purity of its flavor, a simple, elegant white wave of indulgence.',
      category: 'White'
    },
     {
      id: 19,
      title: 'Canadian Maple Twilight Dark',
      price: 250,
      image: 'assets/images/canadian maple.jpg',
      description: 'Indulge in the rich flavors of Canadian dusk. This intense dark chocolate bar is blended with pure, deep Canadian maple syrup, including the cacao, with a warm, complex sweetness and hints of vanilla.',
      category: 'Dark'
    },
     {
      id: 20,
      title: 'British Toffee Butter Melt',
      price: 180,
      image: 'assets/images/british toffe.jpg',
      description: 'This chocolate bar delivers the authentic taste of British sweets. It features a thick coat of creamy milk chocolate surrounding a core of rich, buttery toffee',
      category: 'Milk'
    },
     {
      id: 21,
      title: 'Italian Tiramisu White Block',
      price: 290,
      image: 'assets/images/italian tiramisu.jpg',
      description: 'This luxurious bar captures the essence of classic Italian Tiramisu. It features rich white chocolate blended with creamy mascarpone notes and a robust coffee essence.',
      category: 'White'
    },
     {
      id: 22,
      title: 'Seoul Black Sesame Stone Bar',
      price: 250,
      image: 'assets/images/seoul black.jpg',
      description: 'It is a fusion of classic cacao bitterness with the sophisticated, nutty warmth of toasted black sesame. Generously mixed with black sesame seeds, the stone bar delivers a rustic, robust structure that perfectly complements the smooth, dark melt. It is an exotic, subtly savory, and utterly addictive treat.',
      category: 'Dark'
    },
     {
      id: 23,
      title: 'French Crème Brûlée Core Bar',
      price: 280,
      image: 'assets/images/french creme.jpg',
      description: 'Experience the exquisite contrast of rich European milk chocolate enveloping a smooth, vanilla-infused crème brûlée core.',
      category: 'Milk'
    },
     {
      id: 24,
      title: 'Korean Sweet Yogurt White Bite',
      price: 175,
      image: 'assets/images/korean sweet yogurt.jpg',
      description: 'This unique bar captures the beloved, tangy flavor of Korean sweet yogurt drink in a creamy format. Smooth white chocolate is infused with a refreshing, sweet-and-sour yogurt essence, delivering a bright, clean flavor.',
      category: 'White'
    },
     {
      id: 25,
      title: 'Bangkok Thai Pepper Kakao',
      price: 280,
      image: 'assets/images/bangkok thai.jpg',
      description: 'This bar captures the vibrant culinary energy of Bangkok. It is expertly infused with the subtle, aromatic warmth of Thai peppers, delivering an initial, powerful bitterness that gives way to a thrilling, lingering heat.',
      category: 'Dark'
    },
     {
      id: 26,
      title: 'Canadian Rocky Road Milk Bite',
      price: 190,
      image: 'assets/images/canadian rocky.jpg',
      description: 'Indulge in the rich, creamy flavor of authentic Canadian milk chocolate, known for its extra smooth texture. It is packed with pillowy mini-marshmallows and crunchy roasted nuts.',
      category: 'Milk'
    },
    {
      id: 27,
      title: 'Hokkaido Cream Snowflake Bar',
      price: 320,
      image: 'assets/images/hokkaido cream.jpg',
      description: 'ndulge in the pristine sweetness of Hokkaido. This bar is made with extra-rich white chocolate crafted from the regions famous creamy dairy, delivering an exceptionally smooth, milky flavor. The "Snowflake" element features tiny, delicate, airy crisps or a light dust of powdered sugar, giving the bar a refined, melt-away texture and a pure, comforting finish.',
      category: 'White'
    },
    {
      id: 28,
      title: 'London Earl Grey Dark Shard',
      price: 290,
      image: 'assets/images/london earl grey.jpg',
      description: 'An elegant union of classic British tradition and gourmet chocolate. This rich dark chocolate is exquisitely infused with the bright, fragrant oil of bergamot and fine Earl Grey tea leaves. ',
      category: 'Dark'
    },
     {
      id: 29,
      title: 'Japanese Sakura Milk Truffle',
      price: 300,
      image: 'assets/images/japanese sakura.jpg',
      description: 'Experience the beauty of the cherry blossom season. This bar features smooth, creamy milk chocolate embracing a velvety sakura-infused truffle core.',
      category: 'Milk'
    },
      {
      id: 30,
      title: 'Swiss White Almond Alpine',
      price: 245,
      image: 'assets/images/swiss almond alpine.jpg',
      description: 'Experience the exquisite combination of flavors from Switzerland. This bar features velvety smooth Swiss white chocolate that melts beautifully, generously studded with finely chopped, perfectly roasted whole almonds.',
      category: 'White'
    },

  ];

   getChocolates(): Chocolate[] {
    return this.chocolates;
  }
  getChocolateById(id: number) {
    return this.getChocolates().find(c => c.id === id)!;
  }
}
