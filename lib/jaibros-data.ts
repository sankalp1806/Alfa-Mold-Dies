export interface ProductVariant {
  id: number;
  title: string;
  price: string;
  numericPrice: number;
  sku: string;
  available: boolean;
}

export interface Product {
  id: number;
  title: string;
  vendor: string;
  url: string;
  image: string;
  rating: number;
  reviewCount: number;
  price: string;
  numericPrice: number;
  wasPrice: string;
  badge: string;
  type: string;
  brand: string;
  inStock: boolean;
  variants: ProductVariant[];
}

export interface SubCollection {
  name: string;
  href: string;
  image: string;
}

export const SUB_COLLECTIONS: SubCollection[] = [
  {
    "name": "Ballnose (55 HRC)",
    "href": "/collections/ballnose-55-hrc",
    "image": "https://www.jaibros.com/cdn/shop/files/ballnose-55-hrc_07f9d533-d945-446f-ae36-76cd0aff5a18.jpg?format=webp&v=1732516200"
  },
  {
    "name": "Endmill - 55 HRC",
    "href": "/collections/endmill-55-hrc",
    "image": "https://www.jaibros.com/cdn/shop/files/endill-55-hrc_0a33cfcd-2a09-44ce-9e9e-910c09de0ab5.jpg?format=webp&v=1732516379"
  },
  {
    "name": "Endmill (3 Flute) DLC",
    "href": "/collections/endmill-3-flute-dlc",
    "image": "https://www.jaibros.com/cdn/shop/files/endmil-dlc-coated.jpg?format=webp&v=1732516648"
  },
  {
    "name": "Endmill (65 HRC)",
    "href": "/collections/endmill-65-hrc",
    "image": "https://www.jaibros.com/cdn/shop/files/endmill-65-hrc_352c7a0c-e81b-4046-b4e7-204652547ade.jpg?format=webp&v=1732516685"
  },
  {
    "name": "Ballnose (65 HRC)",
    "href": "/collections/ballnose-65-hrc",
    "image": "https://www.jaibros.com/cdn/shop/files/ballnose-65-hrc_741c4cfb-967f-479f-b86e-ca6e00ca47f8.jpg?format=webp&v=1732516769"
  },
  {
    "name": "Uncoated End & Ball",
    "href": "/collections/uncoated-end-ball",
    "image": "https://www.jaibros.com/cdn/shop/files/un-coated-endmill_34468385-cfc2-43b6-a69d-35e7ee5b11f1.jpg?format=webp&v=1732516877"
  },
  {
    "name": "5 & 6 Flute Endmills",
    "href": "/collections/5-6-flute-endmills",
    "image": "https://www.jaibros.com/cdn/shop/files/5-_-6-endmill_cc296545-e135-45a6-a912-125aa9754cf3.jpg?format=webp&v=1732516926"
  },
  {
    "name": "Micro Endmill Ballnose",
    "href": "/collections/micro-endmill-ballnose",
    "image": "https://www.jaibros.com/cdn/shop/files/micro-wndmill_6b669cca-919b-4498-87b9-8356d6f18350.jpg?format=webp&v=1732517323"
  },
  {
    "name": "Single Flute Endmill",
    "href": "/collections/single-flute-endmill",
    "image": "https://www.jaibros.com/cdn/shop/files/single-flute-endmill_5b9e376f-742b-4c03-bcf6-dce9e3b32fed.jpg?format=webp&v=1732517363"
  },
  {
    "name": "Long Neck Cutters",
    "href": "/collections/long-neck-cutters",
    "image": "https://www.jaibros.com/cdn/shop/files/long-neck-cutter_89e68f43-40bd-425b-9273-204da4854761.jpg?format=webp&v=1732517414"
  },
  {
    "name": "Rougher Endmills",
    "href": "/collections/rough-endmills",
    "image": "https://www.jaibros.com/cdn/shop/files/rougher-endmill_260478fe-637b-423b-82fa-6234988540fd.jpg?format=webp&v=1732517456"
  },
  {
    "name": "Corner Radius Endmill",
    "href": "/collections/corner-radius-endmill",
    "image": "https://www.jaibros.com/cdn/shop/files/corener-radius.jpg?format=webp&v=1732517533"
  },
  {
    "name": "Non Standard Endmills",
    "href": "/collections/non-standard-endmills",
    "image": "https://www.jaibros.com/cdn/shop/files/non-standard-endmill_938a1665-3a10-481d-a883-2b21dce2c2cf.jpg?format=webp&v=1732517574"
  },
  {
    "name": "Endmill 2 Flute",
    "href": "/collections/endmill-2-flute",
    "image": "https://www.jaibros.com/cdn/shop/files/endmill-2-flute_38599dbe-20c6-4a8a-9643-42223c6781b4.jpg?format=webp&v=1732517651"
  },
  {
    "name": "Ballnose 4 Flute (55HRC)",
    "href": "/collections/ballnose-4-flute-55hrc",
    "image": "https://www.jaibros.com/cdn/shop/files/ballnose-4-flute-_-55-hrc_ad38ec80-3298-4ec6-a749-d40b103a39ac.jpg?format=webp&v=1732517752"
  },
  {
    "name": "HRC63(Nano Coated)",
    "href": "/collections/hrc63nano-coated",
    "image": "https://www.jaibros.com/cdn/shop/files/HRC-NANO-CAOTED.jpg?format=webp&v=1732517828"
  }
];

