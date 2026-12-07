/* ===================================================
   HANDMADE MARKETPLACE — Application Logic
   =================================================== */

// ===== DATA: Products =====
const productsData = [
  {
    id: 1,
    name: 'Terracotta Moon Vase',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Pottery',
    price: 68,
    originalPrice: null,
    rating: 4.9,
    reviews: 124,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'A hand-thrown terracotta vase with a crescent moon texture, finished in a warm earthy glaze. Each piece is unique, shaped on the wheel and carved by hand. Perfect for dried flowers or as a standalone sculptural piece.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0001',
    stock: 12,
    images: ['images/cat_pottery.jpg', 'images/pdp_01_b.jpg'],
    details: {
      materials: 'Terracotta with an earthy glaze',
      process: 'Thrown on the wheel, then carved by hand with a crescent moon texture'
    }
  },
  {
    id: 2,
    name: 'Gold Crescent Necklace',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Jewelry',
    price: 45,
    originalPrice: 60,
    rating: 4.8,
    reviews: 89,
    image: 'images/cat_jewelry.jpg',
    badge: 'Bestseller',
    description: 'Delicate hand-hammered gold-filled crescent pendant on a fine chain. Inspired by moonlit evenings and celestial beauty. Each crescent is individually hammered, making every necklace one of a kind.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0002',
    stock: 8,
    images: ['images/cat_jewelry.jpg', 'images/pdp_02_b.jpg'],
    details: {
      materials: 'Gold-filled pendant and fine chain',
      process: 'Each crescent is individually hand-hammered'
    }
  },
  {
    id: 3,
    name: 'Macramé Wall Hanging',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Home Decor',
    price: 89,
    originalPrice: null,
    rating: 5.0,
    reviews: 67,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Large-scale macramé wall hanging crafted from natural cotton rope. Features intricate knot patterns and flowing fringe. A stunning statement piece that brings warmth and texture to any space.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0003',
    stock: 6,
    images: ['images/cat_homedecor.jpg', 'images/pdp_03_b.jpg'],
    details: {
      materials: 'Natural cotton rope',
      process: 'Hand-knotted macramé with intricate knot patterns and flowing fringe'
    }
  },
  {
    id: 4,
    name: 'Botanical Art Print Set',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Art & Prints',
    price: 35,
    originalPrice: null,
    rating: 4.7,
    reviews: 156,
    image: 'images/cat_art.jpg',
    badge: 'Handmade',
    description: 'A set of three hand-illustrated botanical prints on textured cotton paper. Featuring ferns, wildflowers, and eucalyptus branches in soft earth tones. Printed with archival inks.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0004',
    stock: 25,
    images: ['images/cat_art.jpg', 'images/pdp_04_b.jpg'],
    details: {
      materials: 'Textured cotton paper, archival inks',
      process: 'Hand-illustrated botanical prints (set of three)'
    }
  },
  {
    id: 5,
    name: 'Hand-Knit Patchwork Cardigan',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Clothing',
    price: 128,
    originalPrice: 165,
    rating: 4.9,
    reviews: 43,
    image: 'images/cat_clothing.jpg',
    badge: 'Limited',
    description: 'Chunky hand-knit cardigan in a warm patchwork design. Made from 100% natural wool in cream, terracotta, and olive tones. Each cardigan takes over 40 hours to create by hand.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0005',
    stock: 3,
    images: ['images/cat_clothing.jpg', 'images/pdp_05_b.jpg'],
    details: {
      materials: '100% natural wool in cream, terracotta and olive tones',
      process: 'Hand-knit in a patchwork design; over 40 hours of work per cardigan'
    }
  },
  {
    id: 6,
    name: 'Speckled Ceramic Mug Set',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Pottery',
    price: 42,
    originalPrice: null,
    rating: 4.6,
    reviews: 201,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'Set of two hand-thrown stoneware mugs with a beautiful speckled glaze. Microwave and dishwasher safe. The perfect companion for your morning ritual.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0006',
    stock: 15,
    images: ['images/cat_pottery.jpg', 'images/pdp_06_b.jpg'],
    details: {
      materials: 'Stoneware with a speckled glaze',
      process: 'Hand-thrown (set of two mugs)',
      care: 'Microwave and dishwasher safe'
    }
  },
  {
    id: 7,
    name: 'Turquoise Beaded Bracelet',
    creator: 'Amara Jewels',
    sellerId: 'seller_002',
    category: 'Jewelry',
    price: 28,
    originalPrice: null,
    rating: 4.5,
    reviews: 112,
    image: 'images/cat_jewelry.jpg',
    badge: 'Handmade',
    description: 'Hand-strung natural turquoise and gold bead bracelet. Each turquoise bead is unique in color and pattern. Finished with a handmade gold clasp.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0007',
    stock: 20,
    images: ['images/cat_jewelry.jpg', 'images/pdp_07_b.jpg'],
    details: {
      materials: 'Natural turquoise and gold beads, handmade gold clasp',
      process: 'Hand-strung; each turquoise bead is unique in color and pattern'
    }
  },
  {
    id: 8,
    name: 'Dried Flower Arrangement',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Home Decor',
    price: 55,
    originalPrice: 72,
    rating: 4.8,
    reviews: 78,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Curated dried flower arrangement in a handmade ceramic vessel. Features lavender, eucalyptus, bunny tails, and dried grasses. Lasts for years with minimal care.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0008',
    stock: 9,
    images: ['images/cat_homedecor.jpg', 'images/pdp_08_b.jpg'],
    details: {
      materials: 'Lavender, eucalyptus, bunny tails and dried grasses in a handmade ceramic vessel',
      process: 'Curated and arranged by hand'
    }
  },
  {
    id: 9,
    name: 'Block Print Art Collection',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Art & Prints',
    price: 52,
    originalPrice: null,
    rating: 4.9,
    reviews: 64,
    image: 'images/cat_art.jpg',
    badge: 'Handmade',
    description: 'A collection of four hand-carved and hand-pressed block prints. Featuring abstract botanical motifs in olive, terracotta, and charcoal. Printed on handmade paper.',
    isNew: true,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0009',
    stock: 14,
    images: ['images/cat_art.jpg', 'images/pdp_09_b.jpg'],
    details: {
      materials: 'Handmade paper; olive, terracotta and charcoal inks',
      process: 'Hand-carved and hand-pressed block prints (collection of four)'
    }
  },
  {
    id: 10,
    name: 'Hand-Dyed Indigo Scarf',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Clothing',
    price: 65,
    originalPrice: null,
    rating: 4.7,
    reviews: 91,
    image: 'images/cat_clothing.jpg',
    badge: 'Handmade',
    description: 'Linen scarf hand-dyed with natural indigo using traditional shibori techniques. Every fold and tie creates a unique pattern. Soft, lightweight, and naturally antibacterial.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0010',
    stock: 11,
    images: ['images/cat_clothing.jpg', 'images/pdp_10_b.jpg'],
    details: {
      materials: 'Linen, natural indigo dye',
      process: 'Hand-dyed with natural indigo using traditional shibori techniques'
    }
  },
  {
    id: 11,
    name: 'Woven Market Tote',
    creator: 'Woven by Sarah',
    sellerId: 'seller_003',
    category: 'Bags',
    price: 78,
    originalPrice: null,
    rating: 4.8,
    reviews: 55,
    image: 'images/cat_homedecor.jpg',
    badge: 'Handmade',
    description: 'Handwoven market tote made from sustainably sourced jute and cotton. Features a classic stripe pattern in natural and indigo. Sturdy enough for everyday use.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0011',
    stock: 7,
    images: ['images/cat_clothing.jpg', 'images/pdp_11_b.jpg'],
    details: {
      materials: 'Sustainably sourced jute and cotton',
      process: 'Handwoven in a classic stripe pattern'
    }
  },
  {
    id: 12,
    name: 'Beeswax Taper Candles',
    creator: 'Elena Pottery',
    sellerId: 'seller_001',
    category: 'Candles',
    price: 24,
    originalPrice: null,
    rating: 4.6,
    reviews: 189,
    image: 'images/cat_pottery.jpg',
    badge: 'Handmade',
    description: 'Set of four hand-dipped pure beeswax taper candles. Naturally honey-scented with a warm golden glow. Made with 100% pure beeswax from local apiaries.',
    isNew: false,
    // --- Product page fields (sample inventory; extend per product as real data becomes available) ---
    sku: 'PC-0012',
    stock: 30,
    images: ['images/cat_pottery.jpg', 'images/pdp_12_b.jpg'],
    details: {
      materials: '100% pure beeswax',
      process: 'Hand-dipped (set of four tapers)'
    }
  },
  // ===== Crochet & Sculpture catalogues (ids 13-40) =====
  // Prices, stock, ratings, review counts and seller assignments are SAMPLE values for demonstration only.
  // Descriptions describe only what is visible in the product photos.
  {
    id: 13,
    name: 'Crochet Checkerboard Vest',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 78,
    originalPrice: null,
    rating: 4.8,
    reviews: 64,
    image: 'images/products/crochet/product-001/checkerboard-vest-1.jpg',
    imageFocus: 'center 30%',
    badge: 'Handmade',
    description: 'A crocheted V-neck vest worked in a bold black-and-cream checkerboard pattern, shown layered over a white top.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0013',
    stock: 6,
    images: ['images/products/crochet/product-001/checkerboard-vest-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 14,
    name: 'Crochet Granny Square Vest',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 85,
    originalPrice: null,
    rating: 4.7,
    reviews: 41,
    image: 'images/products/crochet/product-002/granny-square-vest-1.jpg',
    imageFocus: 'center 35%',
    badge: 'Handmade',
    description: 'A crocheted vest assembled from granny-square motifs in brown, cream and white, shown layered over a collared shirt.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0014',
    stock: 4,
    images: ['images/products/crochet/product-002/granny-square-vest-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 15,
    name: 'Crochet Water Bottle Holder',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 24,
    originalPrice: 29,
    rating: 4.6,
    reviews: 132,
    image: 'images/products/crochet/product-003/water-bottle-holder-1.jpg',
    badge: 'Handmade',
    description: 'Crocheted water bottle holders with a long strap for carrying over the shoulder. Shown in open-weave red, black, white and tan styles, plus a colour-block version with small bow details.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0015',
    stock: 25,
    images: ['images/products/crochet/product-003/water-bottle-holder-1.jpg', 'images/products/crochet/product-003/water-bottle-holder-2.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 16,
    name: 'Crochet Bonnet',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 32,
    originalPrice: null,
    rating: 4.9,
    reviews: 77,
    image: 'images/products/crochet/product-004/bonnet-1.jpg',
    imageFocus: 'center 40%',
    badge: 'Handmade',
    description: 'A crocheted triangular headscarf-style bonnet in cream with an open mesh pattern and small pink flowers along the edges.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0016',
    stock: 10,
    images: ['images/products/crochet/product-004/bonnet-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 17,
    name: 'Crochet Spiderweb Shawl',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 58,
    originalPrice: 72,
    rating: 4.5,
    reviews: 38,
    image: 'images/products/crochet/product-005/spiderweb-shawl-1.jpg',
    badge: 'Handmade',
    description: 'A crocheted shawl worked in an intricate spiderweb lace pattern, shown in both black and white.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0017',
    stock: 5,
    images: ['images/products/crochet/product-005/spiderweb-shawl-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 18,
    name: 'Crochet Flower Earrings',
    creator: '',
    sellerId: 'seller_002',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 18,
    originalPrice: null,
    rating: 4.8,
    reviews: 156,
    image: 'images/products/crochet/product-006/flower-earrings-1.jpg',
    badge: 'Handmade',
    description: 'Crocheted flower earrings in soft pink and deep brown, each finished with a small dome-shaped drop with metallic beads.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0018',
    stock: 30,
    images: ['images/products/crochet/product-006/flower-earrings-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 19,
    name: 'Crochet Flower Bracelet',
    creator: '',
    sellerId: 'seller_002',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 16,
    originalPrice: null,
    rating: 4.7,
    reviews: 98,
    image: 'images/products/crochet/product-007/flower-bracelet-1.jpg',
    imageFocus: 'center 45%',
    badge: 'Handmade',
    description: 'A delicate crocheted bracelet with tiny red berry details and green leaves, shown worn on the wrist.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0019',
    stock: 28,
    images: ['images/products/crochet/product-007/flower-bracelet-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 20,
    name: 'Crochet Sun Hat',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 46,
    originalPrice: null,
    rating: 4.9,
    reviews: 112,
    image: 'images/products/crochet/product-008/sun-hat-1.jpg',
    badge: 'Handmade',
    description: 'A wide-brimmed crocheted hat in sunny yellow with a red band and a tie at the chin.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0020',
    stock: 9,
    images: ['images/products/crochet/product-008/sun-hat-1.jpg', 'images/products/crochet/product-008/sun-hat-2.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 21,
    name: 'Crochet Headphone Band Cover',
    creator: '',
    sellerId: 'seller_001',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 22,
    originalPrice: null,
    rating: 4.6,
    reviews: 47,
    image: 'images/products/crochet/product-009/headphone-band-cover-1.jpg',
    badge: 'Handmade',
    description: 'A crocheted red band cover that sits over the top of headphones, decorated with a white cross patch and small brown antler shapes.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0021',
    stock: 14,
    images: ['images/products/crochet/product-009/headphone-band-cover-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 22,
    name: 'Crochet Vinyl Coasters and Tray',
    creator: '',
    sellerId: 'seller_001',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 28,
    originalPrice: 34,
    rating: 4.8,
    reviews: 83,
    image: 'images/products/crochet/product-010/vinyl-coasters-tray-1.jpg',
    badge: 'Handmade',
    description: 'Six round crocheted coasters styled like vinyl records, each with a different coloured label, shown with a cream crocheted square tray with a small black arm detail.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0022',
    stock: 15,
    images: ['images/products/crochet/product-010/vinyl-coasters-tray-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 23,
    name: 'Crochet Vinyl Record Keychains',
    creator: '',
    sellerId: 'seller_002',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 9,
    originalPrice: null,
    rating: 4.7,
    reviews: 205,
    image: 'images/products/crochet/product-011/vinyl-keychains-1.jpg',
    badge: 'Handmade',
    description: 'Round crocheted keychains styled like small vinyl records, in black with colourful centres, on metal key rings with music-note charms.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0023',
    stock: 60,
    images: ['images/products/crochet/product-011/vinyl-keychains-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 24,
    name: 'Crochet Amigurumi Cats',
    creator: '',
    sellerId: 'seller_001',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 26,
    originalPrice: null,
    rating: 4.9,
    reviews: 174,
    image: 'images/products/crochet/product-012/amigurumi-cats-1.jpg',
    imageFocus: 'center 40%',
    badge: 'Handmade',
    description: 'Crocheted amigurumi cat figures sitting with their tails raised, shown in calico and grey tabby colouring.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0024',
    stock: 12,
    images: ['images/products/crochet/product-012/amigurumi-cats-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 25,
    name: 'Crochet Bucket Hats',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 38,
    originalPrice: null,
    rating: 4.7,
    reviews: 69,
    image: 'images/products/crochet/product-013/bucket-hats-1.jpg',
    badge: 'Handmade',
    description: 'Crocheted bucket hats in checkerboard, striped and solid colourways, including lilac and yellow, teal, mustard and pink, green and white, and pale blue stripes.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0025',
    stock: 18,
    images: ['images/products/crochet/product-013/bucket-hats-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 26,
    name: 'Crochet Beanies',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 30,
    originalPrice: 36,
    rating: 4.8,
    reviews: 91,
    image: 'images/products/crochet/product-014/beanies-1.jpg',
    badge: 'Handmade',
    description: 'Ribbed crocheted beanies in bold multi-colour stripes, in combinations of orange, blue, pink, yellow, red and brown.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0026',
    stock: 22,
    images: ['images/products/crochet/product-014/beanies-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 27,
    name: 'Crochet Balaclava Masks',
    creator: '',
    sellerId: 'seller_003',
    category: 'Crochet',
    categoryId: 'crochet',
    price: 34,
    originalPrice: null,
    rating: 4.4,
    reviews: 29,
    image: 'images/products/crochet/product-015/balaclava-masks-1.jpg',
    badge: 'Handmade',
    description: 'Crocheted balaclava-style face masks in olive green, each with a contrasting coloured eye band in purple, red, blue or orange.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0027',
    stock: 8,
    images: ['images/products/crochet/product-015/balaclava-masks-1.jpg'],
    details: {
      process: 'Crocheted by hand'
    }
  },
  {
    id: 28,
    name: 'Paper Mache Snake Sculpture',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 64,
    originalPrice: null,
    rating: 4.8,
    reviews: 52,
    image: 'images/products/sculpture/product-001/paper-mache-snake-1.jpg',
    badge: 'Handmade',
    description: 'A coiled cobra sculpture in paper mache, hand-painted in green with red and gold patterning.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0028',
    stock: 5,
    images: ['images/products/sculpture/product-001/paper-mache-snake-1.jpg'],
    details: {
      process: 'Paper mache'
    }
  },
  {
    id: 29,
    name: 'Abstract Face Sculptures Set of 3',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 89,
    originalPrice: 110,
    rating: 4.7,
    reviews: 73,
    image: 'images/products/sculpture/product-002/abstract-face-set-1.jpg',
    badge: 'Handmade',
    description: 'A set of three abstract face sculptures in a stone-like finish, each on its own small plinth, with hands touching or covering the face in different poses.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0029',
    stock: 7,
    images: ['images/products/sculpture/product-002/abstract-face-set-1.jpg'],
    details: {}
  },
  {
    id: 30,
    name: 'Minimalist Ceramic Sculpture',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 120,
    originalPrice: null,
    rating: 4.9,
    reviews: 36,
    image: 'images/products/sculpture/product-003/minimalist-ceramic-1.jpg',
    badge: 'Handmade',
    description: 'A minimalist white ceramic sculpture of a bird with folded wings, mounted on a light wooden block.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0030',
    stock: 4,
    images: ['images/products/sculpture/product-003/minimalist-ceramic-1.jpg'],
    details: {
      materials: 'Ceramic'
    }
  },
  {
    id: 31,
    name: 'Mosaic Bust Sculpture',
    creator: '',
    sellerId: 'seller_002',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 145,
    originalPrice: null,
    rating: 4.8,
    reviews: 44,
    image: 'images/products/sculpture/product-004/mosaic-bust-1.jpg',
    badge: 'Handmade',
    description: 'A bust sculpture covered in mirrored mosaic tiles and topped with decorative discs that catch the light.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0031',
    stock: 3,
    images: ['images/products/sculpture/product-004/mosaic-bust-1.jpg'],
    details: {
      materials: 'Mirrored mosaic tiles'
    }
  },
  {
    id: 32,
    name: 'Black Sculptural Mirror',
    creator: '',
    sellerId: 'seller_002',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 135,
    originalPrice: 160,
    rating: 4.7,
    reviews: 58,
    image: 'images/products/sculpture/product-005/black-sculptural-mirror-1.jpg',
    badge: 'Handmade',
    description: 'A round wall mirror in a black frame with sculpted snakes coiling around the edge.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0032',
    stock: 6,
    images: ['images/products/sculpture/product-005/black-sculptural-mirror-1.jpg'],
    details: {}
  },
  {
    id: 33,
    name: 'Moai Stone Head Sculpture',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 76,
    originalPrice: null,
    rating: 4.6,
    reviews: 61,
    image: 'images/products/sculpture/product-006/moai-stone-head-1.jpg',
    badge: 'Handmade',
    description: 'A tabletop sculpture of a Moai-style head with a grey, stone-like finish.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0033',
    stock: 9,
    images: ['images/products/sculpture/product-006/moai-stone-head-1.jpg'],
    details: {}
  },
  {
    id: 34,
    name: 'Abstract Wooden Sculpture',
    creator: '',
    sellerId: 'seller_003',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 98,
    originalPrice: null,
    rating: 4.8,
    reviews: 33,
    image: 'images/products/sculpture/product-007/abstract-wooden-1.jpg',
    badge: 'Handmade',
    description: 'A tall, slender abstract sculpture in two-tone wood with a flowing silhouette, standing on a plain surface.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0034',
    stock: 5,
    images: ['images/products/sculpture/product-007/abstract-wooden-1.jpg'],
    details: {
      materials: 'Wood'
    }
  },
  {
    id: 35,
    name: 'Balancing Wooden Stone Sculpture',
    creator: '',
    sellerId: 'seller_003',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 82,
    originalPrice: 95,
    rating: 4.9,
    reviews: 47,
    image: 'images/products/sculpture/product-008/balancing-wooden-stone-1.jpg',
    badge: 'Handmade',
    description: 'A stack of smooth stone and wood forms balanced one above the other on a dark, organically shaped base.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0035',
    stock: 6,
    images: ['images/products/sculpture/product-008/balancing-wooden-stone-1.jpg'],
    details: {}
  },
  {
    id: 36,
    name: 'Madre Tierra Sculptural Wood Lamp',
    creator: '',
    sellerId: 'seller_003',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 168,
    originalPrice: null,
    rating: 4.9,
    reviews: 39,
    image: 'images/products/sculpture/product-009/madre-tierra-wood-lamp-1.jpg',
    badge: 'Handmade',
    description: 'A freestanding lamp with a sculpted dark wood frame and a warm glow running through an organic, flowing opening.',
    isNew: true,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0036',
    stock: 3,
    images: ['images/products/sculpture/product-009/madre-tierra-wood-lamp-1.jpg'],
    details: {
      materials: 'Wood'
    }
  },
  {
    id: 37,
    name: 'Mushroom Brush Organizer',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 36,
    originalPrice: null,
    rating: 4.7,
    reviews: 88,
    image: 'images/products/sculpture/product-010/mushroom-brush-organizer-1.jpg',
    badge: 'Handmade',
    description: 'A sculpted mushroom with a pink, white-spotted cap and holes for holding paintbrushes, set on a mossy green base.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0037',
    stock: 16,
    images: ['images/products/sculpture/product-010/mushroom-brush-organizer-1.jpg'],
    details: {}
  },
  {
    id: 38,
    name: 'Ceramic Glasses Holder Sculpture',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 29,
    originalPrice: null,
    rating: 4.6,
    reviews: 72,
    image: 'images/products/sculpture/product-011/ceramic-glasses-holder-1.jpg',
    badge: 'Handmade',
    description: 'A cream ceramic sculpture shaped like a nose that holds a pair of eyeglasses.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0038',
    stock: 20,
    images: ['images/products/sculpture/product-011/ceramic-glasses-holder-1.jpg'],
    details: {
      materials: 'Ceramic'
    }
  },
  {
    id: 39,
    name: 'Red Dragon Wall Sculpture',
    creator: '',
    sellerId: 'seller_002',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 185,
    originalPrice: 220,
    rating: 4.8,
    reviews: 51,
    image: 'images/products/sculpture/product-012/red-dragon-wall-1.jpg',
    badge: 'Handmade',
    description: 'A wall-mounted red dragon head sculpture with detailed scales and horns, mounted on a dark shield-shaped plaque.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0039',
    stock: 2,
    images: ['images/products/sculpture/product-012/red-dragon-wall-1.jpg'],
    details: {}
  },
  {
    id: 40,
    name: 'Red Number 7 Decorative Ceramic Bowl',
    creator: '',
    sellerId: 'seller_001',
    category: 'Sculpture',
    categoryId: 'sculpture',
    price: 22,
    originalPrice: null,
    rating: 4.7,
    reviews: 95,
    image: 'images/products/sculpture/product-013/red-number-7-bowl-1.jpg',
    badge: 'Handmade',
    description: 'A small round red ceramic bowl with a white circle and the number 7 in the centre, styled like a pool ball.',
    isNew: false,
    homeFeatured: false,
    status: 'active',
    sku: 'PC-0040',
    stock: 18,
    images: ['images/products/sculpture/product-013/red-number-7-bowl-1.jpg'],
    details: {
      materials: 'Ceramic'
    }
  }
];

// ===== DATA: Sellers (dummy profiles for the prototype) =====
// Every product references one of these through `sellerId`.
// These are SAMPLE profiles, not real businesses. `rating`, `responseRate`
// and `verification` are placeholder values for demonstration only.
const sellersData = [
  {
    id: 'seller_001',
    name: 'Elena Vasquez',
    shop: 'Elena Pottery',
    location: 'Oaxaca, Mexico',
    description: 'A small ceramics studio making wheel-thrown pottery and a few hand-finished home pieces. Everything is made in small batches.',
    bio: '"I believe every cup of coffee tastes better from a vessel shaped by human hands. My work celebrates the beauty of imperfection."',
    rating: 4.8,
    responseRate: 97,
    verification: 'verified',
    sales: 1240,
    avatar: null,
    gradient: 'linear-gradient(135deg, #A96045, #C4836A)'
  },
  {
    id: 'seller_002',
    name: 'Amara Johnson',
    shop: 'Amara Jewels',
    location: 'Portland, Oregon',
    description: 'Hand-hammered and hand-strung jewelry, plus a small selection of botanical prints, made with quiet, everyday wear in mind.',
    bio: '"Each piece I create carries a piece of my story. I want my jewelry to feel like a quiet conversation between the maker and the wearer."',
    rating: 4.9,
    responseRate: 95,
    verification: 'verified',
    sales: 2180,
    avatar: null,
    gradient: 'linear-gradient(135deg, #C8A96E, #E0CC9E)'
  },
  {
    id: 'seller_003',
    name: 'Sarah Chen',
    shop: 'Woven by Sarah',
    location: 'Byron Bay, Australia',
    description: 'Fiber artist working in macramé, weaving, knitting and natural dyeing, with a few dried-flower pieces for the home.',
    bio: '"Fiber art is my meditation. Every knot tied is an intention set. I create pieces that make spaces feel like home."',
    rating: 4.9,
    responseRate: 92,
    verification: 'pending',
    sales: 890,
    avatar: null,
    gradient: 'linear-gradient(135deg, #77745B, #9A9778)'
  }
];

// ===== DATA HELPERS =====
function getSellerById(sellerId) {
  return sellersData.find(s => s.id === sellerId) || null;
}

function getProductById(productId) {
  const id = Number(productId);
  return productsData.find(p => p.id === id) || null;
}

function getProductsBySeller(sellerId) {
  return productsData.filter(p => p.sellerId === sellerId);
}

function productUrl(productId) {
  return `product.html?id=${encodeURIComponent(productId)}`;
}

// Keep the denormalised `creator` label on each product in sync with its seller,
// so a seller is always shown with the same shop name everywhere.
productsData.forEach(p => {
  const seller = getSellerById(p.sellerId);
  if (seller) p.creator = seller.shop;
});

// Every product carries a categoryId slug (e.g. 'crochet'). Older products only
// had a display name in `category`, so derive the slug once here.
productsData.forEach(p => {
  if (!p.categoryId) p.categoryId = String(p.category).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!p.status) p.status = 'active';
});

// Categories that have their own catalogue page. Anything else still uses the
// homepage filter (index.html?category=...).
const CATALOGUE_PAGES = {
  crochet: 'crochet.html',
  sculpture: 'sculpture.html'
};

function categoryUrl(product) {
  return CATALOGUE_PAGES[product.categoryId] || `index.html?category=${encodeURIComponent(product.category)}#products`;
}

function getProductsByCategoryId(categoryId) {
  return productsData.filter(p => p.categoryId === categoryId && p.status === 'active');
}

// The homepage "Made With a Story" grid keeps showing its curated set by default;
// products flagged homeFeatured:false are reached through their category pages,
// the category filter, or search.
function getHomeDefaultProducts() {
  return productsData.filter(p => p.homeFeatured !== false);
}


// ===== STATE =====
const CART_STORAGE_KEY = 'progcraft_cart';
const WISHLIST_STORAGE_KEY = 'progcraft_wishlist';

// Cart and wishlist live in localStorage so they survive moving between
// index.html and product.html (they are the same cart/wishlist on both pages).
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
    return saved
      .map(entry => {
        const product = getProductById(entry.id);
        return product ? { ...product, qty: Math.max(1, Number(entry.qty) || 1) } : null;
      })
      .filter(Boolean);
  } catch (e) {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart.map(i => ({ id: i.id, qty: i.qty }))));
  } catch (e) { /* storage unavailable: cart still works for this page view */ }
}

function loadWishlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY) || '[]');
    return saved.filter(id => getProductById(id));
  } catch (e) {
    return [];
  }
}

function saveWishlist() {
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  } catch (e) { /* ignore */ }
}

let cart = loadCart();
let wishlist = loadWishlist();
let filteredProducts = [...productsData];


// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  // Shared by every page (index.html and product.html)
  initNavbarScroll();
  initSearch();
  initScrollAnimations();
  updateCartBadge();
  updateWishlistBadge();
  renderCart();

  // Homepage-only content
  if (!document.getElementById('products-grid')) return;

  showSkeleton();

  updateHomeCategoryCounts();

  setTimeout(() => {
    hideSkeleton();
    renderProducts(getHomeDefaultProducts());
    renderCreators();
    initScrollAnimations();
    applyUrlParams();
  }, 600);
});

// Category cards with data-category-count show the real number of listings.
function updateHomeCategoryCounts() {
  document.querySelectorAll('[data-category-count]').forEach(el => {
    const n = getProductsByCategoryId(el.dataset.categoryCount).length;
    el.textContent = `${n} ${n === 1 ? 'product' : 'products'}`;
  });
}

// Lets other pages deep-link into the homepage: index.html?category=Pottery,
// ?seller=seller_001, ?q=vase, or index.html#creators
function applyUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('category');
  const sellerId = params.get('seller');
  const query = params.get('q');

  if (sellerId && getSellerById(sellerId)) {
    showCreatorProfile(sellerId);
    return;
  }
  if (category) {
    const select = document.getElementById('filter-category');
    if ([...select.options].some(o => o.value === category)) {
      select.value = category;
      applyFilters();
      return;
    }
  }
  if (query) {
    const input = document.getElementById('search-input');
    input.value = query;
    input.dispatchEvent(new Event('input'));
    input.classList.add('expanded');
    return;
  }
  if (window.location.hash && window.location.hash.length > 1) {
    scrollToSection(window.location.hash.slice(1));
  }
}


// ===== NAVBAR =====
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  let lastScroll = 0;
  navbar.classList.toggle('scrolled', window.pageYOffset > 50);
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
}

function toggleMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  
  hamburger.classList.toggle('active');
  mobileNav.classList.toggle('open');
  
  // Prevent body scroll when menu is open
  document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
}

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 80;
    const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  }
  
  // Update active nav link
  document.querySelectorAll('.navbar-nav .nav-link').forEach(link => link.classList.remove('active'));
  event?.preventDefault?.();
}


// ===== SEARCH =====
function initSearch() {
  const toggle = document.getElementById('search-toggle');
  const input = document.getElementById('search-input');
  if (!toggle || !input) return;
  const onHomepage = !!document.getElementById('products-grid');
  
  toggle.addEventListener('click', () => {
    input.classList.toggle('expanded');
    if (input.classList.contains('expanded')) {
      input.focus();
    }
  });
  
  // Off the homepage there is no product grid: Enter sends the search to it.
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !onHomepage && input.value.trim()) {
      window.location.href = `index.html?q=${encodeURIComponent(input.value.trim())}#products`;
    }
  });
  
  input.addEventListener('input', (e) => {
    if (!onHomepage) return;
    const query = e.target.value.toLowerCase().trim();
    if (query === '') {
      filteredProducts = getHomeDefaultProducts();
    } else {
      filteredProducts = productsData.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.creator.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      );
    }
    renderProducts(filteredProducts);
  });
  
  // Close search on click outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-search')) {
      input.classList.remove('expanded');
    }
  });
}


