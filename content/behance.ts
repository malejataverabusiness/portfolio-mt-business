// Imágenes en alta de cada proyecto de Behance (behance.net/mtblabs), tomadas de los módulos del proyecto.
// [ruta dentro de project_modules, ancho, alto]. Revisado el 2026-12-03.
const cdn = "https://mir-s3-cdn-cf.behance.net/project_modules/";

const modulos: Record<string, [string, number, number][]> = {
  "cabana-alpina": [["1400_webp/3add87241831361.69604baa61eef.png", 1400, 7180]],
  "upcard": [["1400_webp/8a8418241829125.69603a678c03c.jpg", 1400, 7058]],
  "piezas-graficas-nova": [["max_1200_webp/eecd4f239353155.6927475b55e93.png", 1080, 1080], ["max_1200_webp/e64206239353155.6927475b565de.png", 1080, 1080], ["max_1200_webp/92d79b239353155.6927475b58149.png", 1080, 1080], ["max_1200_webp/3dae42239353155.6927475b57a8d.png", 1080, 1080], ["max_1200_webp/f31a06239353155.6927475b575c4.png", 1080, 1080], ["max_1200_webp/642a94239353155.6927475b5710a.png", 1080, 1080], ["max_1200_webp/91706d239353155.6927475b56a33.png", 1080, 1080]],
  "sitio-web-ecommerce": [["1400_webp/c53d80196617331.662294f949a9c.png", 1400, 767], ["1400_webp/5bc0e6196617331.662294f94a700.png", 1400, 3932], ["1400_webp/2928e0196617331.662294f94a260.png", 1400, 2565]],
  "mascothings-pet-furniture-store": [["1400_webp/16c2a4185922065.656c8c1e4c723.png", 1400, 875]],
  "sitio-web-rethinking-agency": [["1400_webp/6a84c8175337617.64b18fbce491a.png", 1400, 9074], ["1400_webp/e4ec6e175337617.64b18fbce58b7.png", 1400, 6229]],
  "eleden-candles-home-wellness": [["1400_webp/aff6bd185919873.656c8212b867a.png", 1400, 1400], ["1400_webp/887293185919873.656c8212ba151.png", 1400, 1400], ["1400_webp/07fe5d185919873.656c8212b9309.png", 1400, 1030], ["1400_webp/9112d1185919873.656c8212bac9e.png", 1400, 1030]],
  "sitio-web-corez-inmobiliaria": [["1400_webp/73df19149696815.62ebe2e8c17a7.png", 1400, 5478], ["1400_webp/e6283c149696815.62ebe2e8c0e56.png", 1400, 4958]],
  "sitio-web-juan-pablo-gomez": [["1400_webp/97f38a149697561.62ebe5297b044.png", 1400, 7129], ["1400_webp/de1dc0149697561.62ebe5297b604.png", 1400, 5568]],
  "signature-brand": [["1400_webp/c90b82175334963.64b18603a102f.png", 1400, 827], ["1400_webp/ceabf6175334963.64b18603a001c.png", 1400, 930], ["1400_webp/1aa268175334963.64b18603a201e.png", 1400, 2100], ["max_1200_webp/9dbc8b175334963.64b186039f0f0.png", 1000, 1000]],
  "posts-evento-the-carfest": [["1400_webp/24ea34174575649.64a4f5825def7.png", 1400, 943], ["1400_webp/c1b26e174575649.64a4f58195af8.png", 1400, 1981], ["1400_webp/d15db6174575649.64a4f58260141.png", 1400, 954], ["1400_webp/3cb974174575649.64a4f5825cf4d.png", 1400, 949], ["1400_webp/16a0f3174575649.64a4f58262d61.png", 1400, 1981], ["max_1200_webp/18c501174575649.64a4f5818f942.png", 1080, 1350], ["max_1200_webp/fb0eb3174575649.64a4f581935a9.png", 1080, 1350], ["max_1200_webp/bc9a66174575649.64a4f5819190d.png", 1080, 1350], ["max_1200_webp/cc4ad1174575649.64a4f581907b7.png", 1080, 1350], ["max_1200_webp/2ddf16174575649.64a4f581974e4.png", 1080, 1350], ["max_1200_webp/bc8b7a174575649.64a4f58194e68.png", 1080, 1350], ["max_1200_webp/fc7109174575649.64a4f581968b4.png", 1080, 1350], ["max_1200_webp/dcd057174575649.64a4f58194094.png", 1080, 1080], ["max_1200_webp/bb3c22174575649.64a4f58192767.png", 1080, 1080], ["max_1200_webp/b8ba77174575649.64a4f5825efa3.png", 1080, 1350], ["max_1200_webp/c9adc4174575649.64a4f58263a61.png", 1080, 1350], ["max_1200_webp/76c29a174575649.64a4f582649a8.png", 1080, 1350], ["max_1200_webp/ba0fbb174575649.64a4f58261cff.png", 1080, 1350], ["max_1200_webp/84ef0e174575649.64a4f58260e10.png", 1080, 1350], ["max_1200_webp/d6d4da174575649.64a4f582673e5.png", 1080, 1350], ["max_1200_webp/723c2e174575649.64a4f582665c5.png", 1080, 1350], ["max_1200_webp/bbbb55174575649.64a4f5826570b.png", 1080, 1080]],
  "hotel-parnassus": [["1400_webp/68759571283379.5bbfb44ceb7b9.jpg", 1400, 1120], ["1400_webp/43b7e971283379.5bbfb1a525276.jpg", 1400, 2481]],
  "social-media-design": [["1400_webp/25ca54142608527.6269d3d4d4cb7.png", 1400, 1367], ["max_1200_webp/50bdb6142608527.6269d3d4d3f1b.png", 1080, 1080], ["max_1200_webp/84f066142608527.6269d3d4d4542.png", 1080, 1080], ["max_1200_webp/d01917142608527.6269d3d4d52f5.png", 1080, 1080]],
  "rebranding-bbr": [["1400_webp/a2b76f185921721.656c8a986bad8.png", 1400, 1050]],
  "diseno-seccion-perfil": [["1400_webp/f101f1142608059.6269d0cd7c308.png", 1400, 1908]],
  "diseno-interna-recetas": [["1400_webp/ea9b3d142608003.6269d06228f34.png", 1400, 3830]],
  "email-marketing": [["max_1200_webp/a7bc4b142607825.6269cf4820299.png", 1080, 2643], ["max_1200_webp/3afb31142607825.6269cf48207b6.png", 1080, 2643]],
  "copper-home-store-branding": [["1400_webp/3d6f78142190917.6261ef0b7fef7.png", 1400, 933], ["1400_webp/919804142190917.6261ef0b8250d.png", 1400, 2261], ["1400_webp/894d2e142190917.6261ef0b804b6.png", 1400, 2137], ["1400_webp/cb2c26142190917.6261ef0b82d78.png", 1400, 1808], ["1400_webp/8795c3142190917.6261ef0b8105d.png", 1400, 1711], ["1400_webp/83df5e142190917.6261ef0b83cbe.png", 1400, 2100], ["1400_webp/a3e7a9142190917.6261ef0b841d0.png", 1400, 1302], ["1400_webp/ec6c83142190917.6261ef0b8189a.png", 1400, 700], ["1400_webp/9adb40142190917.6261ef0b809fa.png", 1400, 1976], ["max_1200_webp/4f0c27142190917.6261ef0b84ccb.png", 1182, 1182], ["max_1200_webp/5d42a3142190917.6261ef0b848c0.png", 1182, 1182], ["max_1200_webp/cbe3a8142190917.6261ef0b81d4f.png", 751, 1335], ["max_1200_webp/cb7efc142190917.6261ef0b8348b.png", 1200, 1200]],
  "diseno-e-implementacion-de-landing-page": [["1400_webp/d871f4138656605.62214b48f32f8.png", 1400, 500]],
  "diseno-teatro-virtual-fundacion-prolirica-de-antioquia": [["1400_webp/7e23ef138656181.62214922cf958.png", 1400, 787], ["1400_webp/60f87b138656181.62214922d2736.png", 1400, 1333], ["1400_webp/c2a057138656181.62214922d3651.png", 1400, 1333], ["1400_webp/413142138656181.62214922d15ff.png", 1400, 1333], ["1400_webp/0af0db138656181.62214922d2fb5.png", 1400, 1333], ["1400_webp/387d5d138656181.62214922cffa4.png", 1400, 1468], ["1400_webp/aaaba6138656181.62214922d0bf3.png", 1400, 1333], ["1400_webp/7d2299138656181.62214922cf017.png", 1400, 1333]],
  "diseno-sitio-web-kaskey": [["1400_webp/e932ab138655521.622145c66371f.png", 1400, 4608]],
  "diseno-editorial-para-proyecto-de-bien-social-ceff": [["1400_webp/b1764193976663.5e72a4fb63644.jpg", 1400, 1089], ["1400_webp/deb8a893976663.5e72a4fb62e38.jpg", 1400, 1094], ["1400_webp/b4ef4f93976663.5e72a4fb62813.jpg", 1400, 920]],
  "gran-fondo-quindio-strongman": [["max_1200_webp/50c47f71283757.5bbfb3fcbb911.jpg", 782, 1000]],
  "cueros-velez-home": [["1400_webp/a8a41f71283469.5bbfb2d4d6d61.jpg", 1400, 1050], ["1400_webp/2d8e1571283469.5bbfb22b6901b.jpg", 1400, 4773]],
  "esensi": [["1400_webp/3047cf61513359.5a70f36a1513f.png", 1400, 1454], ["1400_webp/2af8fc61513359.5a70f36a15650.png", 1400, 1608], ["1400_webp/07b5a761513359.5a70f36a15b6f.png", 1400, 844]],
  "kotas": [["1400_webp/ca1d9756921227.59c18d18269ac.png", 1400, 875], ["1400_webp/26a70a56921227.59c18d18261bc.png", 1400, 1001], ["1400_webp/9385d156921227.59c18d182659d.png", 1400, 704], ["1400_webp/397cfa56921227.59c18d1826c79.png", 1400, 820], ["1400_webp/2b630756921227.59c18d182700f.png", 1400, 900]],
  "grafty": [["1400_webp/b88e4356184131.59a45202d54bc.png", 1400, 762], ["1400_webp/240e4956184131.59a45202d4f81.png", 1400, 748], ["1400_webp/d9ec6856184131.59a45202d59bf.png", 1400, 527], ["1400_webp/c71dbf56184131.59a45202d4a6a.png", 1400, 1055], ["1400_webp/1fa89f56184131.59a45202d5eaa.png", 1400, 908]],
  "fundacion-oyeme": [["1400_webp/6c4bc254515205.596654f908865.jpg", 1400, 1018], ["1400_webp/488c9c54515205.595e6eebc0f61.jpg", 1400, 974], ["1400_webp/62f35d54515205.595e6eebc1b1e.jpg", 1400, 982], ["1400_webp/9388a654515205.595e6eebc1fcc.jpg", 1400, 508]],
  "boamar-swimwear": [["1400_webp/9114c353051803.592601f060b34.jpg", 1400, 935], ["1400_webp/6afc7053051803.592601f05fbcc.jpg", 1400, 969], ["1400_webp/1c082e53051803.592601f06145d.jpg", 1400, 970], ["1400_webp/a0e8ff53051803.592601f0610d9.jpg", 1400, 1193], ["1400_webp/23e7d153051803.592601f0607db.jpg", 1400, 933]],
  "la-bottega-verde": [["1400_webp/fd6ebb53005159.5924a87071c9c.gif", 1400, 934], ["1400_webp/3c7d4e53005159.5924a9038cb9d.jpg", 1400, 940], ["1400_webp/b9ce9f53005159.5924a870713a5.gif", 1400, 889], ["1400_webp/bf693353005159.5924a8707269d.gif", 1400, 1083], ["1400_webp/98483c53005159.5924a8707207d.gif", 1400, 854], ["max_1200_webp/e711e053005159.5924b655b7cc1.gif", 800, 450]],
  "vista-global": [["1400_webp/ce3d0443301295.57ea8b919c03a.jpg", 1400, 1167], ["1400_webp/20a7b143301295.57ea8b919c7a5.jpg", 1400, 1252], ["1400_webp/9ff37643301295.57ea8b919ccc5.jpg", 1400, 1346], ["1400_webp/2fa30343301295.57ea8b919d6b0.jpg", 1400, 1531]],
};

