// Color belongs to the animal; rarity remains a separate, consistent UI color.
export const FISH_PALETTES=[
 ['#215c83','#65dfd3','#e1ffbf','#ffc36b'],['#34498b','#a3c9ff','#f1e9ff','#ffaece'],
 ['#a85129','#f2b36b','#ffe4af','#67d5c6'],['#166a75','#4acebb','#caffeb','#ffae80'],
 ['#755295','#bca2f4','#f3dcff','#8bf0ef'],['#1b778a','#8ad9e8','#e9ffe6','#f1c476'],
 ['#165d64','#43c7a1','#b8f1ac','#f8ce7a'],['#80513d','#e6ab77','#ffe3b8','#6bdcc1'],
 ['#a44462','#fb8b98','#ffe0bd','#8df0d9'],['#24697e','#78c6d6','#eaf7d3','#ff9f6e'],
 ['#39734b','#99d966','#ebffc0','#6bdedc'],['#664ca0','#aa9bdc','#f6e0d4','#f3c771'],
 ['#234b86','#558bd7','#c5f7ee','#ffc58a'],['#713fa0','#c88aee','#f9dcff','#87e9fa'],
 ['#b95f42','#f5ac77','#fff4be','#76dbe9'],['#384d9b','#9597ef','#e3f2ff','#ffbbce'],
 ['#263f73','#648fd0','#bfe8dc','#a5ffb5'],['#764785','#ca87c7','#f2c8ee','#80f5e1'],
 ['#5e5760','#b7ae94','#fae6ba','#85e2d1'],['#ad593d','#f7b26a','#fff2b0','#ed8e99'],
 ['#33365d','#a17e56','#ffe3a0','#ffbd58'],['#9c4a47','#e99568','#ffe8b5','#81d7e0'],
 ['#5c4386','#a882ce','#eacdf1','#ffd08a'],['#245b79','#72acc1','#e5eacf','#edc086'],
 ['#487084','#b2ddd9','#f4fff3','#91baff'],['#47367d','#a37cda','#efd9fc','#74eff4'],
 ['#172d58','#486b9d','#b7d9e8','#98ffde'],['#9a5541','#dcaa60','#fff2b6','#f39b91'],
 ['#244e7a','#6facc9','#edffe9','#ffc69c'],['#476384','#8bd7dd','#fff3ba','#fcac7b']
];
export function fishPalette(f){return FISH_PALETTES[f.id]||FISH_PALETTES[0];}