// ===== PRODUCTS =====
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  const empty = document.getElementById('products-empty');
  
  if (products.length === 0) {
    grid.style.display = 'none';
    empty.style.display = 'block';
    return;
  }
  
  grid.style.display = '';
  empty.style.display = 'none';
  
  grid.innerHTML = products.map((product, index) => productCardHTML(product, index)).join('');
  
  // Reinitialize scroll animations for new elements
  initScrollAnimations();
}

// Single source of truth for the product card markup (homepage grid and
// the "Related products" section on the product page).
function productCardHTML(product, index = 0, options = {}) {
  const { reveal = true, viewButton = false } = options;
  const isWishlisted = wishlist.includes(product.id);
  const starsHtml = generateStars(product.rating);
  const revealClass = reveal ? `reveal reveal-delay-${(index % 4) + 1}` : '';
  const url = productUrl(product.id);
  const soldOut = typeof product.stock === 'number' && product.stock <= 0;
  
  return `
    <div class="product-card ${revealClass}" data-product-id="${product.id}">
      <div class="product-card-image">
        <a href="${url}" aria-label="View ${product.name}" tabindex="-1">
          <img src="${product.image}" alt="${product.name}" loading="lazy"${product.imageFocus ? ` style="object-position:${product.imageFocus}"` : ''}>
        </a>
        
        <div class="product-badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="12" height="12"><path d="M12 2L9 9H2l6 4-2 7 6-4 6 4-2-7 6-4h-7z"/></svg>
          ${product.badge}
        </div>
        
        <button class="product-wishlist ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        
        <div class="product-quick-add">
          <button class="btn btn-primary" onclick="addToCart(${product.id})" ${soldOut ? 'disabled' : ''}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            ${soldOut ? 'Out of stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
      
      <div class="product-card-info">
        <span class="product-creator" onclick="showCreatorProfile('${product.sellerId}')">${product.creator}</span>
        <h3 class="product-name"><a href="${url}">${product.name}</a></h3>
        <div class="product-rating">
          <div class="stars">${starsHtml}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          $${product.price.toFixed(2)}
          ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
        </div>
        ${viewButton ? `<a class="btn btn-secondary btn-sm product-view-btn" href="${url}">View Product</a>` : ''}
      </div>
    </div>
  `;
}