export type ImagenBehance = { src: string; ancho: number; alto: number };

export function imagenesBehance(slug: string): ImagenBehance[] {
  return (modulos[slug] ?? []).map(([ruta, ancho, alto]) => ({ src: cdn + ruta, ancho, alto }));
}

// Portada de la tarjeta: Behance guarda la miniatura a 404 px; la misma portada existe a 808 px.
export function portadaEnAlta(src?: string) {
  return src?.replace("behance.net/projects/404/", "behance.net/projects/808/");
}


// Año en que se publicó cada proyecto en Behance (fecha de publicación de la galería, revisada el 2026-12-03).
const publicadoEnBehance: Record<string, number> = {
  "43301295": 2016, "53005159": 2017, "53051803": 2017, "54515205": 2017, "56184131": 2017, "56921227": 2017,
  "61513359": 2018, "71283379": 2018, "71283469": 2018, "71283757": 2018, "93976663": 2020,
  "138655521": 2022, "138656181": 2022, "138656605": 2022, "142190917": 2022, "142607825": 2022, "142608003": 2022,
  "142608059": 2022, "142608527": 2022, "149696815": 2022, "149697561": 2022, "174575649": 2023, "175334963": 2023,
  "175337617": 2023, "185919873": 2023, "185921721": 2023, "185922065": 2023, "196617331": 2024, "239353155": 2025,
  "241829125": 2026, "241831361": 2026,
};

export function anioBehance(enlace?: string) {
  const id = enlace?.match(/behance\.net\/gallery\/(\d+)/)?.[1];
  return id ? publicadoEnBehance[id] : undefined;
}
