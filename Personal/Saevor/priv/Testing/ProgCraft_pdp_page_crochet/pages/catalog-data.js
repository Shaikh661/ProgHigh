/* ===================================================
   CROCHET CATALOG — data for the pages/ catalog
   10 categories · 41 products · 3 sample seller profiles.

   Loaded after app.js on catalog and product pages. It pushes the
   crochet products into the existing productsData/sellersData arrays,
   so the shared cart, wishlist, seller cards and PDP keep working.
   Images point at the site root so the same data works from any depth.
   =================================================== */
(function () {
  'use strict';

  const script = document.currentScript;
  const root = script && script.src
    ? script.src.replace(/pages\/catalog-data\.js(?:\?.*)?$/, '')
    : '';
  window.PC_ROOT = window.PC_ROOT || root;

  const IMAGES = [
    'images/pdp_01_b.jpg', 'images/pdp_02_b.jpg', 'images/pdp_03_b.jpg',
    'images/pdp_04_b.jpg', 'images/pdp_05_b.jpg', 'images/pdp_06_b.jpg',
    'images/pdp_07_b.jpg', 'images/pdp_08_b.jpg', 'images/pdp_09_b.jpg',
    'images/pdp_10_b.jpg', 'images/pdp_11_b.jpg', 'images/pdp_12_b.jpg'
  ];

  const CATEGORIES = [
    {
      name: 'Plushies',
      slug: 'crochet-plushies',
      description: 'Soft crochet companions, from anime characters and comfort food to tiny charms and keychains.'
    },
    {
      name: 'Bags, Cases & Apparel',
      slug: 'bags-cases-apparel',
      description: 'Wearable and carryable crochet: plant-pot covers, handbags, bucket hats, sweaters and phone pouches.'
    },
    {
      name: 'Wall Hangings & Decorative Items',
      slug: 'wall-hangings-decor',
      description: 'Statement pieces for the wall, from celestial hangings and dark florals to gothic lace and dreamcatchers.'
    },
    {
      name: "Girls' & Boys' Accessories",
      slug: 'girls-boys-accessories',
      description: 'Playful everyday accessories: gothic chokers, fingerless gloves, balaclavas and leg warmers.'
    },
    {
      name: 'Islamic Decorations',
      slug: 'islamic-decorations',
      description: 'Hand-crocheted First Kalma, Allah and Muhammad wall art, plus crescent moon and star décor.'
    },
    {
      name: 'Crochet Footwear',
      slug: 'crochet-footwear',
      description: 'Cosy handmade slippers, sandals, house shoes and baby booties worked entirely by hand.'
    },
    {
      name: 'Blankets & Throws',
      slug: 'blankets-throws',
      description: 'Chunky blankets, decorative throws, bed covers and baby blankets made to be lived in.'
    },
    {
      name: 'Crochet Jewelry',
      slug: 'crochet-jewelry',
      description: 'Lightweight earrings, bracelets, necklaces and rings worked in fine thread and yarn.'
    },
    {
      name: 'Doll Clothing & Accessories',
      slug: 'doll-clothing-accessories',
      description: 'Miniature outfits, dresses, hats and shoes crocheted for dolls and dressing-up play.'
    },
    {
      name: 'Home & Desk Organizers',
      slug: 'home-desk-organizers',
      description: 'Pen holders, storage baskets, desk organizers and hanging organizers that hold their shape.'
    }
  ];

  const SELLERS = [
    {
      id: 'seller_004',
      name: 'Ayesha Khan',
      shop: 'ProgCraft Crochet',
      location: 'Lahore, Pakistan',
      description: 'A crochet studio making plushies, accessories and small home pieces in small batches.',
      bio: '"Every stitch is a small act of patience. I make pieces that feel warm, personal and made for everyday life."',
      rating: 4.9,
      responseRate: 98,
      verification: 'verified',
      sales: 960,
      avatar: null,
      gradient: 'linear-gradient(135deg, #A96045, #C4836A)'
    },
    {
      id: 'seller_005',
      name: 'Mariam Ali',
      shop: 'Hook & Hearth',
      location: 'Karachi, Pakistan',
      description: 'Fiber artist working in crochet, amigurumi and hand-finished home textiles.',
      bio: '"Yarn is how I slow the day down. Each piece leaves my table a little more loved than when it started."',
      rating: 4.8,
      responseRate: 96,
      verification: 'verified',
      sales: 720,
      avatar: null,
      gradient: 'linear-gradient(135deg, #8E7A5A, #C0A87E)'
    },
    {
      id: 'seller_006',
      name: 'Hira Ahmed',
      shop: 'Loop & Loom',
      location: 'Islamabad, Pakistan',
      description: 'A small studio for crochet jewellery, accessories and miniature doll clothing.',
      bio: '"I love tiny details. A perfectly even stitch on something small can make an ordinary day feel special."',
      rating: 4.8,
      responseRate: 95,
      verification: 'verified',
      sales: 610,
      avatar: null,
      gradient: 'linear-gradient(135deg, #77745B, #9A9778)'
    }
  ];

  // image = 1-based index into IMAGES; omitted fields fall back to the
  // PDP's own "not listed yet" notes.
  const SEEDS = [
    // --- 1. Plushies ---
    {
      name: 'Anime Plushies', slug: 'anime-plushies', category: 0, seller: 'seller_004',
      price: 32, rating: 4.9, reviews: 186, stock: 12, badge: 'Handmade', image: 1,
      short: 'Soft crochet plushies inspired by favourite anime characters, worked in cotton yarn with embroidered faces and cosy stuffing.',
      materials: 'Cotton yarn, hypoallergenic fibre fill, embroidery thread',
      process: 'Crocheted in rounds by hand, shaped and embroidered',
      dimensions: 'Approx. 20 cm tall', weight: '180 g',
      customization: 'Character and colour combinations on request',
      care: 'Spot clean with mild soap and air dry',
      packaging: 'Tissue-wrapped in a recyclable gift box'
    },
    {
      name: 'Food Plushies', slug: 'food-plushies', category: 0, seller: 'seller_005',
      price: 18, rating: 4.8, reviews: 142, stock: 18, badge: 'Bestseller', image: 2,
      short: 'Playful crochet comfort food — burgers, toast and pastries stitched in soft cotton yarn.',
      materials: 'Cotton yarn, fibre fill',
      process: 'Hand-crocheted and stuffed, with embroidered details',
      dimensions: '10–14 cm', weight: '90 g',
      customization: 'Choose your favourite snack',
      care: 'Spot clean only',
      packaging: 'Kraft paper bag with a yarn tie'
    },
    {
      name: 'Miniature Charms', slug: 'miniature-charms', category: 0, seller: 'seller_006',
      price: 9, rating: 4.7, reviews: 98, stock: 30, badge: 'Handmade', isNew: true, image: 3,
      short: 'Tiny crochet charms — motorcycles, racing dice and micro trinkets — for bags, keys and zips.',
      materials: 'Mercerised cotton thread, metal rings',
      process: 'Crocheted around a fine metal core by hand',
      dimensions: '3–5 cm', weight: '15 g',
      customization: 'Custom shapes and colours',
      care: 'Wipe gently with a dry cloth',
      packaging: 'Small kraft pouch'
    },
    {
      name: 'Crochet Keychains', slug: 'crochet-keychains', category: 0, seller: 'seller_004',
      price: 7, rating: 4.6, reviews: 231, stock: 26, badge: 'Popular', image: 4,
      short: 'Cheerful crochet keychains in flowers, stars and playful shapes, finished with a sturdy clasp.',
      materials: 'Cotton yarn, metal key ring',
      process: 'Hand-crocheted and assembled',
      dimensions: '6–8 cm', weight: '20 g',
      customization: 'Pick a shape and colour',
      care: 'Spot clean only'
    },

    // --- 2. Bags, Cases & Apparel ---
    {
      name: 'Plant Pot Covers', slug: 'plant-pot-covers', category: 1, seller: 'seller_005',
      price: 14, rating: 4.8, reviews: 87, stock: 20, badge: 'Handmade', isNew: true, image: 5,
      short: 'Crochet pot covers that dress up indoor plants in textured cotton, with a snug elastic fit.',
      materials: 'Cotton macramé cord',
      process: 'Worked in the round with textured stitches',
      dimensions: 'Fits 10–14 cm pots',
      customization: 'Natural, sage or terracotta cord',
      care: 'Hand wash, reshape and air dry'
    },
    {
      name: 'Crochet Handbags', slug: 'crochet-handbags', category: 1, seller: 'seller_004',
      price: 42, rating: 4.9, reviews: 64, stock: 8, badge: 'Limited', image: 6,
      short: 'A structured crochet handbag with a lined interior, braided handle and a warm natural finish.',
      materials: 'Cotton yarn, cotton lining, wooden handle',
      process: 'Hand-crocheted body with a hand-sewn lining',
      dimensions: '28 × 20 × 9 cm', weight: '340 g',
      customization: 'Strap length and colour',
      care: 'Spot clean with a damp cloth',
      packaging: 'Dust bag included'
    },
    {
      name: 'Streetwear Bucket Hats', slug: 'streetwear-bucket-hats', category: 1, seller: 'seller_006',
      price: 26, rating: 4.7, reviews: 119, stock: 15, badge: 'Bestseller', image: 7,
      short: 'Streetwear bucket hats crocheted in bold colour blocks with a soft brim and breathable stitch.',
      materials: 'Cotton yarn',
      process: 'Hand-crocheted in continuous rounds',
      dimensions: 'One size, 56–60 cm',
      customization: 'Colour-block combinations',
      care: 'Hand wash cold and dry flat'
    },
    {
      name: 'Crochet Sweaters', slug: 'crochet-sweaters', category: 1, seller: 'seller_005',
      price: 58, originalPrice: 72, rating: 4.9, reviews: 52, stock: 5, badge: 'Limited', isNew: true, image: 8,
      short: 'An oversized crochet sweater in a soft wool blend, made to order with dropped shoulders.',
      materials: 'Wool-cotton blend',
      process: 'Hand-crocheted panels joined by hand',
      dimensions: 'Sizes S–XL', weight: '620 g',
      customization: 'Size and colour; made to order in 2–3 weeks',
      care: 'Hand wash and dry flat',
      packaging: 'Folded in recycled tissue'
    },
    {
      name: 'Phone Pouches', slug: 'phone-pouches', category: 1, seller: 'seller_004',
      price: 16, rating: 4.6, reviews: 143, stock: 22, badge: 'Handmade', image: 9,
      short: 'A padded crochet phone pouch with a cross-body strap, sized for everyday phones.',
      materials: 'Cotton yarn, cotton lining',
      process: 'Hand-crocheted and lined',
      dimensions: '17 × 9 cm', weight: '90 g',
      customization: 'Strap length and colour',
      care: 'Spot clean only'
    },

    // --- 3. Wall Hangings & Decorative Items ---
    {
      name: 'Celestial Wall Hangings', slug: 'celestial-wall-hangings', category: 2, seller: 'seller_006',
      price: 46, rating: 4.9, reviews: 74, stock: 7, badge: 'Bestseller', image: 10,
      short: 'Sun, moon and star motifs crocheted in soft cotton and hung from a natural branch.',
      materials: 'Cotton yarn, driftwood branch',
      process: 'Hand-crocheted motifs with hand-tied fringe',
      dimensions: '60 × 40 cm', weight: '420 g',
      customization: 'Cream or sand colour palette',
      care: 'Dust gently with a soft brush'
    },
    {
      name: 'Dark Floral Bouquets', slug: 'dark-floral-bouquets', category: 2, seller: 'seller_005',
      price: 38, rating: 4.8, reviews: 41, stock: 9, badge: 'Handmade', isNew: true, image: 11,
      short: 'Everlasting crochet bouquets in moody florals — deep roses, black dahlias and dusty stems.',
      materials: 'Cotton yarn, florist wire',
      process: 'Each flower crocheted and wired by hand',
      dimensions: '30 cm tall', weight: '260 g',
      customization: 'Flower mix and colour palette',
      care: 'Dust gently; keep out of direct sun'
    },
    {
      name: 'Gothic Wall Hangings', slug: 'gothic-wall-hangings', category: 2, seller: 'seller_006',
      price: 52, rating: 4.7, reviews: 33, stock: 6, badge: 'Limited', image: 12,
      short: 'A dramatic crochet hanging with lace-like motifs, jet-black yarn and a deep burgundy accent.',
      materials: 'Cotton yarn, wooden dowel',
      process: 'Hand-crocheted lace panels',
      dimensions: '80 × 45 cm', weight: '540 g',
      customization: 'Accent colour on request',
      care: 'Dust gently'
    },
    {
      name: 'Dreamcatchers', slug: 'dreamcatchers', category: 2, seller: 'seller_004',
      price: 34, rating: 4.8, reviews: 126, stock: 10, badge: 'Handmade', image: 1,
      short: 'Traditional dreamcatchers with crocheted webs, feather details and a hand-wrapped hoop.',
      materials: 'Cotton thread, willow hoop, feathers',
      process: 'Web hand-crocheted into the hoop',
      dimensions: '25 cm diameter', weight: '150 g',
      customization: 'Hoop size and accent colour'
    },

    // --- 4. Girls' & Boys' Accessories ---
    {
      name: 'Gothic Chokers', slug: 'gothic-chokers', category: 3, seller: 'seller_006',
      price: 15, rating: 4.7, reviews: 88, stock: 18, badge: 'Bestseller', image: 2,
      short: 'Lace-inspired crochet chokers with a delicate scalloped edge and an adjustable clasp.',
      materials: 'Mercerised cotton thread, metal clasp',
      process: 'Fine crochet lace worked by hand',
      dimensions: 'Adjustable 30–40 cm', weight: '20 g',
      customization: 'Black, burgundy or ivory thread',
      care: 'Store flat to keep the lace shape'
    },
    {
      name: 'Fingerless Gloves', slug: 'fingerless-gloves', category: 3, seller: 'seller_005',
      price: 19, rating: 4.8, reviews: 102, stock: 16, badge: 'Handmade', isNew: true, image: 3,
      short: 'Cosy fingerless gloves with a ribbed cuff and open thumb, crocheted to keep hands warm while working.',
      materials: 'Wool-acrylic blend',
      process: 'Hand-crocheted in the round',
      dimensions: 'One size', weight: '70 g',
      customization: 'Colour on request',
      care: 'Hand wash and dry flat'
    },
    {
      name: 'Balaclavas', slug: 'balaclavas', category: 3, seller: 'seller_004',
      price: 24, rating: 4.6, reviews: 57, stock: 12, badge: 'Popular', image: 4,
      short: 'A snug crochet balaclava with a soft brim, worked in a dense stitch for cold-weather walks.',
      materials: 'Soft acrylic yarn',
      process: 'Hand-crocheted to shape',
      dimensions: 'One size',
      customization: 'Colour on request',
      care: 'Hand wash cold'
    },
    {
      name: 'Leg Warmers', slug: 'leg-warmers', category: 3, seller: 'seller_006',
      price: 22, rating: 4.7, reviews: 73, stock: 14, badge: 'Handmade', image: 5,
      short: 'Ribbed crochet leg warmers with a gentle stretch, finished with a rolled cuff.',
      materials: 'Wool-acrylic blend',
      process: 'Hand-crocheted ribbed panels',
      dimensions: '35 cm long', weight: '120 g',
      customization: 'Colour on request',
      care: 'Hand wash and dry flat'
    },

    // --- 5. Islamic Decorations ---
    {
      name: 'Crochet First Kalma', slug: 'first-kalma', category: 4, seller: 'seller_005',
      price: 28, rating: 5.0, reviews: 46, stock: 11, badge: 'Bestseller', image: 6,
      short: 'The First Kalma worked in fine crochet script and mounted on a natural wooden frame.',
      materials: 'Cotton thread, wooden frame',
      process: 'Lettering crocheted by hand',
      dimensions: '35 × 25 cm', weight: '300 g',
      customization: 'Frame finish and thread colour',
      care: 'Dust gently'
    },
    {
      name: 'Allah Name Wall Hanging', slug: 'allah-name-wall-hanging', category: 4, seller: 'seller_005',
      price: 36, rating: 4.9, reviews: 68, stock: 8, badge: 'Handmade', isNew: true, image: 7,
      short: 'An Allah name wall hanging in soft cream yarn, finished with a subtle tassel.',
      materials: 'Cotton yarn, wooden dowel',
      process: 'Script crocheted and mounted by hand',
      dimensions: '45 × 30 cm', weight: '380 g',
      customization: 'Cream, ivory or sand yarn',
      care: 'Dust gently'
    },
    {
      name: 'Muhammad Name Wall Hanging', slug: 'muhammad-name-wall-hanging', category: 4, seller: 'seller_005',
      price: 36, rating: 4.9, reviews: 54, stock: 8, badge: 'Handmade', image: 8,
      short: 'A Muhammad name wall hanging in warm ivory with a fine crochet border.',
      materials: 'Cotton yarn, wooden dowel',
      process: 'Script crocheted and mounted by hand',
      dimensions: '45 × 30 cm', weight: '380 g',
      customization: 'Ivory or sand yarn',
      care: 'Dust gently'
    },
    {
      name: 'Crescent Moon and Star Décor', slug: 'crescent-moon-star-decor', category: 4, seller: 'seller_004',
      price: 21, rating: 4.8, reviews: 91, stock: 16, badge: 'Popular', image: 9,
      short: 'A crescent moon and star set crocheted in layered cotton, ready to hang for Ramadan and Eid.',
      materials: 'Cotton yarn, ribbon',
      process: 'Motifs crocheted and stiffened by hand',
      dimensions: '25 cm', weight: '120 g',
      customization: 'Colour palette on request',
      care: 'Dust gently'
    },

    // --- 6. Crochet Footwear ---
    {
      name: 'Handmade Slippers', slug: 'handmade-slippers', category: 5, seller: 'seller_006',
      price: 25, rating: 4.8, reviews: 134, stock: 17, badge: 'Bestseller', image: 10,
      short: 'Soft crochet slippers with a cushioned sole and a snug slip-on fit for slow mornings.',
      materials: 'Cotton yarn, non-slip sole',
      process: 'Hand-crocheted upper with a hand-finished sole',
      dimensions: 'Sizes 36–45', weight: '220 g',
      customization: 'Size and colour',
      care: 'Spot clean only'
    },
    {
      name: 'Crochet Sandals', slug: 'crochet-sandals', category: 5, seller: 'seller_005',
      price: 29, rating: 4.6, reviews: 62, stock: 10, badge: 'Handmade', isNew: true, image: 11,
      short: 'Breathable crochet sandals with a woven upper and a flexible summer sole.',
      materials: 'Cotton yarn, rubber sole',
      process: 'Hand-crocheted straps on a flat sole',
      dimensions: 'Sizes 36–44',
      customization: 'Strap colour and size',
      care: 'Wipe clean with a damp cloth'
    },
    {
      name: 'House Shoes', slug: 'house-shoes', category: 5, seller: 'seller_004',
      price: 23, rating: 4.7, reviews: 78, stock: 13, badge: 'Handmade', image: 12,
      short: 'Cosy house shoes crocheted in a dense stitch with a soft lining for indoor comfort.',
      materials: 'Wool blend, fabric lining',
      process: 'Hand-crocheted and lined',
      dimensions: 'Sizes 36–44', weight: '200 g',
      customization: 'Size and colour',
      care: 'Spot clean only'
    },
    {
      name: 'Baby Booties', slug: 'baby-booties', category: 5, seller: 'seller_006',
      price: 15, rating: 4.9, reviews: 156, stock: 20, badge: 'Bestseller', image: 1,
      short: 'Tiny crochet baby booties with a ribbed cuff and a gentle tie, made for newborn gifting.',
      materials: 'Baby-soft cotton yarn',
      process: 'Hand-crocheted in the round',
      dimensions: '0–12 months', weight: '60 g',
      customization: 'Colour and size',
      care: 'Hand wash cold',
      packaging: 'Gift box'
    },

    // --- 7. Blankets & Throws ---
    {
      name: 'Chunky Blankets', slug: 'chunky-blankets', category: 6, seller: 'seller_005',
      price: 89, originalPrice: 110, rating: 4.9, reviews: 37, stock: 4, badge: 'Limited', image: 2,
      short: 'A chunky crochet blanket in thick natural yarn, worked in an airy stitch for year-round warmth.',
      materials: 'Chunky cotton-wool blend',
      process: 'Hand-crocheted in a repeating shell stitch',
      dimensions: '120 × 150 cm', weight: '1.8 kg',
      customization: 'Size and colour; made to order',
      care: 'Hand wash and dry flat',
      packaging: 'Cotton storage bag'
    },
    {
      name: 'Decorative Throws', slug: 'decorative-throws', category: 6, seller: 'seller_006',
      price: 64, rating: 4.8, reviews: 49, stock: 6, badge: 'Handmade', isNew: true, image: 3,
      short: 'A decorative throw with a scalloped border, crocheted to drape over a sofa or reading chair.',
      materials: 'Cotton-acrylic blend',
      process: 'Hand-crocheted panels with a hand-worked border',
      dimensions: '100 × 130 cm', weight: '900 g',
      customization: 'Colour palette on request',
      care: 'Machine wash gentle'
    },
    {
      name: 'Bed Covers', slug: 'bed-covers', category: 6, seller: 'seller_005',
      price: 95, rating: 4.7, reviews: 28, stock: 3, badge: 'Limited', image: 4,
      short: 'A generously sized crochet bed cover in a calm neutral palette, made to order.',
      materials: 'Cotton yarn',
      process: 'Hand-crocheted motifs joined by hand',
      dimensions: '150 × 200 cm', weight: '2.4 kg',
      customization: 'Bed size and colour; made to order',
      care: 'Hand wash and dry flat'
    },
    {
      name: 'Baby Blankets', slug: 'baby-blankets', category: 6, seller: 'seller_004',
      price: 39, rating: 4.9, reviews: 112, stock: 9, badge: 'Bestseller', image: 5,
      short: 'A soft crochet baby blanket in gentle pastels, edged with a simple shell border.',
      materials: 'Baby-soft acrylic yarn',
      process: 'Hand-crocheted shell stitch',
      dimensions: '80 × 100 cm', weight: '480 g',
      customization: 'Pastel palette on request',
      care: 'Machine wash gentle'
    },

    // --- 8. Crochet Jewelry ---
    {
      name: 'Crochet Earrings', slug: 'crochet-earrings', category: 7, seller: 'seller_006',
      price: 12, rating: 4.8, reviews: 167, stock: 24, badge: 'Bestseller', image: 6,
      short: 'Feather-light crochet earrings in floral and geometric shapes, hung from hypoallergenic hooks.',
      materials: 'Mercerised cotton thread, silver-plated hooks',
      process: 'Fine crochet worked around a wire frame',
      dimensions: '4–6 cm', weight: '8 g',
      customization: 'Colour and shape on request',
      care: 'Store flat, away from moisture'
    },
    {
      name: 'Crochet Bracelets', slug: 'crochet-bracelets', category: 7, seller: 'seller_005',
      price: 10, rating: 4.7, reviews: 121, stock: 28, badge: 'Handmade', image: 7,
      short: 'Delicate crochet bracelets with a sliding knot, worked in fine cotton thread.',
      materials: 'Cotton thread, glass beads',
      process: 'Hand-crocheted band with beads',
      dimensions: 'Adjustable', weight: '10 g',
      customization: 'Colour and bead choice',
      care: 'Keep dry'
    },
    {
      name: 'Crochet Necklaces', slug: 'crochet-necklaces', category: 7, seller: 'seller_004',
      price: 18, rating: 4.8, reviews: 84, stock: 15, badge: 'Handmade', isNew: true, image: 8,
      short: 'A statement crochet necklace with a layered pendant, hung on an adjustable cord.',
      materials: 'Cotton thread, wooden beads',
      process: 'Pendant crocheted by hand',
      dimensions: 'Adjustable 45–55 cm', weight: '30 g',
      customization: 'Pendant colour',
      care: 'Keep dry'
    },
    {
      name: 'Crochet Rings', slug: 'crochet-rings', category: 7, seller: 'seller_006',
      price: 8, rating: 4.6, reviews: 96, stock: 30, badge: 'Popular', image: 9,
      short: 'Tiny crochet rings in cheerful colours, worked over a soft adjustable band.',
      materials: 'Cotton thread, adjustable band',
      process: 'Fine crochet worked over a band',
      dimensions: 'Adjustable', weight: '5 g',
      customization: 'Colour on request',
      care: 'Keep dry'
    },

    // --- 9. Doll Clothing & Accessories ---
    {
      name: 'Miniature Outfits', slug: 'miniature-outfits', category: 8, seller: 'seller_005',
      price: 13, rating: 4.7, reviews: 63, stock: 18, badge: 'Handmade', image: 10,
      short: 'Miniature crochet outfit sets sized for popular dolls, including top, skirt and shoes.',
      materials: 'Fine cotton yarn',
      process: 'Hand-crocheted to doll measurements',
      dimensions: 'Fits 30 cm dolls',
      customization: 'Outfit colours',
      care: 'Hand wash cold'
    },
    {
      name: 'Doll Dresses', slug: 'doll-dresses', category: 8, seller: 'seller_004',
      price: 16, rating: 4.8, reviews: 77, stock: 14, badge: 'Bestseller', isNew: true, image: 11,
      short: 'A sweet crochet doll dress with a fitted bodice and a gently flared skirt.',
      materials: 'Cotton yarn',
      process: 'Hand-crocheted in one piece',
      dimensions: 'Fits 30–35 cm dolls',
      customization: 'Colour on request',
      care: 'Hand wash cold'
    },
    {
      name: 'Doll Hats', slug: 'doll-hats', category: 8, seller: 'seller_006',
      price: 9, rating: 4.6, reviews: 92, stock: 22, badge: 'Handmade', image: 12,
      short: 'Tiny crochet doll hats — berets, bonnets and beanies — for dressing up playtime.',
      materials: 'Cotton yarn',
      process: 'Hand-crocheted in the round',
      dimensions: 'Fits 30 cm dolls',
      customization: 'Style and colour',
      care: 'Hand wash cold'
    },
    {
      name: 'Doll Shoes', slug: 'doll-shoes', category: 8, seller: 'seller_005',
      price: 8, rating: 4.5, reviews: 58, stock: 20, badge: 'Handmade', image: 1,
      short: 'Miniature crochet doll shoes with a soft sole and a secure ankle strap.',
      materials: 'Cotton yarn',
      process: 'Hand-crocheted and shaped',
      dimensions: 'Fits 30 cm dolls',
      customization: 'Colour on request',
      care: 'Hand wash cold'
    },

    // --- 10. Home & Desk Organizers ---
    {
      name: 'Pen Holders', slug: 'pen-holders', category: 9, seller: 'seller_004',
      price: 11, rating: 4.7, reviews: 139, stock: 25, badge: 'Handmade', image: 2,
      short: 'A desktop pen holder crocheted in a firm stitch that holds its shape, with a reinforced base.',
      materials: 'Cotton yarn, cardboard base',
      process: 'Hand-crocheted over a reinforced base',
      dimensions: '10 cm tall', weight: '120 g',
      customization: 'Colour on request',
      care: 'Spot clean only'
    },
    {
      name: 'Storage Baskets', slug: 'storage-baskets', category: 9, seller: 'seller_006',
      price: 27, rating: 4.8, reviews: 86, stock: 12, badge: 'Bestseller', image: 3,
      short: 'A sturdy crochet storage basket for shelves and counters, with two integrated handles.',
      materials: 'Cotton macramé cord',
      process: 'Hand-crocheted in a dense stitch',
      dimensions: '22 × 18 cm', weight: '320 g',
      customization: 'Size and colour',
      care: 'Spot clean and reshape'
    },
    {
      name: 'Desk Organizers', slug: 'desk-organizers', category: 9, seller: 'seller_005',
      price: 31, rating: 4.7, reviews: 44, stock: 8, badge: 'Handmade', isNew: true, image: 4,
      short: 'A compartmented crochet desk organizer for pens, clips and small stationery.',
      materials: 'Cotton yarn, stiffening core',
      process: 'Hand-crocheted sections joined by hand',
      dimensions: '24 × 12 × 10 cm', weight: '260 g',
      customization: 'Section layout and colour',
      care: 'Spot clean only'
    },
    {
      name: 'Crochet Hanging Organizers', slug: 'crochet-hanging-organizers', category: 9, seller: 'seller_004',
      price: 24, rating: 4.6, reviews: 67, stock: 11, badge: 'Popular', image: 5,
      short: 'A hanging crochet organizer with pockets for keys, mail and small odds and ends.',
      materials: 'Cotton yarn, wooden ring',
      process: 'Hand-crocheted pockets with hand-tied ties',
      dimensions: '50 × 25 cm', weight: '210 g',
      customization: 'Pocket count and colour',
      care: 'Spot clean only'
    }
  ];

  const pad = n => String(n).padStart(4, '0');

  const CROCHET_PRODUCTS = SEEDS.map((seed, i) => {
    const id = 13 + i;
    const start = (seed.image - 1) % IMAGES.length;
    const image = root + IMAGES[start];
    const gallery = [image, root + IMAGES[(start + 1) % IMAGES.length]];
    const category = CATEGORIES[seed.category];

    const details = {};
    ['materials', 'process', 'dimensions', 'weight', 'customization', 'care', 'packaging'].forEach(key => {
      if (seed[key]) details[key] = seed[key];
    });

    return {
      id,
      slug: seed.slug,
      name: seed.name,
      creator: '',
      sellerId: seed.seller,
      category: category.name,
      categorySlug: category.slug,
      price: seed.price,
      originalPrice: seed.originalPrice || null,
      rating: seed.rating,
      reviews: seed.reviews,
      image,
      badge: seed.badge || 'Handmade',
      description: seed.short,
      isNew: Boolean(seed.isNew),
      sku: `PC-${pad(id)}`,
      stock: seed.stock,
      images: gallery,
      details,
      pageSlug: `pages/products/${seed.slug}.html`
    };
  });

  // Absolute page maps keep links correct from the site root, pages/ and
  // pages/products/ without relying on relative paths.
  window.PC_CATALOG = { categories: CATEGORIES, products: CROCHET_PRODUCTS };
  window.PC_CATEGORY_PAGES = {};
  CATEGORIES.forEach(category => {
    window.PC_CATEGORY_PAGES[category.name] = `${root}pages/${category.slug}.html`;
  });
  window.PC_PRODUCT_PAGES = {};
  CROCHET_PRODUCTS.forEach(product => {
    window.PC_PRODUCT_PAGES[product.id] = root + product.pageSlug;
  });

  // Extend the shared data the rest of the site already uses.
  if (Array.isArray(productsData)) {
    productsData.push(...CROCHET_PRODUCTS);
    if (Array.isArray(sellersData)) sellersData.push(...SELLERS);
    const sellersById = new Map((Array.isArray(sellersData) ? sellersData : []).map(seller => [seller.id, seller]));
    CROCHET_PRODUCTS.forEach(product => {
      const seller = sellersById.get(product.sellerId);
      if (seller) product.creator = seller.shop;
    });
  }
})();