function generateStars(rating) {
  let html = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      html += '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (i - 0.5 <= rating) {
      html += '<svg viewBox="0 0 24 24"><defs><linearGradient id="half"><stop offset="50%" stop-color="#C8A96E"/><stop offset="50%" stop-color="#E8DAC6"/></linearGradient></defs><path fill="url(#half)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else {
      html += '<svg viewBox="0 0 24 24" class="empty"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }
  return html;
}

function showSkeleton() {
  document.getElementById('products-skeleton').style.display = 'grid';
  document.getElementById('products-grid').style.display = 'none';
}

function hideSkeleton() {
  document.getElementById('products-skeleton').style.display = 'none';
  document.getElementById('products-grid').style.display = '';
}


// ===== FILTERS =====
function applyFilters() {
  const category = document.getElementById('filter-category').value;
  const price = document.getElementById('filter-price').value;
  const sort = document.getElementById('filter-sort').value;
  
  const isDefaultView = category === 'all' && price === 'all' && sort === 'featured';
  let results = isDefaultView ? getHomeDefaultProducts() : [...productsData];
  
  // Category filter
  if (category !== 'all') {
    results = results.filter(p => p.category === category);
  }
  
  // Price filter
  if (price !== 'all') {
    const [min, max] = price.split('-').map(Number);
    if (price === '100+') {
      results = results.filter(p => p.price >= 100);
    } else {
      results = results.filter(p => p.price >= min && p.price <= max);
    }
  }
  
  // Sort
  switch (sort) {
    case 'price-low':
      results.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      results.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      results.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      results.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
  }
  
  // Show loading briefly
  showSkeleton();
  setTimeout(() => {
    hideSkeleton();
    filteredProducts = results;
    renderProducts(results);
  }, 300);
}

