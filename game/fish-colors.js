// Colour belongs to the animal; rarity remains a separate, consistent UI colour.
// Four stops per fish: shaded back, iridescent flank, lit belly, signature accent.
export const FISH_PALETTES=[
 ['#0d3557','#32b8da','#f3fcff','#ffd166'],['#28337e','#6fb1ff','#eef7ff','#ff8fb1'],
 ['#7a2f10','#f28a34','#ffe2ac','#28d4c8'],['#0a5963','#2fd3bd','#e9fff5','#ffb45e'],
 ['#512a86','#b981ff','#fce9ff','#5ff0e8'],['#085573','#4fd6e8','#f4fffe','#ffd27a'],
 ['#09573f','#34cc8c','#dcffda','#ffe08a'],['#743915','#f2a257','#ffe8c4','#4ee6c7'],
 ['#84153f','#ff6a8a','#ffe4c6','#ffd166'],['#155066','#48c0de','#f5fff1','#ff9e5e'],
 ['#14571c','#79d94a','#f2ffc6','#26e0d0'],['#43287e','#9e8bf4','#fff1e2','#ffcf6b'],
 ['#0b2366','#2f77e8','#dcfdff','#ffb55e'],['#571384','#c65cff','#ffe6ff','#4ef0ff'],
 ['#a52c16','#ff7a44','#fff3c2','#2fe6dc'],['#161b68','#6570ff','#e7f2ff','#ff9fbf'],
 ['#0c1542','#4266c4','#d4ede6','#8cff9e'],['#521a6c','#d06ad0','#f8caf3','#5ff5de'],
 ['#34323c','#b8a878','#fff0c4','#4fe2ce'],['#7d2c0c','#ff9b38','#fff4b2','#ff6f8f'],
 ['#40300c','#e6ae34','#ffea9c','#ffbe4a'],['#61220c','#ff8a48','#ffe9c4','#5fd8ff'],
 ['#28155f','#8b6af4','#f0deff','#ffd36b'],['#123a5e','#4f96c2','#ecfff6','#ffc98a'],
 ['#244766','#9cdeee','#ffffff','#ffd9a0'],['#15235a','#6f94f4','#f1e0ff','#ff8f6a'],
 ['#050a1f','#2c3f8c','#bce0ec','#8affc4'],['#641330','#ff5a76','#ffe6b4','#ffd36b'],
 ['#17395e','#5fc0e2','#f4ffec','#ffb87a'],['#16246b','#5f9dff','#fff4c8','#ff7a9a']
];
export function fishPalette(f){return FISH_PALETTES[f.id]||FISH_PALETTES[0];}
