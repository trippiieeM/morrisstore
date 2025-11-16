import type { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'The Minimalist Chair',
    description: 'A perfect blend of comfort and style, this chair is a modern classic.',
    longDescription: 'Crafted from solid oak with a hand-woven seat, the Minimalist Chair offers both durability and elegance. Its ergonomic design ensures comfort for hours, making it ideal for dining rooms, offices, or as a statement piece in your living area. The natural wood finish complements any decor style.',
    price: 189.99,
    image: 'https://picsum.photos/seed/morris1/600/600',
    rating: 4.5,
    reviews: [
      { id: 'r1', author: 'Jane D.', rating: 5, text: 'Absolutely beautiful chair. It\'s surprisingly comfortable and looks amazing in my study.', date: '2023-05-12' },
      { id: 'r2', author: 'John S.', rating: 4, text: 'Great quality for the price. The wood finish is a bit lighter than I expected, but still very nice.', date: '2023-04-28' },
    ],
  },
  {
    id: '2',
    name: 'Aura Desk Lamp',
    description: 'Illuminate your workspace with this sleek, adjustable LED lamp.',
    longDescription: 'The Aura Desk Lamp features a minimalist aluminum body and a powerful, yet energy-efficient LED light source. With three color temperatures and five brightness levels, you can customize the lighting to your exact needs. The built-in USB port also allows you to charge your devices conveniently.',
    price: 79.50,
    image: 'https://picsum.photos/seed/morris2/600/600',
    rating: 4.8,
    reviews: [
      { id: 'r3', author: 'Emily R.', rating: 5, text: 'The perfect desk lamp! The adjustable light is great for late-night work sessions.', date: '2023-06-01' },
      { id: 'r4', author: 'Michael B.', rating: 5, text: 'Sleek design and very functional. The USB port is a game-changer.', date: '2023-05-20' },
    ],
  },
  {
    id: '3',
    name: 'Terra Coffee Mugs',
    description: 'Enjoy your favorite brew in these handcrafted ceramic mugs.',
    longDescription: 'This set of four Terra Coffee Mugs is inspired by the natural colors of the earth. Each mug is handcrafted by artisans, making every piece unique. They are microwave and dishwasher safe, combining beautiful design with everyday practicality.',
    price: 45.00,
    image: 'https://picsum.photos/seed/morris3/600/600',
    rating: 4.9,
    reviews: [
      { id: 'r5', author: 'Sarah L.', rating: 5, text: 'These mugs are gorgeous and have a wonderful, handmade feel to them.', date: '2023-06-10' },
    ],
  },
  {
    id: '4',
    name: 'CozyCloud Throw',
    description: 'Wrap yourself in the ultimate comfort with our plush throw blanket.',
    longDescription: 'Made from premium, hypoallergenic microfiber, the CozyCloud Throw is incredibly soft and warm. It\'s lightweight yet provides substantial warmth, making it perfect for cuddling on the couch or as an extra layer on your bed. Available in several modern colors.',
    price: 65.00,
    image: 'https://picsum.photos/seed/morris4/600/600',
    rating: 4.7,
    reviews: [
      { id: 'r6', author: 'David C.', rating: 5, text: 'Living up to its name, it feels like being wrapped in a cloud. My new favorite blanket.', date: '2023-03-15' },
      { id: 'r7', author: 'Jessica P.', rating: 4, text: 'Very soft, but it sheds a little bit at first. After a wash, it was perfect.', date: '2023-03-10' },
    ],
  },
  {
    id: '5',
    name: 'Verdure Smart Planter',
    description: 'Grow plants effortlessly with this self-watering indoor planter.',
    longDescription: 'The Verdure Smart Planter takes the guesswork out of plant care. Its sub-irrigation system ensures your plants get the right amount of water, while the integrated full-spectrum LED grow light mimics sunlight. Perfect for herbs, flowers, or small vegetables, even in low-light spaces.',
    price: 99.99,
    image: 'https://picsum.photos/seed/morris5/600/600',
    rating: 4.6,
    reviews: [
        { id: 'r8', author: 'Chris G.', rating: 5, text: 'My basil has never been happier! This thing is amazing for apartment gardening.', date: '2023-06-05' }
    ],
  },
  {
    id: '6',
    name: 'RetroSound Speaker',
    description: 'Vintage style meets modern audio technology in this Bluetooth speaker.',
    longDescription: 'Don\'t let the retro design fool you. The RetroSound Speaker packs a punch with rich bass and crystal-clear highs. Connects easily via Bluetooth 5.0 and offers up to 12 hours of playtime on a single charge. The genuine wood veneer and fabric grille make it a stylish addition to any room.',
    price: 125.00,
    image: 'https://picsum.photos/seed/morris6/600/600',
    rating: 4.8,
    reviews: [
        { id: 'r9', author: 'Alex T.', rating: 5, text: 'Looks as good as it sounds. An absolute centerpiece.', date: '2023-04-18' }
    ],
  },
  {
    id: '7',
    name: 'Comfortype Keyboard',
    description: 'An ergonomic split keyboard for maximum typing comfort.',
    longDescription: 'Say goodbye to wrist strain with the Comfortype Keyboard. Its split, curved design promotes a more natural hand and wrist posture. The cushioned palm rest provides support, and the quiet, tactile keys make for a satisfying typing experience. Fully customizable with programmable keys.',
    price: 159.00,
    image: 'https://picsum.photos/seed/morris7/600/600',
    rating: 4.9,
    reviews: [
        { id: 'r10', author: 'Sam K.', rating: 5, text: 'I was hesitant about the split design, but my wrist pain is gone. I can\'t go back to a regular keyboard.', date: '2023-05-25' }
    ],
  },
  {
    id: '8',
    name: 'Nomad Backpack',
    description: 'The ultimate backpack for work, travel, and everything in between.',
    longDescription: 'The Nomad Backpack is designed for the modern adventurer. Made from water-resistant, recycled materials, it features a padded laptop sleeve, multiple organizational pockets, and a hidden security pocket. The ergonomic shoulder straps ensure comfort even when fully packed.',
    price: 110.00,
    image: 'https://picsum.photos/seed/morris8/600/600',
    rating: 4.7,
    reviews: [
        { id: 'r11', author: 'Olivia W.', rating: 5, text: 'The perfect size with so many thoughtful pockets. My go-to bag for everything.', date: '2023-06-08' }
    ],
  },
];