export const PRODUCTS: Product[] = [
  {
    "id": 1,
    "title": "6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-6mm-in-6mm-shank-flute-length-18-mm-4-flutes-total-length-is-50-75-100-150-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmill_169d7972-113b-4a1d-afaa-119da0a93e28.jpg?v=1757079048&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 816.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39396190781617,
        "title": "6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM - 50 LONG PACK OF 2",
        "price": "₹ 1,145.00",
        "numericPrice": 1145,
        "sku": "JBRS0499",
        "available": true
      },
      {
        "id": 47211468390655,
        "title": "6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM - 75 LONG",
        "price": "₹ 816.00",
        "numericPrice": 816,
        "sku": "JBRS0500",
        "available": true
      },
      {
        "id": 47211468423423,
        "title": "6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM - 100 LONG",
        "price": "₹ 1,138.00",
        "numericPrice": 1138,
        "sku": "JBRS0501",
        "available": true
      },
      {
        "id": 47211468456191,
        "title": "6mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 50/75/100/150 MM - 150 LONG",
        "price": "₹ 1,663.00",
        "numericPrice": 1663,
        "sku": "JBRS0502",
        "available": true
      }
    ],
    "numericPrice": 816
  },
  {
    "id": 2,
    "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-8-mm-in-8-mm-shank-flute-length-20-mm-4-flutes-total-length-is-60-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/8mmCarbideEndmillJBRS0507.jpg?v=1757079044&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 1,170.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39396257464497,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - 60 LONG",
        "price": "₹ 1,170.00",
        "numericPrice": 1170,
        "sku": "JBRS0503",
        "available": true
      },
      {
        "id": 47211468226815,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - Extra Flute length 24 mm total 60 mm long",
        "price": "₹ 1,678.00",
        "numericPrice": 1678,
        "sku": "JBRS3234",
        "available": true
      },
      {
        "id": 47211468259583,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - 75 LONG",
        "price": "₹ 2,124.00",
        "numericPrice": 2124,
        "sku": "JBRS0504",
        "available": true
      },
      {
        "id": 47211468292351,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - 100 LONG",
        "price": "₹ 1,866.00",
        "numericPrice": 1866,
        "sku": "JBRS0505",
        "available": true
      },
      {
        "id": 47211468325119,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - 150 LONG",
        "price": "₹ 2,855.00",
        "numericPrice": 2855,
        "sku": "JBRS0506",
        "available": true
      },
      {
        "id": 47211468357887,
        "title": "8mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 60/75/100/150/200 MM - 200 LONG",
        "price": "₹ 7,609.00",
        "numericPrice": 7609,
        "sku": "JBRS0507",
        "available": true
      }
    ],
    "numericPrice": 1170
  },
  {
    "id": 3,
    "title": "4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long.",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-4-mm-4-flutes-4-mm-shank-flute-length-10-mm-total-length-is-50-mm-75-mm-100-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmill_27dc2228-6153-4cf4-b541-09f031eb67b5.jpg?v=1757079050&width=460",
    "rating": 4,
    "reviewCount": 1,
    "price": "₹ 526.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39395996565681,
        "title": "4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long. - 50 LONG PACK OF 2",
        "price": "₹ 758.00",
        "numericPrice": 758,
        "sku": "JBRS0493",
        "available": true
      },
      {
        "id": 47211468652799,
        "title": "4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long. - 75 LONG PACK OF 1",
        "price": "₹ 872.00",
        "numericPrice": 872,
        "sku": "JBRS0494",
        "available": true
      },
      {
        "id": 47211468685567,
        "title": "4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long. - 100 LONG PACK OF 1",
        "price": "₹ 526.00",
        "numericPrice": 526,
        "sku": "JBRS0495",
        "available": true
      },
      {
        "id": 47211468718335,
        "title": "4 mm Carbide Endmill 55 HRC 4 Flutes 50/75/100 long. - Extra Flute Length 12 mm total length 50 MM -PACK OF 2",
        "price": "₹ 958.00",
        "numericPrice": 958,
        "sku": "JBRS3233",
        "available": true
      }
    ],
    "numericPrice": 526
  },
  {
    "id": 4,
    "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-10-mm-in-10-mm-shank-flute-length-30-mm-4-flutes-total-length-is-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/JBRS0511.jpg?v=1757079041&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 2,055.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39396304519345,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - 75 LONG",
        "price": "₹ 2,055.00",
        "numericPrice": 2055,
        "sku": "JBRS0508",
        "available": true
      },
      {
        "id": 47211468030207,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - 100 LONG",
        "price": "₹ 2,945.00",
        "numericPrice": 2945,
        "sku": "JBRS0509",
        "available": true
      },
      {
        "id": 47211468062975,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - 150 LONG",
        "price": "₹ 4,402.00",
        "numericPrice": 4402,
        "sku": "JBRS0510",
        "available": true
      },
      {
        "id": 47211468095743,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - 200 LONG",
        "price": "₹ 10,848.00",
        "numericPrice": 10848,
        "sku": "JBRS0511",
        "available": true
      },
      {
        "id": 47211468128511,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - Extra long flute length 30 mm total length 75 mm",
        "price": "₹ 3,425.00",
        "numericPrice": 3425,
        "sku": "JBRS3235",
        "available": true
      },
      {
        "id": 47211468161279,
        "title": "10 mm Carbide Endmill 55 HRC 10 Mm Shank 4 Flutes Total Length Is 75/100/150/200 MM - Extra Long Flute Length 50 mm total length 100 mm",
        "price": "₹ 4,861.00",
        "numericPrice": 4861,
        "sku": "JBRS3462",
        "available": true
      }
    ],
    "numericPrice": 2055
  },
  {
    "id": 5,
    "title": "3mm Carbide Endmill tabikut 55 HRC",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-3-mm-4-flutes-3-4-mm-shank-flute-length-6-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmilltabikut.jpg?v=1757079052&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 658.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39395870965937,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3mm In 3 mm Shank Pack of  2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0491",
        "available": true
      },
      {
        "id": 47211468751103,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3mm In 4 mm Shank Pack of 2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0492",
        "available": true
      },
      {
        "id": 47211468783871,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3mm In 3 mm Shank 75 Long Pack of 1",
        "price": "₹ 872.00",
        "numericPrice": 872,
        "sku": "JBRS0559",
        "available": true
      },
      {
        "id": 47211468816639,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3mm In 4 mm Shank 75 Long Pack of 1",
        "price": "₹ 972.00",
        "numericPrice": 972,
        "sku": "JBRS3405",
        "available": true
      },
      {
        "id": 47211468849407,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3 mm in 3 mm Shank 100 Long Pack of 1",
        "price": "₹ 1,056.00",
        "numericPrice": 1056,
        "sku": "JBRS0560",
        "available": true
      },
      {
        "id": 47211468882175,
        "title": "3mm Carbide Endmill tabikut 55 HRC - 3 mm in 4 mm Shank 100 Long pack of 1",
        "price": "₹ 1,056.00",
        "numericPrice": 1056,
        "sku": "JBRS3232",
        "available": true
      }
    ],
    "numericPrice": 658
  },
  {
    "id": 6,
    "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-12-mm-in-12-mm-shank-flute-length-20-mm-4-flutes-total-length-is-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmillJBRS0515.jpg?v=1757079039&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 3,112.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39396317757617,
        "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM - 75 LONG",
        "price": "₹ 3,112.00",
        "numericPrice": 3112,
        "sku": "JBRS0512",
        "available": true
      },
      {
        "id": 47211467833599,
        "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM - 100 LONG",
        "price": "₹ 4,168.00",
        "numericPrice": 4168,
        "sku": "JBRS0513",
        "available": true
      },
      {
        "id": 47211467866367,
        "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM - 150 LONG",
        "price": "₹ 6,236.00",
        "numericPrice": 6236,
        "sku": "JBRS0514",
        "available": true
      },
      {
        "id": 47211467899135,
        "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM - 200 LONG",
        "price": "₹ 12,560.00",
        "numericPrice": 12560,
        "sku": "JBRS0515",
        "available": true
      },
      {
        "id": 47211467931903,
        "title": "12 mm Carbide Endmill 55 HRC 4 Flutes Total Length Is 75/100/150/200 MM - Flute Length 50 mm Total length 100 MM",
        "price": "₹ 3,895.00",
        "numericPrice": 3895,
        "sku": "JBRS3463",
        "available": true
      }
    ],
    "numericPrice": 3112
  },
  {
    "id": 7,
    "title": "5mm Carbide Endmill 55 HRC 5 mm Shank 4 Flutes Total Length Is 50/75/100 MM Pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-5-mm-in-5-mm-shank-flute-length-15-mm-4-flutes-total-length-is-50-75-100-150-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/JBRS0496_26da8151-ed72-47a4-bafe-0aedec4fcb85.jpg?v=1757079049&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 500.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 39396069015729,
        "title": "5mm Carbide Endmill 55 HRC 5 mm Shank 4 Flutes Total Length Is 50/75/100 MM Pack of 1 - 50MM LONG",
        "price": "₹ 500.00",
        "numericPrice": 500,
        "sku": "JBRS0496",
        "available": true
      },
      {
        "id": 47211468521727,
        "title": "5mm Carbide Endmill 55 HRC 5 mm Shank 4 Flutes Total Length Is 50/75/100 MM Pack of 1 - 75MM LONG",
        "price": "₹ 816.00",
        "numericPrice": 816,
        "sku": "JBRS0497",
        "available": true
      },
      {
        "id": 47211468554495,
        "title": "5mm Carbide Endmill 55 HRC 5 mm Shank 4 Flutes Total Length Is 50/75/100 MM Pack of 1 - 100MM LONG",
        "price": "₹ 2,026.00",
        "numericPrice": 2026,
        "sku": "JBRS0498",
        "available": true
      }
    ],
    "numericPrice": 500
  },
  {
    "id": 8,
    "title": "2 mm Carbide Endmill 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-2-mm-4-flutes-4-mm-shank-flute-length-4-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/2mmCarbideEndmill_9a65f6f1-1af8-4133-967d-1484f2c785df.jpg?v=1757079057&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 658.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39395829481649,
        "title": "2 mm Carbide Endmill 55 HRC PACK OF 2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0489",
        "available": true
      }
    ],
    "numericPrice": 658
  },
  {
    "id": 9,
    "title": "6 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 6 MM Flute Length 12 Mm Total Length Is 50/75/100 Mm",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/6-mm-carbide-ballnose-55-hrc-2-flutes-shank-6-mm-flute-length-12-mm-total-length-is-50-75-100-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0536_42b3524a-5961-4db3-96e7-2509bbcf02ff.png?v=1757079020&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 586.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403496112305,
        "title": "6 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 6 MM Flute Length 12 Mm Total Length Is 50/75/100 Mm - 50 LONG",
        "price": "₹ 586.00",
        "numericPrice": 586,
        "sku": "JBRS0536",
        "available": true
      },
      {
        "id": 47211467243775,
        "title": "6 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 6 MM Flute Length 12 Mm Total Length Is 50/75/100 Mm - 75 LONG",
        "price": "₹ 922.00",
        "numericPrice": 922,
        "sku": "JBRS0537",
        "available": true
      },
      {
        "id": 47211467276543,
        "title": "6 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 6 MM Flute Length 12 Mm Total Length Is 50/75/100 Mm - 100 LONG",
        "price": "₹ 1,182.00",
        "numericPrice": 1182,
        "sku": "JBRS0538",
        "available": true
      },
      {
        "id": 47211467309311,
        "title": "6 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 6 MM Flute Length 12 Mm Total Length Is 50/75/100 Mm - 150 LONG",
        "price": "₹ 2,691.00",
        "numericPrice": 2691,
        "sku": "JBRS0539",
        "available": true
      }
    ],
    "numericPrice": 586
  },
  {
    "id": 10,
    "title": "4 mm Carbide Ballnose 55 HRC 2 flutes Tabikut",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/4-mm-carbide-ballnose-55-hrc-2-flutes-shank-4mm-flute-length-8-mm-total-length-is-50-75-100-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0530_424a772c-bd49-4817-8317-f9a20e314495.png?v=1757079024&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 584.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403435491505,
        "title": "4 mm Carbide Ballnose 55 HRC 2 flutes Tabikut - 50 LONG PACK OF 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0530",
        "available": true
      },
      {
        "id": 47211467407615,
        "title": "4 mm Carbide Ballnose 55 HRC 2 flutes Tabikut - 75 LONG PACK OF 1",
        "price": "₹ 712.00",
        "numericPrice": 712,
        "sku": "JBRS0531",
        "available": true
      },
      {
        "id": 47211467440383,
        "title": "4 mm Carbide Ballnose 55 HRC 2 flutes Tabikut - 100 LONG PACK OF 1",
        "price": "₹ 870.00",
        "numericPrice": 870,
        "sku": "JBRS0532",
        "available": true
      }
    ],
    "numericPrice": 584
  },
  {
    "id": 11,
    "title": "1 mm Carbide Endmill 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-1-mm-4-flutes-4-mm-shank-flute-length-2-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmill.jpg?v=1757079060&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 658.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39395724394673,
        "title": "1 mm Carbide Endmill 55 HRC PACK OF 2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0487",
        "available": true
      }
    ],
    "numericPrice": 658
  },
  {
    "id": 12,
    "title": "1.5 mm Carbide Endmill 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-1-5-mm-4-flutes-4-mm-shank-flute-length-3-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmill_7b60e5a9-99fe-4d76-ba3e-a113d50bedab.jpg?v=1757079059&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 658.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39395809657009,
        "title": "1.5 mm Carbide Endmill 55 HRC PACK OF 2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0488",
        "available": true
      }
    ],
    "numericPrice": 658
  },
  {
    "id": 13,
    "title": "3 mm Carbide Ballnose 55 HRC  50/75/100 2 Flutes tabikut",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/3-mm-carbide-ballnose-55-hrc-2-flutes-shank-3-4mm-flute-length-6-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/3mmCarbideBallnose55HRC.jpg?v=1757079027&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 584.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403387551921,
        "title": "3 mm Carbide Ballnose 55 HRC  50/75/100 2 Flutes tabikut - 3MM IN 3MM SHANK PACK OF 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0526",
        "available": true
      },
      {
        "id": 47211467473151,
        "title": "3 mm Carbide Ballnose 55 HRC  50/75/100 2 Flutes tabikut - 3MM IN 4MM SHANK PACK OF 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0527",
        "available": true
      },
      {
        "id": 47211467505919,
        "title": "3 mm Carbide Ballnose 55 HRC  50/75/100 2 Flutes tabikut - 3MM IN 3MM SHANK 75 LONG PACK OF 1",
        "price": "₹ 712.00",
        "numericPrice": 712,
        "sku": "JBRS0528",
        "available": true
      },
      {
        "id": 47211467538687,
        "title": "3 mm Carbide Ballnose 55 HRC  50/75/100 2 Flutes tabikut - 3MM IN 3MM SHANK 100 LONG PACK OF 1",
        "price": "₹ 870.00",
        "numericPrice": 870,
        "sku": "JBRS0562",
        "available": true
      }
    ],
    "numericPrice": 584
  },
  {
    "id": 14,
    "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/8-mm-carbide-ballnose-55-hrc-2-flutes-shank-8-mm-flute-length-16-mm-total-length-is-60-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0540_1c0a9669-8e61-493c-8a93-212f1d9f051b.png?v=1757079018&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 1,519.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 39403518623921,
        "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm - 60 LONG",
        "price": "₹ 1,583.00",
        "numericPrice": 1583,
        "sku": "JBRS0540",
        "available": true
      },
      {
        "id": 47211467112703,
        "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm - 75 LONG",
        "price": "₹ 1,519.00",
        "numericPrice": 1519,
        "sku": "JBRS0541",
        "available": true
      },
      {
        "id": 47211467145471,
        "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm - 100 LONG",
        "price": "₹ 3,034.00",
        "numericPrice": 3034,
        "sku": "JBRS0542",
        "available": true
      },
      {
        "id": 47211467178239,
        "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm - 150 LONG",
        "price": "₹ 3,804.00",
        "numericPrice": 3804,
        "sku": "JBRS0543",
        "available": true
      },
      {
        "id": 47211467211007,
        "title": "8 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 8 MM Flute Length 16 Mm Total Length Is 60/75/100/150/200 Mm - 200 LONG",
        "price": "₹ 5,234.00",
        "numericPrice": 5234,
        "sku": "JBRS0544",
        "available": true
      }
    ],
    "numericPrice": 1519
  },
  {
    "id": 15,
    "title": "2 Mm Carbide Ballnose 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/2-mm-carbide-ballnose-55-hrc-2-mm-2-flutes-4-mm-shank-flute-length-4-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0524_645c5f8d-48a6-4ffe-bdb6-324b47e46b1c.png?v=1757079030&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 584.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403336859825,
        "title": "2 Mm Carbide Ballnose 55 HRC PACK OF 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0524",
        "available": true
      }
    ],
    "numericPrice": 584
  },
  {
    "id": 16,
    "title": "8 mm Carbide Endmill 60 HRC 4 Flutes pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/8-mm-carbide-endmill-60-hrc-4-flutes",
    "image": "https://www.jaibros.com/cdn/shop/products/jpeg_cdff2dc2-4565-44b8-ac68-4addbdcfb1fa.jpg?v=1757078994&width=460",
    "rating": 4,
    "reviewCount": 1,
    "price": "₹ 1,593.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 42071742415103,
        "title": "8 mm Carbide Endmill 60 HRC 4 Flutes pack of 1 - 60 MM LONG FLUTE LENGTH 20MM",
        "price": "₹ 1,593.00",
        "numericPrice": 1593,
        "sku": "JBRS1231",
        "available": true
      },
      {
        "id": 47211462066431,
        "title": "8 mm Carbide Endmill 60 HRC 4 Flutes pack of 1 - 75 MM LONG FLUTE LENGTH 25MM",
        "price": "₹ 2,096.00",
        "numericPrice": 2096,
        "sku": "JBRS3149",
        "available": true
      },
      {
        "id": 47211462099199,
        "title": "8 mm Carbide Endmill 60 HRC 4 Flutes pack of 1 - 100 MM LONG FLUTE LENGTH 35MM",
        "price": "₹ 2,775.00",
        "numericPrice": 2775,
        "sku": "JBRS1367",
        "available": true
      }
    ],
    "numericPrice": 1593
  },
  {
    "id": 17,
    "title": "1 mm Carbide Ballnose 55 Hrc Pack Of 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/1-mm-carbide-ballnose-55-hrc-1-mm-4-flutes-4-mm-shank-flute-length-2-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0522_88daea7a-8843-4588-8e48-fec8301581b2.png?v=1757079032&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 584.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403295506609,
        "title": "1 mm Carbide Ballnose 55 Hrc Pack Of 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0522",
        "available": true
      }
    ],
    "numericPrice": 584
  },
  {
    "id": 18,
    "title": "4mm Carbide Endmill 60 HRC 4 Flutes",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-60-hrc-4-mm-4-flutes-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/4mmCarbideEndmill60HRC.jpg?v=1757078997&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 592.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 44308277461247,
        "title": "4mm Carbide Endmill 60 HRC 4 Flutes - 50 mm long pack of 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS1229",
        "available": true
      },
      {
        "id": 47211462230271,
        "title": "4mm Carbide Endmill 60 HRC 4 Flutes - 75 mm long pack of 1",
        "price": "₹ 592.00",
        "numericPrice": 592,
        "sku": "JBRS3148",
        "available": true
      }
    ],
    "numericPrice": 592
  },
  {
    "id": 19,
    "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/corner-radius-endmill-6-mm-in-0-5-and-1-mm-radius-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0484-_1.jpg?v=1757078909&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 1,079.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43685469978879,
        "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5 MM 50mm long",
        "price": "₹ 1,079.00",
        "numericPrice": 1079,
        "sku": "JBRS2026",
        "available": true
      },
      {
        "id": 47211452399871,
        "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 MM 50 mm long",
        "price": "₹ 1,079.00",
        "numericPrice": 1079,
        "sku": "JBRS2027",
        "available": true
      },
      {
        "id": 47211452432639,
        "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5 mm 75 mm long",
        "price": "₹ 1,319.00",
        "numericPrice": 1319,
        "sku": "JBRS3240",
        "available": true
      },
      {
        "id": 47211452465407,
        "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm 75 mm long",
        "price": "₹ 1,319.00",
        "numericPrice": 1319,
        "sku": "JBRS3241",
        "available": true
      },
      {
        "id": 47211452498175,
        "title": "Corner Radius Endmill 6 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm 100 mm long",
        "price": "₹ 1,710.00",
        "numericPrice": 1710,
        "sku": "JBRS3242",
        "available": true
      }
    ],
    "numericPrice": 1079
  },
  {
    "id": 20,
    "title": "10 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 10 MM Flute Length 20 Mm Total Length Is 75/100/150/200 Mm",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/10-mm-carbide-ballnose-55-hrc-2-flutes-shank-10-mm-flute-length-20-mm-total-length-is-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0545_59d8df17-c2b5-4dac-8e37-1ab2b542f776.png?v=1757079016&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 3,061.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403531698353,
        "title": "10 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 10 MM Flute Length 20 Mm Total Length Is 75/100/150/200 Mm - 75 LONG",
        "price": "₹ 3,061.00",
        "numericPrice": 3061,
        "sku": "JBRS0545",
        "available": true
      },
      {
        "id": 47211467014399,
        "title": "10 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 10 MM Flute Length 20 Mm Total Length Is 75/100/150/200 Mm - 100 LONG",
        "price": "₹ 4,723.00",
        "numericPrice": 4723,
        "sku": "JBRS0546",
        "available": true
      },
      {
        "id": 47211467047167,
        "title": "10 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 10 MM Flute Length 20 Mm Total Length Is 75/100/150/200 Mm - 150 LONG",
        "price": "₹ 5,871.00",
        "numericPrice": 5871,
        "sku": "JBRS0547",
        "available": true
      },
      {
        "id": 47211467079935,
        "title": "10 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 10 MM Flute Length 20 Mm Total Length Is 75/100/150/200 Mm - 200 LONG",
        "price": "₹ 7,917.00",
        "numericPrice": 7917,
        "sku": "JBRS0548",
        "available": true
      }
    ],
    "numericPrice": 3061
  },
  {
    "id": 21,
    "title": "2.5 mm Carbide Endmill 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-2-5-mm-4-flutes-4-mm-shank-flute-length-5-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/CarbideEndmill55HRC.jpg?v=1757079055&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 658.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 39395848913073,
        "title": "2.5 mm Carbide Endmill 55 HRC PACK OF 2",
        "price": "₹ 658.00",
        "numericPrice": 658,
        "sku": "JBRS0490",
        "available": true
      }
    ],
    "numericPrice": 658
  },
  {
    "id": 22,
    "title": "5 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 5 MM Flute Length 10 Mm Total Length Is 50/75/100 Mm",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/5-mm-carbide-ballnose-55-hrc-2-flutes-shank-5-mm-flute-length-10-mm-total-length-is-50-75-100-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0533_f7fe7cff-6e9f-460d-9413-7d5517f81099.png?v=1757079022&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 792.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403457839281,
        "title": "5 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 5 MM Flute Length 10 Mm Total Length Is 50/75/100 Mm - 50 LONG",
        "price": "₹ 792.00",
        "numericPrice": 792,
        "sku": "JBRS0533",
        "available": true
      },
      {
        "id": 47211467342079,
        "title": "5 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 5 MM Flute Length 10 Mm Total Length Is 50/75/100 Mm - 75 LONG",
        "price": "₹ 1,318.00",
        "numericPrice": 1318,
        "sku": "JBRS0534",
        "available": true
      },
      {
        "id": 47211467374847,
        "title": "5 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 5 MM Flute Length 10 Mm Total Length Is 50/75/100 Mm - 100 LONG",
        "price": "₹ 1,768.00",
        "numericPrice": 1768,
        "sku": "JBRS0535",
        "available": true
      }
    ],
    "numericPrice": 792
  },
  {
    "id": 23,
    "title": "16 mm Carbide Endmill 55 HRC 16 MM In 16 mm Shank  4 Flutes Total Length Is 100/150/200 MM",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/16-mm-carbide-endmill-55-hrc-16-mm-in-16-mm-shank-4-flutes-total-length-is-100-150-mm",
    "image": "https://www.jaibros.com/cdn/shop/products/16mmCarbideEndmillJBRS0517_d44d9807-1d43-4a97-bdfd-4fc45a45eff9.jpg?v=1757079037&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 6,995.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39396363403441,
        "title": "16 mm Carbide Endmill 55 HRC 16 MM In 16 mm Shank  4 Flutes Total Length Is 100/150/200 MM - 100 LONG",
        "price": "₹ 6,995.00",
        "numericPrice": 6995,
        "sku": "JBRS0516",
        "available": true
      },
      {
        "id": 47211467735295,
        "title": "16 mm Carbide Endmill 55 HRC 16 MM In 16 mm Shank  4 Flutes Total Length Is 100/150/200 MM - 150 LONG",
        "price": "₹ 11,017.00",
        "numericPrice": 11017,
        "sku": "JBRS0517",
        "available": true
      },
      {
        "id": 47211467768063,
        "title": "16 mm Carbide Endmill 55 HRC 16 MM In 16 mm Shank  4 Flutes Total Length Is 100/150/200 MM - 200 LONG",
        "price": "₹ 24,168.00",
        "numericPrice": 24168,
        "sku": "JBRS2234",
        "available": true
      }
    ],
    "numericPrice": 6995
  },
  {
    "id": 24,
    "title": "Micro Endmill 0.5 Mm 4mm Shank 2 Flutes (60 HRC)",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/micro-endmill-0-5-mm-4mm-shank-60-hrc-2-flutes",
    "image": "https://www.jaibros.com/cdn/shop/products/MicroEndmill_5882935e-7f22-46a0-854c-1a7a1607933d.jpg?v=1757079001&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 750.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 40576136511665,
        "title": "Micro Endmill 0.5 Mm 4mm Shank 2 Flutes (60 HRC)",
        "price": "₹ 750.00",
        "numericPrice": 750,
        "sku": "JBRS1226",
        "available": true
      }
    ],
    "numericPrice": 750
  },
  {
    "id": 25,
    "title": "3 Mm -3/4mm SHANK Carbide Endmill 60 HRC 4 Flutes",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/1-mm-carbide-endmill-60-hrc-4-flutes-pack-of-3",
    "image": "https://www.jaibros.com/cdn/shop/products/jpeg_5602649a-57dc-486a-b05d-984e5481ba35.jpg?v=1757078983&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 650.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43793527374079,
        "title": "3 Mm -3/4mm SHANK Carbide Endmill 60 HRC 4 Flutes - 3 mm in 3mm shank pack of 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS1247",
        "available": true
      },
      {
        "id": 47211461705983,
        "title": "3 Mm -3/4mm SHANK Carbide Endmill 60 HRC 4 Flutes - 3 mm in 4 mm shank pack of 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS2112",
        "available": true
      },
      {
        "id": 47211461738751,
        "title": "3 Mm -3/4mm SHANK Carbide Endmill 60 HRC 4 Flutes - 3 mm in 3 mm shank 75 mm long pack of 1",
        "price": "₹ 650.00",
        "numericPrice": 650,
        "sku": "JBRS3147",
        "available": true
      },
      {
        "id": 47211461771519,
        "title": "3 Mm -3/4mm SHANK Carbide Endmill 60 HRC 4 Flutes - 3 mm in 4 mm shank 75 mm long pack of 1",
        "price": "₹ 650.00",
        "numericPrice": 650,
        "sku": "JBRS3350",
        "available": true
      }
    ],
    "numericPrice": 650
  },
  {
    "id": 26,
    "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/taper-ballnose-2-mm-with-6-mm-shank-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/R220D650L-Copy.png?v=1757078864&width=460",
    "rating": 4.5,
    "reviewCount": 3,
    "price": "₹ 956.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 46784711753983,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 1 mm 25 flute 50 total Length",
        "price": "₹ 956.00",
        "numericPrice": 956,
        "sku": "JBRS4171",
        "available": true
      },
      {
        "id": 46784711786751,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 2 mm 25 flute 50 total length",
        "price": "₹ 956.00",
        "numericPrice": 956,
        "sku": "JBRS2523",
        "available": true
      },
      {
        "id": 46784711819519,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 3 mm 25 flute 50 total length",
        "price": "₹ 956.00",
        "numericPrice": 956,
        "sku": "JBRS4172",
        "available": true
      },
      {
        "id": 46784711852287,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 4 mm 25 flute 50 total length",
        "price": "₹ 956.00",
        "numericPrice": 956,
        "sku": "JBRS4173",
        "available": true
      },
      {
        "id": 46784711885055,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 1 mm 40 flute 75 total length",
        "price": "₹ 1,673.00",
        "numericPrice": 1673,
        "sku": "JBRS4174",
        "available": true
      },
      {
        "id": 46784711917823,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 2 mm 40 flute 75 total length",
        "price": "₹ 1,673.00",
        "numericPrice": 1673,
        "sku": "JBRS4175",
        "available": true
      },
      {
        "id": 46784711950591,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 3 mm 40 flute 75 total length",
        "price": "₹ 1,673.00",
        "numericPrice": 1673,
        "sku": "JBRS4176",
        "available": true
      },
      {
        "id": 46784711983359,
        "title": "Taper ballnose 1,2,3,4 mm with 6 mm shank 2 flutes pack of 1 - 4 mm 40 flute 75 total length",
        "price": "₹ 1,673.00",
        "numericPrice": 1673,
        "sku": "JBRS4177",
        "available": true
      }
    ],
    "numericPrice": 956
  },
  {
    "id": 27,
    "title": "6 mm 2 flute cutter 45/55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/2-flute-6-mm-cutter-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-2_3_d166a290-075d-4175-b5a6-ecb0c6f2b1f9.png?v=1757078856&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 310.00",
    "wasPrice": "",
    "badge": "",
    "type": "2 flute carbide cutter",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 45763512008959,
        "title": "6 mm 2 flute cutter 45/55 hrc pack of 1 - 55 HRC BRONZE COATED 50 LONG",
        "price": "₹ 330.00",
        "numericPrice": 330,
        "sku": "JBRS3056",
        "available": true
      },
      {
        "id": 47211445289215,
        "title": "6 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC BLACK COATED 50 LONG",
        "price": "₹ 310.00",
        "numericPrice": 310,
        "sku": "JBRS3372",
        "available": true
      },
      {
        "id": 47211445321983,
        "title": "6 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC PURPLE COATED 50 LONG",
        "price": "₹ 310.00",
        "numericPrice": 310,
        "sku": "JBRS3373",
        "available": true
      },
      {
        "id": 47211445354751,
        "title": "6 mm 2 flute cutter 45/55 hrc pack of 1 - 55 HRC BRONZE COATED 150 LONG",
        "price": "₹ 850.00",
        "numericPrice": 850,
        "sku": "JBRS3580",
        "available": true
      },
      {
        "id": 47211445387519,
        "title": "6 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC Purple CORNER RADIUS 0.5 -150 long",
        "price": "₹ 850.00",
        "numericPrice": 850,
        "sku": "JBRS3581",
        "available": true
      }
    ],
    "numericPrice": 310
  },
  {
    "id": 28,
    "title": "10 mm Carbide Endmill 60 HRC 4 Flutes",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/10-mm-carbide-endmill-60-hrc-4-flutes",
    "image": "https://www.jaibros.com/cdn/shop/products/10mmCarbideEndmill.jpg?v=1757078992&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 3,130.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 42071750279423,
        "title": "10 mm Carbide Endmill 60 HRC 4 Flutes - 75MM LONG FLUTE LENGTH 25MM",
        "price": "₹ 3,130.00",
        "numericPrice": 3130,
        "sku": "JBRS1232",
        "available": true
      },
      {
        "id": 47211461968127,
        "title": "10 mm Carbide Endmill 60 HRC 4 Flutes - 100MM LONG FLUTE LENGTH 40MM",
        "price": "₹ 4,279.00",
        "numericPrice": 4279,
        "sku": "JBRS1368",
        "available": true
      }
    ],
    "numericPrice": 3130
  },
  {
    "id": 29,
    "title": "1.5 Mm Carbide Ballnose 55 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/1-5-mm-carbide-ballnose-55-hrc-1-5-mm-2-flutes-4-mm-shank-flute-length-3-mm-total-length-is-50-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0523_6d30abc3-2b2b-4973-981f-d2d59947b2a6.png?v=1757079031&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 584.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403328012465,
        "title": "1.5 Mm Carbide Ballnose 55 HRC PACK OF 2",
        "price": "₹ 584.00",
        "numericPrice": 584,
        "sku": "JBRS0523",
        "available": true
      }
    ],
    "numericPrice": 584
  },
  {
    "id": 30,
    "title": "Corner Radius Endmill 8 mm in 0.5 and 1 mm radius pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/corner-radius-endmill-8-mm-in-0-5-and-1-mm-radius-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0486-Copy.png?v=1757078908&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 1,679.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43685481742591,
        "title": "Corner Radius Endmill 8 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5 mm-60 mm long",
        "price": "₹ 1,679.00",
        "numericPrice": 1679,
        "sku": "JBRS2028",
        "available": true
      },
      {
        "id": 47211452334335,
        "title": "Corner Radius Endmill 8 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm-60 mm long",
        "price": "₹ 1,679.00",
        "numericPrice": 1679,
        "sku": "JBRS2029",
        "available": true
      },
      {
        "id": 47211452367103,
        "title": "Corner Radius Endmill 8 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm -75 mm long",
        "price": "₹ 1,799.00",
        "numericPrice": 1799,
        "sku": "JBRS3243",
        "available": true
      }
    ],
    "numericPrice": 1679
  },
  {
    "id": 31,
    "title": "Corner Radius Endmill 4 mm in 0.5 and 1 mm radius pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/corner-radius-endmill-4-mm-in-0-5-and-1-mm-radius-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0483-_1.jpg?v=1757078912&width=460",
    "rating": 4,
    "reviewCount": 1,
    "price": "₹ 612.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43685451923711,
        "title": "Corner Radius Endmill 4 mm in 0.5 and 1 mm radius pack of 1 - RADIUS 0.5 MM",
        "price": "₹ 612.00",
        "numericPrice": 612,
        "sku": "JBRS2024",
        "available": true
      },
      {
        "id": 47211452530943,
        "title": "Corner Radius Endmill 4 mm in 0.5 and 1 mm radius pack of 1 - RADIUS 1 MM",
        "price": "₹ 612.00",
        "numericPrice": 612,
        "sku": "JBRS2025",
        "available": true
      }
    ],
    "numericPrice": 612
  },
  {
    "id": 32,
    "title": "6 MM Carbide Endmill 60 HRC  4 Flutes",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/6-mm-carbide-endmill-60-hrc-4-mm-4-flutes-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/6MMCarbideEndmill.jpg?v=1757078996&width=460",
    "rating": 5,
    "reviewCount": 1,
    "price": "₹ 1,210.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43907177808127,
        "title": "6 MM Carbide Endmill 60 HRC  4 Flutes - 50 mm long pack of 2",
        "price": "₹ 1,536.00",
        "numericPrice": 1536,
        "sku": "JBRS1230",
        "available": true
      },
      {
        "id": 47211462164735,
        "title": "6 MM Carbide Endmill 60 HRC  4 Flutes - 75 mm long pack of 1",
        "price": "₹ 1,210.00",
        "numericPrice": 1210,
        "sku": "JBRS2302",
        "available": true
      }
    ],
    "numericPrice": 1210
  },
  {
    "id": 33,
    "title": "6mm 3 flute endmill 50/75 mm long DLC coated pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/6mm-3-flute-endmill-50-75-mm-long-dlc-coated-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0100---Copy.jpg-_1.jpg?v=1757078899&width=460",
    "rating": 4.5,
    "reviewCount": 3,
    "price": "₹ 591.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43779973742847,
        "title": "6mm 3 flute endmill 50/75 mm long DLC coated pack of 1 - 50 mm Long",
        "price": "₹ 591.00",
        "numericPrice": 591,
        "sku": "JBRS2100",
        "available": true
      },
      {
        "id": 47211451252991,
        "title": "6mm 3 flute endmill 50/75 mm long DLC coated pack of 1 - 75 mm Long",
        "price": "₹ 924.00",
        "numericPrice": 924,
        "sku": "JBRS2101",
        "available": true
      },
      {
        "id": 47211451285759,
        "title": "6mm 3 flute endmill 50/75 mm long DLC coated pack of 1 - 100 mm Long",
        "price": "₹ 1,214.00",
        "numericPrice": 1214,
        "sku": "JBRS3048",
        "available": true
      },
      {
        "id": 47211451318527,
        "title": "6mm 3 flute endmill 50/75 mm long DLC coated pack of 1 - 150 MM Long",
        "price": "₹ 1,930.00",
        "numericPrice": 1930,
        "sku": "JBRS2394",
        "available": true
      }
    ],
    "numericPrice": 591
  },
  {
    "id": 34,
    "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/corner-radius-endmill-10-mm-in-0-5-and-1-mm-radius-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0488-_1.jpg?v=1757078906&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 2,519.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43685490458879,
        "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5mm x 75 mm long",
        "price": "₹ 2,519.00",
        "numericPrice": 2519,
        "sku": "JBRS2030",
        "available": true
      },
      {
        "id": 47211452170495,
        "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm x75 mm long",
        "price": "₹ 2,519.00",
        "numericPrice": 2519,
        "sku": "JBRS2031",
        "available": true
      },
      {
        "id": 47211452203263,
        "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5 mm x 100 mm long",
        "price": "₹ 2,879.00",
        "numericPrice": 2879,
        "sku": "JBRS3406",
        "available": true
      },
      {
        "id": 47211452236031,
        "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1 - Radius 1 mm x 100 mm long",
        "price": "₹ 2,879.00",
        "numericPrice": 2879,
        "sku": "JBRS3446",
        "available": true
      },
      {
        "id": 48143952871679,
        "title": "Corner Radius Endmill 10 mm in 0.5 and 1 mm radius pack of 1 - Radius 0.5 mm x100 mm Long Extra Flute Length 50 mm",
        "price": "₹ 2,879.00",
        "numericPrice": 2879,
        "sku": "JBRS4759",
        "available": true
      }
    ],
    "numericPrice": 2519
  },
  {
    "id": 35,
    "title": "3mm Carbide Ballnose 60 HRC Shank 3 mm and 4 mm pack of 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/3mm-carbide-ballnose-60-hrc-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/3mmCarbideBallnose60HRC.jpg?v=1757078977&width=460",
    "rating": 4.5,
    "reviewCount": 3,
    "price": "₹ 945.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 60 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 42420766802175,
        "title": "3mm Carbide Ballnose 60 HRC Shank 3 mm and 4 mm pack of 2 - 3MM IN 3MM SHANK PACK OF 2",
        "price": "₹ 945.00",
        "numericPrice": 945,
        "sku": "JBRS1253",
        "available": true
      },
      {
        "id": 47211461673215,
        "title": "3mm Carbide Ballnose 60 HRC Shank 3 mm and 4 mm pack of 2 - 3MM IN 4MM SHANK PACK OF 2",
        "price": "₹ 945.00",
        "numericPrice": 945,
        "sku": "JBRS1252",
        "available": true
      }
    ],
    "numericPrice": 945
  },
  {
    "id": 36,
    "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/copy-of-rib-cutter-endmill-1-5-mm-4-flute-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-1_a43afa68-f39a-4caa-a672-893cda47890e.png?v=1757078921&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 1,199.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43617757036799,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 10 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1904",
        "available": true
      },
      {
        "id": 47211456823551,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 12 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1905",
        "available": true
      },
      {
        "id": 47211456856319,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 14 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1906",
        "available": true
      },
      {
        "id": 47211456889087,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 16 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1907",
        "available": true
      },
      {
        "id": 47211456921855,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 20 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS2414",
        "available": true
      },
      {
        "id": 47211456954623,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 10 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3973",
        "available": true
      },
      {
        "id": 47211456987391,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 14 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3974",
        "available": true
      },
      {
        "id": 47211457020159,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 16 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3975",
        "available": true
      },
      {
        "id": 47211457052927,
        "title": "Rib Cutter endmill 2 mm- 2/4 flute 55 hrc pack of 1 - 2 mm 20 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3976",
        "available": true
      }
    ],
    "numericPrice": 1199
  },
  {
    "id": 37,
    "title": "12mm Carbide Endmill 60 HRC 4 Flutes",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/12mm-carbide-endmill-60-hrc-4-flutes",
    "image": "https://www.jaibros.com/cdn/shop/products/jpeg_a70c960e-d37b-4c96-886c-2f12bf3f38bf.jpg?v=1757078991&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 4,724.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 42559182307583,
        "title": "12mm Carbide Endmill 60 HRC 4 Flutes - 75MM LONG",
        "price": "₹ 4,724.00",
        "numericPrice": 4724,
        "sku": "JBRS1233",
        "available": true
      },
      {
        "id": 47211461935359,
        "title": "12mm Carbide Endmill 60 HRC 4 Flutes - 100 MM LONG",
        "price": "₹ 6,021.00",
        "numericPrice": 6021,
        "sku": "JBRS1521",
        "available": true
      }
    ],
    "numericPrice": 4724
  },
  {
    "id": 38,
    "title": "12 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 12 MM Flute Length 24 Mm",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/12-mm-carbide-ballnose-55-hrc-2-flutes-shank-12-mm-flute-length-24-mm-total-length-is-75-100-150-200-mm",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS0549_0ca4da38-fa15-4a03-9c8a-0b7b90343677.png?v=1757079013&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 4,433.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 39403543363761,
        "title": "12 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 12 MM Flute Length 24 Mm - 75 LONG",
        "price": "₹ 4,433.00",
        "numericPrice": 4433,
        "sku": "JBRS0549",
        "available": true
      },
      {
        "id": 47211466916095,
        "title": "12 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 12 MM Flute Length 24 Mm - 100 LONG",
        "price": "₹ 6,703.00",
        "numericPrice": 6703,
        "sku": "JBRS0550",
        "available": true
      },
      {
        "id": 47211466948863,
        "title": "12 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 12 MM Flute Length 24 Mm - 150 LONG",
        "price": "₹ 6,312.00",
        "numericPrice": 6312,
        "sku": "JBRS0551",
        "available": true
      },
      {
        "id": 47211466981631,
        "title": "12 Mm Carbide Ballnose 55 HRC 2 Flutes ,Shank 12 MM Flute Length 24 Mm - 200 LONG",
        "price": "₹ 9,423.00",
        "numericPrice": 9423,
        "sku": "JBRS0552",
        "available": true
      }
    ],
    "numericPrice": 4433
  },
  {
    "id": 39,
    "title": "8mm 3 flute endmill 60/100 mm long DLC coated pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/8mm-3-flute-endmill-50-75-mm-long-dlc-coated-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/DSC_0097---JPG-_1.jpg?v=1757078898&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 1,202.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43779975479551,
        "title": "8mm 3 flute endmill 60/100 mm long DLC coated pack of 1 - 60 mm Long",
        "price": "₹ 1,202.00",
        "numericPrice": 1202,
        "sku": "JBRS2102",
        "available": true
      },
      {
        "id": 47211451187455,
        "title": "8mm 3 flute endmill 60/100 mm long DLC coated pack of 1 - 100 mm Long",
        "price": "₹ 3,241.00",
        "numericPrice": 3241,
        "sku": "JBRS2103",
        "available": true
      },
      {
        "id": 47211451220223,
        "title": "8mm 3 flute endmill 60/100 mm long DLC coated pack of 1 - 150 mm Long",
        "price": "₹ 3,184.00",
        "numericPrice": 3184,
        "sku": "JBRS2395",
        "available": true
      }
    ],
    "numericPrice": 1202
  },
  {
    "id": 40,
    "title": "1 mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/1-mm-carbide-endmill-60-hrc-4-flutes-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/1mmCarbideEndmill.jpg?v=1757078988&width=460",
    "rating": 4.5,
    "reviewCount": 2,
    "price": "₹ 736.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 40785428807857,
        "title": "1 mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS1243",
        "available": true
      }
    ],
    "numericPrice": 736
  },
  {
    "id": 41,
    "title": "8 mm 2 flute cutter 45/55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/2-flute-8-mm-cutter-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-1_2_90dad0b4-8610-441c-a84f-1ec9191efa9d.png?v=1757078859&width=460",
    "rating": 4.5,
    "reviewCount": 3,
    "price": "₹ 693.00",
    "wasPrice": "",
    "badge": "",
    "type": "2 flute carbide cutter",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 44731813363967,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC PURPLE -50 MM LONG",
        "price": "₹ 693.00",
        "numericPrice": 693,
        "sku": "JBRS3264",
        "available": true
      },
      {
        "id": 47211445420287,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 55 HRC BRONZE -50 MM LONG",
        "price": "₹ 693.00",
        "numericPrice": 693,
        "sku": "JBRS3057",
        "available": true
      },
      {
        "id": 47211445453055,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC BLACK -50 MM LONG",
        "price": "₹ 693.00",
        "numericPrice": 693,
        "sku": "JBRS3351",
        "available": true
      },
      {
        "id": 47211445485823,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC PURPLE - 75 MM LONG FL-24",
        "price": "₹ 850.00",
        "numericPrice": 850,
        "sku": "JBRS3352",
        "available": true
      },
      {
        "id": 47211445518591,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 55 HRC BRONZE - 75 MM LONG FL-24",
        "price": "₹ 850.00",
        "numericPrice": 850,
        "sku": "JBRS3353",
        "available": true
      },
      {
        "id": 47211445551359,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC PURPLE -100 MM LONG",
        "price": "₹ 1,190.00",
        "numericPrice": 1190,
        "sku": "JBRS3354",
        "available": true
      },
      {
        "id": 47211445584127,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 55 HRC BRONZE 150 MM LONG",
        "price": "₹ 1,332.00",
        "numericPrice": 1332,
        "sku": "JBRS3559",
        "available": true
      },
      {
        "id": 47211445616895,
        "title": "8 mm 2 flute cutter 45/55 hrc pack of 1 - 45 HRC Corner Radius 1.0mm - 150 LONG",
        "price": "₹ 1,332.00",
        "numericPrice": 1332,
        "sku": "JBRS3585",
        "available": true
      }
    ],
    "numericPrice": 693
  },
  {
    "id": 42,
    "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/copy-of-rib-cutter-endmill-1-mm-4-flute-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-1_828a12f7-5105-4928-8dcc-744beb07018a.png?v=1757078922&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 1,199.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 43617747632383,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 8 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1899",
        "available": true
      },
      {
        "id": 47211457085695,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 10 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1900",
        "available": true
      },
      {
        "id": 47211457118463,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 12 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1901",
        "available": true
      },
      {
        "id": 47211457151231,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 14 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1902",
        "available": true
      },
      {
        "id": 47211457183999,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 16 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1903",
        "available": true
      },
      {
        "id": 47211457216767,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 12 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3970",
        "available": true
      },
      {
        "id": 47211457249535,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 14 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3971",
        "available": true
      },
      {
        "id": 47211457282303,
        "title": "Rib Cutter endmill 1.5 mm- 2/4 flute 55 hrc pack of 1 - 1.5 mm 16 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3972",
        "available": true
      }
    ],
    "numericPrice": 1199
  },
  {
    "id": 43,
    "title": "2 Mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/2-mm-carbide-endmill-60-hrc-4-flutes-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/2MmCarbideEndmill.jpg?v=1757078986&width=460",
    "rating": 4.5,
    "reviewCount": 5,
    "price": "₹ 736.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 40785472159921,
        "title": "2 Mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS1245",
        "available": true
      }
    ],
    "numericPrice": 736
  },
  {
    "id": 44,
    "title": "3 mm Carbide Ballnose 2FLUTES/ 45 HRC PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/3-mm-carbide-ballnose-2flutes-45-hrc-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/files/JBRS1327.jpg?v=1757078954&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 380.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 42052578083071,
        "title": "3 mm Carbide Ballnose 2FLUTES/ 45 HRC PACK OF 2 - 3 MM SHANK",
        "price": "₹ 380.00",
        "numericPrice": 380,
        "sku": "JBRS1327",
        "available": true
      },
      {
        "id": 47211460886783,
        "title": "3 mm Carbide Ballnose 2FLUTES/ 45 HRC PACK OF 2 - 4 MM SHANK",
        "price": "₹ 380.00",
        "numericPrice": 380,
        "sku": "JBRS1328",
        "available": true
      }
    ],
    "numericPrice": 380
  },
  {
    "id": 45,
    "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/rib-cutter-endmill-1-mm-with-diffrent-lengths-4-flute-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-1_ead29dd2-85fa-47ec-b460-0761ff47149a.png?v=1757078926&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 1,199.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43617745305855,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 8 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1896",
        "available": true
      },
      {
        "id": 47211457315071,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 10 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1897",
        "available": true
      },
      {
        "id": 47211457347839,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 12 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS1898",
        "available": true
      },
      {
        "id": 47211457380607,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 14 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3197",
        "available": true
      },
      {
        "id": 47211457413375,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 16 mm long -4 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3198",
        "available": true
      },
      {
        "id": 47211457446143,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 8 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3968",
        "available": true
      },
      {
        "id": 47211457478911,
        "title": "Rib Cutter endmill 1 mm- 2/4 flute 55 hrc pack of 1 - 1 mm 16 mm long -2 flutes",
        "price": "₹ 1,199.00",
        "numericPrice": 1199,
        "sku": "JBRS3969",
        "available": true
      }
    ],
    "numericPrice": 1199
  },
  {
    "id": 46,
    "title": "1.5 Mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/1-5-mm-carbide-endmill-60-hrc-4-flutes-pack-of-2",
    "image": "https://www.jaibros.com/cdn/shop/products/1.5MmCarbideEndmill.jpg?v=1757078987&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 736.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 40785460101297,
        "title": "1.5 Mm Carbide Endmill 60 HRC 4 Flutes , PACK OF 2",
        "price": "₹ 736.00",
        "numericPrice": 736,
        "sku": "JBRS1244",
        "available": true
      }
    ],
    "numericPrice": 736
  },
  {
    "id": 47,
    "title": "Micro Endmill 0.3 Mm 4mm Shank 2 Flutes (60 HRC)",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/micro-endmill-0-3-mm-4mm-shank-60-hrc-2-flutes",
    "image": "https://www.jaibros.com/cdn/shop/products/MicroEndmill.jpg?v=1757079002&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 750.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 40576116588721,
        "title": "Micro Endmill 0.3 Mm 4mm Shank 2 Flutes (60 HRC)",
        "price": "₹ 750.00",
        "numericPrice": 750,
        "sku": "JBRS1225",
        "available": true
      }
    ],
    "numericPrice": 750
  },
  {
    "id": 48,
    "title": "5 ENDMILL IN 6 mm Shank 50 long pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/carbide-endmill-55-hrc-5-mm-4-flutes-6-mm-shank-50-75-and-100-long",
    "image": "https://www.jaibros.com/cdn/shop/products/JBRS0291_405b99b8-517e-4814-ad18-9c9560c3f958.jpg?v=1757079064&width=460",
    "rating": 4.5,
    "reviewCount": 3,
    "price": "₹ 480.00",
    "wasPrice": "",
    "badge": "",
    "type": "CARBIDE ENDMILL 55 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 38178826354865,
        "title": "5 ENDMILL IN 6 mm Shank 50 long pack of 1 - 50 MM LONG",
        "price": "₹ 480.00",
        "numericPrice": 480,
        "sku": "JBRS0291",
        "available": true
      }
    ],
    "numericPrice": 480
  },
  {
    "id": 49,
    "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/copy-of-rib-cutter-endmill-2-mm-4-flute-55-hrc-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/files/Untitled-1-Recovered_6d5074a8-e887-46e0-b26b-615a76f7cd9f.png?v=1757078919&width=460",
    "rating": 4.5,
    "reviewCount": 1,
    "price": "₹ 1,152.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Ballnose 55 HRC",
    "brand": "Tabikut",
    "inStock": false,
    "variants": [
      {
        "id": 43617766441215,
        "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1 - 2 mm 10 mm long",
        "price": "₹ 1,152.00",
        "numericPrice": 1152,
        "sku": "JBRS1908",
        "available": true
      },
      {
        "id": 47211456692479,
        "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1 - 2 mm 12 mm long",
        "price": "₹ 1,152.00",
        "numericPrice": 1152,
        "sku": "JBRS1909",
        "available": true
      },
      {
        "id": 47211456725247,
        "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1 - 2 mm 14 mm long",
        "price": "₹ 1,152.00",
        "numericPrice": 1152,
        "sku": "JBRS1910",
        "available": true
      },
      {
        "id": 47211456758015,
        "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1 - 2 mm 16 mm long",
        "price": "₹ 1,152.00",
        "numericPrice": 1152,
        "sku": "JBRS3207",
        "available": true
      },
      {
        "id": 47211456790783,
        "title": "Rib Cutter ballnose 2 mm- 2 flute 55 hrc pack of 1 - 2 mm 20 mm long",
        "price": "₹ 1,380.00",
        "numericPrice": 1380,
        "sku": "JBRS3208",
        "available": true
      }
    ],
    "numericPrice": 1152
  },
  {
    "id": 50,
    "title": "5mm Carbide Endmill 60 HRC 4 Flutes pack of 1",
    "vendor": "Tabikut | HMRPL",
    "url": "/products/5-mm-carbide-endmill-60-hrc-4-flutes-pack-of-1",
    "image": "https://www.jaibros.com/cdn/shop/products/jpeg_929730e2-34dc-4daa-89da-3f2b8e52b9dd.jpg?v=1757078889&width=460",
    "rating": 4.5,
    "reviewCount": 4,
    "price": "₹ 768.00",
    "wasPrice": "",
    "badge": "",
    "type": "Carbide Endmill 60 HRC",
    "brand": "Tabikut",
    "inStock": true,
    "variants": [
      {
        "id": 43834440286463,
        "title": "5mm Carbide Endmill 60 HRC 4 Flutes pack of 1 - 50MM LONG FLUTE LENGTH 15MM",
        "price": "₹ 768.00",
        "numericPrice": 768,
        "sku": "JBRS2246",
        "available": true
      },
      {
        "id": 47211449942271,
        "title": "5mm Carbide Endmill 60 HRC 4 Flutes pack of 1 - 75MM LONG FLUTE LENGTH 21MM",
        "price": "₹ 1,210.00",
        "numericPrice": 1210,
        "sku": "JBRS2247",
        "available": true
      }
    ],
    "numericPrice": 768
  }
];
