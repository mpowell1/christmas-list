// ✏️  Edit this file to change your wishlist.
//
// Each item can have:
//   name      (required) what it is
//   brand     shown above the name, e.g. "Patagonia"
//   category  used for the filter buttons, e.g. "Books"
//   priority  1–3. 3 marks it "Most wanted" and lists it first
//   note      size first, then colors or options, then any preference: "Size XL. White or black."
//   link      where to buy it
//   image     a picture URL (or a file in this folder, e.g. "images/mug.jpg")
//   bg        backdrop color behind the photo; match the photo's edges, e.g. "#f2f2f2"
//   fill      true makes a photo with a real scene behind it fill the tile edge to edge
//   pad       true shows the photo smaller, as an object on the backdrop (good for book covers)
//   card      for gift cards without a photo: { label: "Store name", color: "#1c2a3a" }
window.WISHLIST = {
  title: "Michael's Wishlist",
  subtitle: "A few things I'd love this Christmas.",
  footnote: "Sizes and colors are in each note.",
  items: [
    // ---------- Clothing ----------
    {
      name: "Premium Heavyweight Tee",
      brand: "Abercrombie & Fitch",
      category: "Clothing",
      note: "Size XL. White, dark gray, or brown.",
      link: "https://www.abercrombie.com/shop/us/p/premium-heavyweight-20-tee-58965824",
      image: "https://img.abercrombie.com/is/image/anf/KIC_124-5002-00407-100_prod1?policy=product-medium&wid=800&hei=1000",
      bg: "#ebe9ec",
    },
    {
      name: "Essential Popover Hoodie 2.0",
      brand: "Abercrombie & Fitch",
      category: "Clothing",
      note: "Size XL, regular length. Black, dark brown (the first one), or cool gray.",
      link: "https://www.abercrombie.com/shop/us/p/essential-popover-20-hoodie-63459319",
      image: "https://img.abercrombie.com/is/image/anf/KIC_122-6693-01767-422_prod1?policy=product-medium&wid=800&hei=1000",
      bg: "#ebe9ec",
    },
    {
      name: "Classic Retro-X Fleece Jacket",
      brand: "Patagonia",
      category: "Clothing",
      note: "Size XL. Green.",
      link: "https://www.patagonia.com/product/mens-classic-retro-x-fleece-jacket/199346039079.html",
      image: "https://dis.patagonia.com/dw/image/v2/BDJB_PRD/on/demandware.static/-/Sites-patagonia-master/default/dw7c619750/images/hi-res/23057_DNLT.jpg?sw=1000&sh=1000&sfrm=png&q=90&bgcolor=ffffff",
      bg: "#ffffff",
    },
    {
      name: "The Shop Tee",
      brand: "Diamond Cross Ranch",
      category: "Clothing",
      note: "Size XL.",
      link: "https://diamondcrossranch.com/products/wrangler-x-dcr-copy?variant=45199566700719",
      image: "https://cdn.shopify.com/s/files/1/0551/5103/4543/files/DCR_Ecom_LA_Look_6_012.jpg?v=1791836390&width=1000",
      bg: "#bbaba0",
      fill: true,
    },
    {
      name: "Daily Essential Crew Socks (3 pack)",
      brand: "lululemon",
      category: "Clothing",
      note: "Size XL. White.",
      link: "https://shop.lululemon.com/p/unisex-daily-essential-crew-socks-3-pack/amacyxctgy?color=0002&sz=L",
      image: "https://images.lululemon.com/is/image/lululemon/LU9D23S_0002_1?wid=1000&fmt=jpg&qlt=85",
      bg: "#e8e8e8",
    },
    {
      name: "9060",
      brand: "New Balance",
      category: "Clothing",
      note: "Size 12. Reflection with white.",
      link: "https://www.newbalance.com/pd/9060/U9060V1-49464-PMG-NA.html#dwvar_U9060V1-49464-PMG-NA_style=U906027Z&dwvar_U9060V1-49464-PMG-NA_width=D",
      image: "https://nb.scene7.com/is/image/NB/u906027z_nb_02_i?$pdpflexf22x$&qlt=85&fmt=jpg&wid=1200&hei=1200",
      bg: "#f1f1f1",
    },
    {
      name: "Task Coat",
      brand: "Katin",
      category: "Clothing",
      note: "Size L. Denim, not camo.",
      link: "https://katinusa.com/products/task-coat?variant=44207433220230",
      image: "https://cdn.shopify.com/s/files/1/0802/7401/files/katin-fa26-shirt-jackets-task-coat-denim-ecom-flat-lay-01-front-v2.jpg?width=1200",
      bg: "#f2f2f2",
    },
    {
      name: "Scents from Le Labo",
      link: "https://www.lelabofragrances.com/",
      category: "Fragrance",
      note: "Incense, candles, or sample colognes.",
      image: "https://lelabo.ips.photos/lelabo-java/images/skus/J42G01R000__PRODUCT_01--IMG_1200--DISCOVERYSET-616403004.jpg",
      bg: "#767b79",
      fill: true,
    },

    // ---------- Bass gear ----------
    {
      name: "NYXL 50–105 Bass Strings",
      brand: "D'Addario",
      category: "Bass gear",
      note: "Medium gauge, long scale, nickel wound.",
      link: "https://www.sweetwater.com/store/detail/NYXL50105--daddario-nyxl50105-medium-long-scale-nickel-wound-bass-strings-050-105",
      image: "https://media.sweetwater.com/m/products/image/0aded05d4boLdEOPBzWfbEqfOcvkhX6ALJBxlSLi.jpg?quality=82&width=1000&height=1000&fit=bounds&bg-color=ffffff",
      bg: "#ffffff",
    },
    {
      name: "PolyTune 3 Mini",
      brand: "TC Electronic",
      category: "Bass gear",
      note: "Polyphonic tuner pedal.",
      link: "https://www.sweetwater.com/store/detail/PolyTune3Mini--tc-electronic-polytune-3-mini-polyphonic-tuning-pedal",
      image: "https://media.sweetwater.com/m/products/image/022faeb8fcZnjadbfBcqlMeZxtpxh40K3ksGMoMF.jpg?quality=82&width=1000&height=1000&fit=bounds&bg-color=ffffff",
      bg: "#ffffff",
    },
    {
      name: "Tone Hammer V2 Preamp",
      brand: "Aguilar",
      category: "Bass gear",
      note: "Bass preamp and DI pedal.",
      link: "https://www.guitarcenter.com/Aguilar/Tonehammer-V2-Preamp-Bass-Effects-Pedal-Silver-1500000440308.gc",
      image: "https://media.guitarcenter.com/is/image/MMGS7/M15385000001000-00-1000x1000.jpg",
      bg: "#ffffff",
    },
    {
      name: "Rumble 100 Bass Combo Amp (1x12)",
      brand: "Fender",
      category: "Bass gear",
      note: "Ivory.",
      link: "https://www.musiciansfriend.com/amplifiers-effects/fender-rumble-100-100w-1x12-bass-combo-amp-/m16099000001000",
      image: "https://media.musiciansfriend.com/is/image/MMGS7/M16099000001000-00-1000x1000.jpg",
      bg: "#ffffff",
    },

    // ---------- Tech ----------
    {
      name: "AirPods Pro 3",
      brand: "Apple",
      category: "Tech",
      link: "https://www.target.com/p/-/A-85978609",
      image: "https://target.scene7.com/is/image/Target/GUEST_d1b8c229-751b-430b-a0fb-521d7777a784?wid=1200&hei=1200&fmt=pjpeg",
      bg: "#ffffff",
    },

    // ---------- Books ----------
    {
      name: "A Dictionary of Color Combinations",
      brand: "Sanzo Wada",
      category: "Books",
      note: "Volume 1 or 2.",
      link: "https://www.amazon.com/Dictionary-Color-Combinations-Various/dp/4861522471",
      image: "https://m.media-amazon.com/images/I/61CCq+e0vWL._SL1500_.jpg",
      bg: "#efeeec",
      pad: true,
    },
    {
      name: "Sabbath Meditations",
      brand: "Practicing the Way",
      category: "Books",
      link: "https://www.practicingtheway.org/sabbath-meditations",
      image: "https://cdn.prod.website-files.com/6812c045a61160f65f88adf3/6913a2abcb0eb5ed62ab7a35_sabbath-meditations-hero-img.png",
      bg: "#c3bbb5",
      fill: true,
    },
    {
      name: "The Story of Her's",
      brand: "Patrick Breen",
      category: "Books",
      note: "An independent biography of the band.",
      link: "https://www.amazon.com/dp/B0HDG54T1D",
      image: "https://m.media-amazon.com/images/I/71D07CuxRXL._SL1360_.jpg",
      bg: "#efeeec",
      pad: true,
    },

    // ---------- Food ----------
    {
      name: "Chef's knife",
      category: "Food",
      note: "A solid everyday knife.",
      image: "https://cdn.shopify.com/s/files/1/1186/5476/files/Misen2-Web-PDP-Chef_s_Knife-8in-Blue-Gallery-1.png?v=1775249697&width=1000",
      bg: "#f5f5f5",
    },
    {
      name: "Pizza stone",
      category: "Food",
      note: "For the oven.",
      image: "https://www.emilehenryusa.com/cdn/shop/files/7614_34_Burgundy_RidgedPizzaStone_2.png?v=1728601399&width=1000",
      bg: "#ffffff",
    },
    {
      name: "Essential Apron",
      brand: "Hedley & Bennett",
      category: "Food",
      note: "Cider brown.",
      link: "https://www.hedleyandbennett.com/products/cider-brown-essential-apron",
      image: "https://cdn.shopify.com/s/files/1/0187/0608/files/Cider_Brown_Essential_Apron.jpg?v=1754404323&width=1000",
      bg: "#f7f7f7",
    },
    {
      name: "Single origin coffee",
      category: "Food",
      note: "Light roast. I enjoy Onyx, Messenger, and Black & White.",
      image: "https://cdn.shopify.com/s/files/1/1707/3261/files/ecuador_e03747cd-d405-4a2f-94f2-0d102767e6da.webp?v=1771957192&width=1200&format=jpg",
      bg: "#ffffff",
    },

    // ---------- Experiences ----------
    {
      name: "Date night at Death & Co.",
      brand: "Death & Co.",
      category: "Experiences",
      note: "A gift card for the bar.",
      link: "https://www.deathandcompanymarket.com/products/gift-card-brick-mortar?variant=41596783460515",
      image: "https://www.deathandcompanymarket.com/cdn/shop/files/D_C-250-GIFT-CERTIFICATE_1200x1200.jpg?v=1751049590",
      bg: "#f7f7f7",
    },

    // ---------- Hobbies ----------
    {
      name: "Film camera strap",
      category: "Hobbies",
      note: "For my Canon AE-1.",
      image: "https://cdn.shopify.com/s/files/1/2986/1172/files/leash-black-pdp-1-HERO-1.jpg?width=1200",
      bg: "#ffffff",
    },
    {
      name: "Loose Climbing Chalk",
      brand: "FrictionLabs",
      category: "Hobbies",
      link: "https://www.amazon.com/stores/FrictionLabs/page/7D607179-4012-4C92-A56E-986AB4E79459",
      image: "https://shop.frictionlabs.com/cdn/shop/files/2.5_oz_Loose_Chalk_Stocking_Stuffer_Bundle_Shopify.png",
      bg: "#ffffff",
    },

    // ---------- Gift cards ----------
    { name: "Abercrombie & Fitch gift card", category: "Gift cards", card: { label: "Abercrombie & Fitch", color: "#1c2a3a" } },
    { name: "Cabela's or Bass Pro gift card", category: "Gift cards", card: { label: "Cabela's or Bass Pro", color: "#2e3b2a" } },
    { name: "The Spot Louisville gift card", category: "Gift cards", card: { label: "The Spot Louisville", color: "#3a2f2a" } },
  ],
};