function filterByCategory(category) {
  document.getElementById('filter-category').value = category;
  applyFilters();
  scrollToSection('products');
}

function resetFilters() {
  document.getElementById('filter-category').value = 'all';
  document.getElementById('filter-price').value = 'all';
  document.getElementById('filter-sort').value = 'featured';
  filteredProducts = getHomeDefaultProducts();
  renderProducts(filteredProducts);
}


// ===== CART =====
function getStockLimit(product) {
  return typeof product.stock === 'number' ? product.stock : Infinity;
}

// qty is optional (defaults to 1) so existing card buttons keep working.
// Returns true when something was added.
function addToCart(productId, qty = 1, options = {}) {
  const { openDrawer = true } = options;
  const product = getProductById(productId);
  if (!product) return false;
  
  qty = Math.max(1, Math.floor(Number(qty) || 1));
  const limit = getStockLimit(product);
  
  if (limit <= 0) {
    showToast(`${product.name} is out of stock`, 'error');
    return false;
  }
  
  const existingItem = cart.find(item => item.id === product.id);
  const inCart = existingItem ? existingItem.qty : 0;
  const allowed = Math.min(qty, limit - inCart);
  
  if (allowed <= 0) {
    showToast(`You already have all ${limit} available in your cart`, 'info');
    return false;
  }
  
  if (existingItem) {
    existingItem.qty += allowed;
  } else {
    cart.push({ ...product, qty: allowed });
  }
  
  saveCart();
  updateCartBadge();
  renderCart();
  
  if (allowed < qty) {
    showToast(`Only ${limit} of ${product.name} available — added ${allowed}`, 'info');
  } else {
    showToast(`${product.name} added to cart!`, 'success');
  }
  
  // Open cart drawer
  if (openDrawer && !document.getElementById('cart-drawer').classList.contains('open')) {
    toggleCart();
  }
  return true;
}

// "Buy Now": the prototype has no checkout page yet, so this adds the item and
// opens the existing cart drawer, whose checkout button is the current endpoint.
function buyNow(productId, qty = 1) {
  addToCart(productId, qty);
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
  updateCartBadge();
  renderCart();
  showToast('Item removed from cart', 'info');
}

function updateCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  
  if (delta > 0 && item.qty + delta > getStockLimit(item)) {
    showToast(`Only ${item.stock} available`, 'info');
    return;
  }
  
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  
  saveCart();
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-badge');
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = total;
  badge.classList.toggle('show', total > 0);
}

function toggleCart() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-overlay');
  
  drawer.classList.toggle('open');
  overlay.classList.toggle('open');
  document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 0 1-8 0"/>
        </svg>
        <h3>Your cart is empty</h3>
        <p>Discover handmade treasures and add them here.</p>
        <button class="btn btn-secondary" onclick="toggleCart(); scrollToSection('products')">Browse Products</button>
      </div>
    `;
    cartFooter.style.display = 'none';
    return;
  }
  
  cartFooter.style.display = 'block';
  
  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <div class="cart-item-name"><a href="${productUrl(item.id)}">${item.name}</a></div>
        <div class="cart-item-creator">${item.creator}</div>
        <div class="cart-item-bottom">
          <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          <div class="cart-item-qty">
            <button onclick="updateCartQty(${item.id}, -1)">−</button>
            <span>${item.qty}</span>
            <button onclick="updateCartQty(${item.id}, 1)">+</button>
          </div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove item">
            <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  // Update total
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
}


// ===== WISHLIST =====
function updateWishlistBadge() {
  const badge = document.getElementById('wishlist-badge');
  if (!badge) return;
  badge.textContent = wishlist.length;
  badge.classList.toggle('show', wishlist.length > 0);
}

function toggleWishlist(productId) {
  const index = wishlist.indexOf(productId);
  const product = getProductById(productId);
  if (!product) return;
  
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`${product.name} removed from wishlist`, 'info');
  } else {
    wishlist.push(productId);
    showToast(`${product.name} added to wishlist!`, 'success');
  }
  
  saveWishlist();
  updateWishlistBadge();
  
  // Update button states (product cards)
  document.querySelectorAll('.product-wishlist').forEach(btn => {
    const card = btn.closest('.product-card');
    if (card) {
      const id = parseInt(card.dataset.productId);
      btn.classList.toggle('active', wishlist.includes(id));
    }
  });
  
  // Update any other wishlist controls (e.g. the product page button)
  document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
    const active = wishlist.includes(Number(btn.dataset.wishlistId));
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
    const label = btn.querySelector('[data-wishlist-label]');
    if (label) label.textContent = active ? 'In your wishlist' : 'Add to Wishlist';
  });
}


// ===== PRODUCT PAGE =====
// The old quick-view modal was replaced by a dedicated page (product.html?id=N).
// This tiny helper keeps any remaining openProductModal(id) callers working.
function openProductPage(productId) {
  window.location.href = productUrl(productId);
}

function openProductModal(productId) {
  openProductPage(productId);
}


// ===== CREATORS =====
function renderCreators() {
  const grid = document.getElementById('creators-grid');
  
  grid.innerHTML = sellersData.map((creator, index) => {
    const delayClass = `reveal-delay-${index + 1}`;
    const productCount = getProductsBySeller(creator.id).length;
    const initials = creator.name.split(' ').map(n => n[0]).join('');
    
    return `
      <div class="creator-card reveal ${delayClass}">
        <div class="creator-avatar">
          <div class="creator-avatar-svg" style="background:${creator.gradient};">
            <span style="font-family:var(--font-heading);font-size:1.6rem;font-weight:600;color:var(--white);">${initials}</span>
          </div>
        </div>
        <h3 class="creator-name">${creator.name}</h3>
        <div class="creator-location">
          <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${creator.location}
        </div>
        <p class="creator-bio">${creator.bio}</p>
        <div class="creator-stats">
          <div>
            <span class="creator-stat-number">${productCount}</span>
            <span class="creator-stat-label">Products</span>
          </div>
          <div>
            <span class="creator-stat-number">${creator.sales.toLocaleString()}</span>
            <span class="creator-stat-label">Sales</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="showCreatorProfile('${creator.id}')">View Shop</button>
      </div>
    `;
  }).join('');
}

function showCreatorProfile(creatorId) {
  const creator = getSellerById(creatorId);
  if (!creator) return;
  
  // Catalogue and product pages have no homepage grid: hand off to the homepage.
  if (!document.getElementById('filter-category')) {
    window.location.href = `index.html?seller=${encodeURIComponent(creatorId)}`;
    return;
  }
  
  // Filter products by this creator
  document.getElementById('filter-category').value = 'all';
  const creatorProducts = getProductsBySeller(creatorId);
  renderProducts(creatorProducts);
  scrollToSection('products');
  showToast(`Showing products by ${creator.shop}`, 'info');
}


// ===== AUTH MODAL =====
function openAuthModal(mode = 'login') {
  const modal = document.getElementById('auth-modal');
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  switchAuth(mode);
}

function closeAuthModal() {
  document.getElementById('auth-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function switchAuth(mode) {
  const login = document.getElementById('auth-login');
  const signup = document.getElementById('auth-signup');
  
  if (mode === 'signup') {
    login.style.display = 'none';
    signup.style.display = 'block';
  } else {
    login.style.display = 'block';
    signup.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();
  closeAuthModal();
  showToast('Welcome back to Handmade Marketplace!', 'success');
}

function handleSignup(e) {
  e.preventDefault();
  closeAuthModal();
  showToast('Welcome to Handmade Marketplace! 🎉', 'success');
}


// ===== NEWSLETTER =====
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email');
  showToast(`Subscribed! We'll send handmade stories to ${email.value}`, 'success');
  email.value = '';
}


// ===== TOAST NOTIFICATIONS =====
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '';
  switch (type) {
    case 'success':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#6B8E5E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>';
      break;
    case 'error':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#C45B4A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>';
      break;
    case 'info':
      icon = '<svg viewBox="0 0 24 24" fill="none" stroke="#C8A96E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';
      break;
  }
  
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);
  
  // Auto remove
  setTimeout(() => {
    toast.classList.add('removing');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}


// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    observer.observe(el);
  });
}


// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  // Escape key to close modals
  if (e.key === 'Escape') {
    closeAuthModal();
    if (document.getElementById('cart-drawer').classList.contains('open')) {
      toggleCart();
    }
    if (document.getElementById('mobile-nav').classList.contains('open')) {
      toggleMobileNav();
    }
  }
  
  // Ctrl+K for search
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault();
    const input = document.getElementById('search-input');
    input.classList.add('expanded');
    input.focus();
  }
});
