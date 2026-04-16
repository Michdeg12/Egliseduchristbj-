'use strict';
/* ═══════════════════════════════════════════════════
   ÉGLISE DU CHRIST AU BÉNIN — script.js 2025
   Modules : CONFIG · AUTH · DATA · MAP · DASHBOARD
             ACTIVITÉS · PDF · RAPPORT · UI
═══════════════════════════════════════════════════ */

/* ════════════════════════════
   MODULE : CONFIG / ZONES
════════════════════════════ */
const ZONES = [
  { id:'zone1',  label:'Zone 1 — Cotonou',          region:'Cotonou',           coord:'Firmin MELE',         hash:'eaaa95c089f976aa946d8ea42fc282b556007c3cd2d393187e4680787f09b1ce' },
  { id:'zone2',  label:'Zone 2 — Ab-Calavi 1',      region:'Abomey-Calavi',     coord:'Gervais ADJAHOUINOU', hash:'eb066178f5344145cc0e3a724463d40189e5569a498282179a91ae5833422287' },
  { id:'zone3',  label:'Zone 3 — Ab-Calavi 2',      region:'Abomey-Calavi',     coord:'Didier GUIDIBI',      hash:'e758f62c1812c8fc42a767ecb1a89ce4bd937ca42886c05b5540ca7cf1af7085' },
  { id:'zone4',  label:'Zone 4 — Ouémé-Plateau',    region:'Ouémé',             coord:'Mathias HOUNKLIN',    hash:'5e37e65a0aa32de9c13842ed0c471329884e01c61056444d4404dc7be2f10419' },
  { id:'zone5',  label:'Zone 5 — Tori/Allada/Zê',   region:'Atlantique Sud',    coord:'Marcel TOGBE',        hash:'be4ea771bf1d195e4a0c07fb44e0e1c576ab3d04558222f47b1b502e056d317e' },
  { id:'zone6',  label:'Zone 6 — Mono',             region:'Mono',              coord:'Marcel ADJASSE',      hash:'70ef54db5f3a018f3cc3ae5bc93c7e3d0f07f0c42aaa9c0f5deaab8024f1fc22' },
  { id:'zone7',  label:'Zone 7 — Couffo',           region:'Couffo',            coord:'Gilles NATABOU',      hash:'6b497d70103730222adb9f05c9f6dc7c589203a186478683d552a6b2f169fffe' },
  { id:'zone8',  label:'Zone 8 — Zou',              region:'Zou',               coord:'Joseph WANVOEGBE',    hash:'3df7b0c9ff4161db901a48932c11ede7ecf7298f8eb680e84b6d5ab9bc844b43' },
  { id:'zone9',  label:'Zone 9 — Les Collines 1',   region:'Les Collines',      coord:'Pascal DJEDATIN',     hash:'09559c72a7393a6a1dc4026dd2e2c75d38adfaf69240818427de949e3d2c9846' },
  { id:'zone10', label:'Zone 10 — Les Collines 2',  region:'Les Collines',      coord:'André ASSOGBA',       hash:'e3b1854c1c7dcceef631f879600be9cdcc45c33a91868b5e76b599db6c381d72' },
  { id:'zone11', label:'Zone 11 — Borgou/Alibori',  region:'Borgou/Alibori',    coord:'Daniel BARKA',        hash:'0ca234d93e19480344481ab0cf9933b71382e40965bc0ab1baf72b2817b0c932' },
  { id:'zone12', label:'Zone 12 — Atacora/Donga',   region:'Atacora/Donga',     coord:'YAGO Félicien',       hash:'be90ad66fdaa3dc9f15ce7e8a3b6d566131bbd1f08857b677ba6f6b678aa9167' },
];

/* Codes originaux (distribuer aux coordinateurs hors du code) :
   zone1→ZONE1-2025, zone2→ZONE2-2025, zone3→ZONE3-2025,
   zone4→ZONE4-2025, zone5→ZONE5-2025, zone6→ZONE6-2025,
   zone7→ZONE7-2025, zone8→ZONE8-2025, zone9→ZONE9-2025,
   zone10→ZONE10-2025, zone11→ZONE11-2025, zone12→ZONE12-2025 */

const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

/* ════════════════════════════
   MODULE : DONNÉES INITIALES (PDF)
════════════════════════════ */
const SEED_ASSEMBLIES = [
  // Zone 1 — Cotonou
  {zone:'zone1',n:1, assemblee:'Vêdoko',          evangeliste:'TODEGO Achille',       contact:'0197882183', hommes:18, femmes:16, enfants:18, collecte:12000, lat:6.3703, lng:2.3912, ville:'Cotonou'},
  {zone:'zone1',n:2, assemblee:'Agla',             evangeliste:'MELE Firmin',           contact:'0195867133', hommes:12, femmes:25, enfants:22, collecte:13000, lat:6.3600, lng:2.3800, ville:'Cotonou'},
  {zone:'zone1',n:3, assemblee:'Akpakpa Hlacomey', evangeliste:'Joseph HOLONOU',        contact:'0167819362', hommes:7,  femmes:13, enfants:11, collecte:6000,  lat:6.3500, lng:2.4200, ville:'Cotonou'},
  {zone:'zone1',n:4, assemblee:'Sègbèya',          evangeliste:'AKAKPO Grégoire',       contact:'0196101757', hommes:6,  femmes:7,  enfants:22, collecte:5000,  lat:6.3650, lng:2.3750, ville:'Cotonou'},
  // Zone 2 — Ab-Calavi 1
  {zone:'zone2',n:5, assemblee:'Atrokpocodji',      evangeliste:'HESSOU Léon',           contact:'0197764931', hommes:13, femmes:18, enfants:20, collecte:20000, lat:6.4100, lng:2.3300, ville:'Abomey-Calavi'},
  {zone:'zone2',n:6, assemblee:'Bazounkpa',         evangeliste:'ADJAHOUINOU Gervais',   contact:'0167541925', hommes:20, femmes:25, enfants:30, collecte:15000, lat:6.4200, lng:2.3100, ville:'Abomey-Calavi'},
  {zone:'zone2',n:7, assemblee:'Cocotomey',         evangeliste:'ZOTOME Leonel',         contact:'0197572962', hommes:5,  femmes:9,  enfants:20, collecte:10000, lat:6.4050, lng:2.2950, ville:'Abomey-Calavi'},
  {zone:'zone2',n:8, assemblee:'Hêvié',             evangeliste:'SAHOUEGNON Gibert',     contact:'0197254383', hommes:6,  femmes:8,  enfants:19, collecte:21000, lat:6.4300, lng:2.2800, ville:'Hêvié'},
  {zone:'zone2',n:9, assemblee:'Ouidah',            evangeliste:'DIMIGOU Alain',         contact:'0197678079', hommes:10, femmes:12, enfants:20, collecte:10000, lat:6.3602, lng:2.0847, ville:'Ouidah'},
  {zone:'zone2',n:10,assemblee:'Sèdjè',             evangeliste:'ZOTOME Leonel',         contact:'0197572962', hommes:15, femmes:35, enfants:30, collecte:20000, lat:6.4400, lng:2.3200, ville:'Sèdjè'},
  {zone:'zone2',n:11,assemblee:'Péage Ouidah',      evangeliste:'ADJAHOUINOU Gervais',   contact:'0167541925', hommes:2,  femmes:1,  enfants:5,  collecte:1500,  lat:6.3700, lng:2.1500, ville:'Ouidah'},
  {zone:'zone2',n:12,assemblee:'Womey Sodo',        evangeliste:'LOGOZO Robert',         contact:'0159089349', hommes:4,  femmes:4,  enfants:11, collecte:2000,  lat:6.3800, lng:2.2000, ville:'Womey'},
  {zone:'zone2',n:13,assemblee:'Ahozon',            evangeliste:'DJAGOUN Jules',         contact:'0195872108', hommes:3,  femmes:5,  enfants:15, collecte:2000,  lat:6.3600, lng:2.1800, ville:'Ahozon'},
  {zone:'zone2',n:14,assemblee:'Zèbè',              evangeliste:'KAGBANON A. Marc',      contact:'0197133842', hommes:5,  femmes:7,  enfants:20, collecte:2000,  lat:6.3850, lng:2.2200, ville:'Zèbè'},
  // Zone 3 — Ab-Calavi 2
  {zone:'zone3',n:15,assemblee:'Zinvié Centre-Ville',evangeliste:'AWANOU Geoffroy',      contact:'0164242809', hommes:12, femmes:32, enfants:73, collecte:4500,  lat:6.6167, lng:2.3000, ville:'Zinvié'},
  {zone:'zone3',n:16,assemblee:'Sèdjè Dénou',       evangeliste:'AWANOU Geoffroy',       contact:'0164242809', hommes:3,  femmes:17, enfants:23, collecte:1500,  lat:6.5800, lng:2.3100, ville:'Sèdjè Dénou'},
  {zone:'zone3',n:17,assemblee:'Aïtchédji',         evangeliste:'AWANOU Geoffroy',       contact:'0164242809', hommes:5,  femmes:7,  enfants:12, collecte:3200,  lat:6.5500, lng:2.3200, ville:'Aïtchédji'},
  {zone:'zone3',n:18,assemblee:'Adjavié',           evangeliste:'DEGUENON Michée',       contact:'0195627201', hommes:14, femmes:19, enfants:16, collecte:15725, lat:6.5000, lng:2.3400, ville:'Adjavié'},
  {zone:'zone3',n:19,assemblee:'Tankpè',            evangeliste:'RAFIOU Nanfiou',        contact:'0161755773', hommes:12, femmes:18, enfants:24, collecte:11800, lat:6.4800, lng:2.3500, ville:'Tankpè'},
  {zone:'zone3',n:20,assemblee:'Zinvié (CFB)',      evangeliste:'HOUEKOU Augustin',      contact:'0152757830', hommes:12, femmes:28, enfants:58, collecte:12000, lat:6.6000, lng:2.2900, ville:'Zinvié'},
  {zone:'zone3',n:21,assemblee:'Akassato',          evangeliste:'BOGNON Wilfrid',        contact:'0197234769', hommes:6,  femmes:9,  enfants:13, collecte:5000,  lat:6.4700, lng:2.3300, ville:'Akassato'},
  {zone:'zone3',n:22,assemblee:'Dokomey',           evangeliste:'AWANOU Geoffroy',       contact:'0164242809', hommes:7,  femmes:17, enfants:32, collecte:2400,  lat:6.5200, lng:2.3000, ville:'Dokomey'},
  {zone:'zone3',n:23,assemblee:'Hossêvié',          evangeliste:'SOTCHIKA Constant',     contact:'0194690580', hommes:11, femmes:14, enfants:16, collecte:4500,  lat:6.5100, lng:2.2800, ville:'Hossêvié'},
  {zone:'zone3',n:24,assemblee:'Kpanrou-Centre',    evangeliste:'HIHEAGLO Yao',          contact:'0167554909', hommes:4,  femmes:5,  enfants:10, collecte:4965,  lat:6.4500, lng:2.3500, ville:'Abomey-Calavi'},
  {zone:'zone3',n:25,assemblee:'Glo-Houiniko',      evangeliste:'DAKO Richard',          contact:'0142743506', hommes:10, femmes:30, enfants:40, collecte:4000,  lat:6.4600, lng:2.3600, ville:'Glo-Djigbé'},
  {zone:'zone3',n:26,assemblee:'Glo-centre',        evangeliste:'AKPA André',            contact:'0168231540', hommes:4,  femmes:5,  enfants:8,  collecte:2150,  lat:6.4650, lng:2.3550, ville:'Glo-Djigbé'},
  {zone:'zone3',n:27,assemblee:'Glo-Yokpo',         evangeliste:'HOSSOU Yao Francis',    contact:'0191538741', hommes:7,  femmes:8,  enfants:14, collecte:1500,  lat:6.4700, lng:2.3580, ville:'Glo-Djigbé'},
  {zone:'zone3',n:28,assemblee:'Dangbodji',         evangeliste:'KOUKOUI Joseph',        contact:'0169071643', hommes:3,  femmes:3,  enfants:8,  collecte:1500,  lat:6.4400, lng:2.3400, ville:'Dangbodji'},
  {zone:'zone3',n:29,assemblee:'Sèdjè Centre',      evangeliste:'KOUKOUI Joseph',        contact:'0169071643', hommes:9,  femmes:10, enfants:18, collecte:4500,  lat:6.4500, lng:2.3450, ville:'Sèdjè'},
  // Zone 4 — Ouémé-Plateau
  {zone:'zone4',n:30,assemblee:'Zoungodo',          evangeliste:'HOSSOU Fréedy',         contact:'0161665941', hommes:6,  femmes:8,  enfants:3,  collecte:1200,  lat:6.4000, lng:2.5500, ville:'Zoungodo'},
  {zone:'zone4',n:31,assemblee:'Igolo',             evangeliste:'Roméo DEDEWANOU',       contact:'0161354249', hommes:2,  femmes:6,  enfants:4,  collecte:600,   lat:6.5000, lng:2.6000, ville:'Igolo'},
  {zone:'zone4',n:32,assemblee:'Daagbè',            evangeliste:'Vincent DJOSSOU',       contact:'0197887509', hommes:2,  femmes:3,  enfants:7,  collecte:900,   lat:6.5500, lng:2.5800, ville:'Daagbè'},
  {zone:'zone4',n:33,assemblee:'Ahovo',             evangeliste:'Olivier KOUDEKOUTO',    contact:'0164163852', hommes:6,  femmes:6,  enfants:5,  collecte:1200,  lat:6.4800, lng:2.5600, ville:'Ahovo'},
  {zone:'zone4',n:34,assemblee:'Adjarra Honvie',    evangeliste:'Mathias HOUNKLIN',      contact:'0197126053', hommes:2,  femmes:4,  enfants:2,  collecte:2000,  lat:6.5300, lng:2.6100, ville:'Adjarra'},
  {zone:'zone4',n:35,assemblee:'Tchaada',           evangeliste:'Mathias HOUNKLIN',      contact:'0197126053', hommes:8,  femmes:13, enfants:21, collecte:4500,  lat:6.5200, lng:2.6050, ville:'Tchaada'},
  {zone:'zone4',n:36,assemblee:'Agbomassè',         evangeliste:'Moïse HOUNGBEYE',       contact:'0197536350', hommes:4,  femmes:8,  enfants:18, collecte:2000,  lat:6.4700, lng:2.5900, ville:'Agbomassè'},
  {zone:'zone4',n:37,assemblee:'Doke',              evangeliste:'Moïse DJOSSOU',         contact:'0197456244', hommes:8,  femmes:13, enfants:27, collecte:5400,  lat:6.5100, lng:2.5700, ville:'Doke'},
  {zone:'zone4',n:38,assemblee:'Banigbè',           evangeliste:'Moïse DJOSSOU',         contact:'0197456244', hommes:6,  femmes:5,  enfants:3,  collecte:3350,  lat:6.5400, lng:2.5900, ville:'Banigbè'},
  {zone:'zone4',n:39,assemblee:'Avagbodji',         evangeliste:'Aimé GANDONOU',         contact:'0161949243', hommes:7,  femmes:4,  enfants:6,  collecte:2000,  lat:6.4900, lng:2.5800, ville:'Avagbodji'},
  {zone:'zone4',n:40,assemblee:'Hego',              evangeliste:'Armand FASSINOU',       contact:'0196516760', hommes:9,  femmes:21, enfants:23, collecte:5100,  lat:6.4600, lng:2.5500, ville:'Hego'},
  {zone:'zone4',n:41,assemblee:'Kotan',             evangeliste:'Jeromie GNANSOUNOU',    contact:'0197987645', hommes:15, femmes:17, enfants:26, collecte:3000,  lat:6.5600, lng:2.5700, ville:'Kotan'},
  {zone:'zone4',n:42,assemblee:'Ko-Koumolou',       evangeliste:'Mathias HOUNKLIN',      contact:'0197126053', hommes:2,  femmes:9,  enfants:19, collecte:2800,  lat:6.5700, lng:2.5800, ville:'Ko-Koumolou'},
  {zone:'zone4',n:43,assemblee:'Ouanho',            evangeliste:'Marcel NOUVOEWA',       contact:'0166669102', hommes:7,  femmes:12, enfants:19, collecte:3500,  lat:6.5800, lng:2.5900, ville:'Ouanho'},
  {zone:'zone4',n:44,assemblee:'Hehoun',            evangeliste:'Marcel NOUVOEWA',       contact:'0166669102', hommes:1,  femmes:6,  enfants:8,  collecte:1200,  lat:6.5900, lng:2.6000, ville:'Hehoun'},
  {zone:'zone4',n:45,assemblee:'Danme',             evangeliste:'Roméo DEDEWANOU',       contact:'0161354249', hommes:3,  femmes:8,  enfants:7,  collecte:1000,  lat:6.5200, lng:2.5600, ville:'Danme'},
  {zone:'zone4',n:46,assemblee:'Djeffa',            evangeliste:'Christian TODEGO',      contact:'0195432922', hommes:11, femmes:10, enfants:12, collecte:20000, lat:6.4800, lng:2.6200, ville:'Djeffa'},
  {zone:'zone4',n:47,assemblee:'Saketè',            evangeliste:'Alexis SAGBO',          contact:'0197552285', hommes:5,  femmes:7,  enfants:4,  collecte:2000,  lat:6.7300, lng:2.6600, ville:'Saketè'},
  {zone:'zone4',n:48,assemblee:'PK 10',             evangeliste:'Christian TODEGO',      contact:'0195432922', hommes:12, femmes:11, enfants:14, collecte:25000, lat:6.5000, lng:2.6300, ville:'PK 10'},
  {zone:'zone4',n:49,assemblee:'Dowa',              evangeliste:'Gilbert OTTI',          contact:'0162277663', hommes:7,  femmes:10, enfants:12, collecte:5000,  lat:6.4500, lng:2.5400, ville:'Dowa'},
  {zone:'zone4',n:50,assemblee:'Tamondo',           evangeliste:'Séraphin GANDONOU',     contact:'0152098893', hommes:2,  femmes:4,  enfants:6,  collecte:2500,  lat:6.4300, lng:2.5200, ville:'Tamondo'},
  {zone:'zone4',n:51,assemblee:'Zoundji',           evangeliste:'Gilbert OTTI',          contact:'0162277663', hommes:8,  femmes:8,  enfants:10, collecte:3500,  lat:6.4200, lng:2.5100, ville:'Zoundji'},
  {zone:'zone4',n:52,assemblee:'Dangbodji',         evangeliste:'Gabriel NOUDEGBESSI',   contact:'0197675388', hommes:6,  femmes:10, enfants:31, collecte:6025,  lat:6.4400, lng:2.5600, ville:'Dangbodji'},
  {zone:'zone4',n:53,assemblee:'Wegbego',           evangeliste:'Maurice ASSOGBA',       contact:'0164203415', hommes:6,  femmes:8,  enfants:13, collecte:7000,  lat:6.4100, lng:2.5300, ville:'Wegbego'},
  {zone:'zone4',n:54,assemblee:'Akpadanou',         evangeliste:'Edouard GBEDEME',       contact:'0196034931', hommes:2,  femmes:2,  enfants:3,  collecte:800,   lat:6.4000, lng:2.5800, ville:'Akpadanou'},
  {zone:'zone4',n:55,assemblee:'Adjarra Yevie',     evangeliste:'Olivier KOUDEKOUTO',    contact:'0164163852', hommes:2,  femmes:4,  enfants:3,  collecte:1000,  lat:6.5100, lng:2.6200, ville:'Adjarra'},
  {zone:'zone4',n:56,assemblee:'Tokpota',           evangeliste:'Edouard GBEDEME',       contact:'0196034931', hommes:6,  femmes:6,  enfants:10, collecte:3000,  lat:6.4200, lng:2.5700, ville:'Tokpota'},
  {zone:'zone4',n:57,assemblee:'Afandji Tanme',     evangeliste:'KOUDJO Samuel',         contact:'0199508220', hommes:4,  femmes:2,  enfants:12, collecte:800,   lat:6.3900, lng:2.5600, ville:'Afandji'},
  {zone:'zone4',n:58,assemblee:'Seme Okoun',        evangeliste:'Marc AGASSOUSSI',       contact:'0197596481', hommes:2,  femmes:3,  enfants:3,  collecte:1200,  lat:6.3700, lng:2.6100, ville:'Sème'},
  {zone:'zone4',n:59,assemblee:'Zian',              evangeliste:'Moïse DJOSSOU',         contact:'0197456244', hommes:2,  femmes:2,  enfants:8,  collecte:1000,  lat:6.3600, lng:2.6000, ville:'Zian'},
  // Zone 5 — Tori/Allada/Zê
  {zone:'zone5',n:60,assemblee:'Zoungoudo',         evangeliste:'TOGBE Marcel',          contact:'0197377647', hommes:30, femmes:52, enfants:51, collecte:15000, lat:6.5000, lng:2.2000, ville:'Zoungoudo'},
  {zone:'zone5',n:61,assemblee:'Agossouko',         evangeliste:'—',                     contact:'',           hommes:27, femmes:45, enfants:50, collecte:20000, lat:6.5200, lng:2.2100, ville:'Agossouko'},
  {zone:'zone5',n:62,assemblee:'Agon',              evangeliste:'HOUNSOUNOU Bertin',     contact:'0197690484', hommes:26, femmes:40, enfants:60, collecte:12000, lat:6.5400, lng:2.1800, ville:'Agon'},
  {zone:'zone5',n:63,assemblee:'Hinvi',             evangeliste:'CROIX Edouard',         contact:'0140666730', hommes:8,  femmes:11, enfants:22, collecte:3800,  lat:6.5100, lng:2.1500, ville:'Hinvi'},
  {zone:'zone5',n:64,assemblee:'Zè-Centre',         evangeliste:'DJEBEDE Habib',         contact:'0198197608', hommes:8,  femmes:18, enfants:38, collecte:4500,  lat:6.7000, lng:2.3000, ville:'Zè'},
  {zone:'zone5',n:65,assemblee:'Zè-Plaque',         evangeliste:'DOHIGBE V. Jean',       contact:'0196079850', hommes:10, femmes:15, enfants:25, collecte:15000, lat:6.7100, lng:2.3100, ville:'Zè'},
  {zone:'zone5',n:66,assemblee:'Ayou',              evangeliste:'MONTCHO Julien',        contact:'0167651097', hommes:5,  femmes:6,  enfants:22, collecte:2500,  lat:6.6500, lng:2.2000, ville:'Ayou'},
  {zone:'zone5',n:67,assemblee:'Allada',            evangeliste:'AKOH Nazaire',          contact:'0162115636', hommes:9,  femmes:6,  enfants:18, collecte:3500,  lat:6.6706, lng:2.1500, ville:'Allada'},
  {zone:'zone5',n:68,assemblee:'Glo-Yêkon',         evangeliste:'DOHIGBE V. Jean',       contact:'0196079850', hommes:3,  femmes:3,  enfants:9,  collecte:1000,  lat:6.4800, lng:2.3700, ville:'Glo-Djigbé'},
  {zone:'zone5',n:69,assemblee:'Houêgbo',           evangeliste:'SEWADE Edouard',        contact:'0166548384', hommes:6,  femmes:6,  enfants:12, collecte:2000,  lat:6.6800, lng:2.2500, ville:'Houêgbo'},
  // Zone 6 — Mono
  {zone:'zone6',n:70,assemblee:'Agoué',             evangeliste:'ADJASSE Marcel',        contact:'0196046536', hommes:6,  femmes:14, enfants:36, collecte:4000,  lat:6.2281, lng:1.8514, ville:'Agoué'},
  {zone:'zone6',n:71,assemblee:'Comè (1)',           evangeliste:'KADO Jean',             contact:'0195673418', hommes:11, femmes:14, enfants:29, collecte:5500,  lat:6.4000, lng:1.8900, ville:'Comè'},
  {zone:'zone6',n:72,assemblee:'Comè (2)',           evangeliste:'KADO Jean',             contact:'0196464703', hommes:4,  femmes:6,  enfants:15, collecte:1800,  lat:6.4050, lng:1.8950, ville:'Comè'},
  {zone:'zone6',n:73,assemblee:'Sè',                evangeliste:'SOSSOU Lobès',          contact:'0195355199', hommes:14, femmes:19, enfants:55, collecte:4000,  lat:6.6200, lng:1.9500, ville:'Sè'},
  {zone:'zone6',n:74,assemblee:'Lizèmè',            evangeliste:'DOTOU Dieudonné',       contact:'0197728631', hommes:5,  femmes:16, enfants:38, collecte:3275,  lat:6.5500, lng:1.9200, ville:'Lizèmè'},
  {zone:'zone6',n:75,assemblee:'Akodéha',           evangeliste:'DOTOU Ghislain',        contact:'0195008961', hommes:6,  femmes:15, enfants:35, collecte:2775,  lat:6.5200, lng:1.9000, ville:'Akodéha'},
  {zone:'zone6',n:76,assemblee:'Totchon-Agni',      evangeliste:'SOSSOU Barthélemy',     contact:'0166592502', hommes:7,  femmes:15, enfants:35, collecte:4700,  lat:6.4800, lng:1.8800, ville:'Totchon-Agni'},
  {zone:'zone6',n:77,assemblee:'Bopa',              evangeliste:'KPADE André',           contact:'0167649119', hommes:4,  femmes:5,  enfants:6,  collecte:1000,  lat:6.5800, lng:1.9800, ville:'Bopa'},
  {zone:'zone6',n:78,assemblee:'Danhoué',           evangeliste:'HOUNZA Juste',          contact:'0190850401', hommes:2,  femmes:5,  enfants:19, collecte:1750,  lat:6.4500, lng:1.9500, ville:'Danhoué'},
  {zone:'zone6',n:79,assemblee:'Kpinnou',           evangeliste:'HOUNDJAME Martin',      contact:'0167284123', hommes:4,  femmes:5,  enfants:8,  collecte:1500,  lat:6.3800, lng:1.8700, ville:'Kpinnou'},
  {zone:'zone6',n:80,assemblee:'Lokossa',           evangeliste:'NOUBLESSO Bertin',      contact:'0143026090', hommes:3,  femmes:7,  enfants:17, collecte:2000,  lat:6.6500, lng:1.7200, ville:'Lokossa'},
  {zone:'zone6',n:81,assemblee:'Zoungbonou',        evangeliste:'NOUBLESSO Bertin',      contact:'0143026090', hommes:4,  femmes:5,  enfants:12, collecte:1200,  lat:6.6600, lng:1.7300, ville:'Zoungbonou'},
  {zone:'zone6',n:82,assemblee:'Manonkpon',         evangeliste:'LOKOSSOU Jean-Paul',    contact:'0194973370', hommes:5,  femmes:9,  enfants:8,  collecte:2500,  lat:6.5000, lng:1.9100, ville:'Manonkpon'},
  {zone:'zone6',n:83,assemblee:'Mongnonhui',        evangeliste:'LOKOSSA Roger',         contact:'0197477318', hommes:4,  femmes:8,  enfants:14, collecte:1500,  lat:6.4200, lng:1.9300, ville:'Mongnonhui'},
  {zone:'zone6',n:84,assemblee:'Honhoué',           evangeliste:'HOUNNOU Ferdinand',     contact:'0194541570', hommes:1,  femmes:2,  enfants:11, collecte:550,   lat:6.4000, lng:1.9000, ville:'Honhoué'},
  // Zone 7 — Couffo
  {zone:'zone7',n:85,assemblee:'Azovè',             evangeliste:'NATABOU Gilles',        contact:'0167656165', hommes:7,  femmes:8,  enfants:21, collecte:7000,  lat:6.9703, lng:1.8667, ville:'Azovè'},
  {zone:'zone7',n:86,assemblee:'Badjamè',           evangeliste:'BADA Jules',            contact:'0197654891', hommes:2,  femmes:9,  enfants:10, collecte:3700,  lat:6.9800, lng:1.8800, ville:'Badjamè'},
  {zone:'zone7',n:87,assemblee:'Lagbavé',           evangeliste:'KOUESSIVI Grégoire',    contact:'0166959089', hommes:2,  femmes:4,  enfants:13, collecte:1000,  lat:7.0000, lng:1.8500, ville:'Lagbavé'},
  {zone:'zone7',n:88,assemblee:'Noumonvihoué',      evangeliste:'KOUESSIVI Grégoire',    contact:'0166959089', hommes:2,  femmes:2,  enfants:12, collecte:500,   lat:7.0200, lng:1.8600, ville:'Noumonvihoué'},
  // Zone 8 — Zou
  {zone:'zone8',n:89,assemblee:'Cana',              evangeliste:'WANVOEGBE Joseph',      contact:'0169145405', hommes:9,  femmes:36, enfants:26, collecte:4500,  lat:7.1667, lng:2.0667, ville:'Cana'},
  {zone:'zone8',n:90,assemblee:'Agbadjagon 1',      evangeliste:'TOHIONON Othniel',      contact:'0190995705', hommes:1,  femmes:5,  enfants:16, collecte:1000,  lat:7.2000, lng:2.0500, ville:'Agbadjagon'},
  {zone:'zone8',n:91,assemblee:'Todo',              evangeliste:'WANVOEGBE Joseph',      contact:'0169145405', hommes:10, femmes:4,  enfants:25, collecte:1000,  lat:7.2200, lng:2.0400, ville:'Todo'},
  {zone:'zone8',n:92,assemblee:'Zakpo',             evangeliste:'AKIZANON S. Amour',     contact:'0195290095', hommes:6,  femmes:25, enfants:14, collecte:4000,  lat:7.1800, lng:2.0800, ville:'Zakpo'},
  {zone:'zone8',n:93,assemblee:'Atchia',            evangeliste:'TCHEKPO Dorothée',      contact:'0195767968', hommes:13, femmes:15, enfants:17, collecte:3000,  lat:7.1500, lng:2.0600, ville:'Atchia'},
  {zone:'zone8',n:94,assemblee:'Zoukou',            evangeliste:'ADINDJE G. Francis',    contact:'0195539019', hommes:6,  femmes:4,  enfants:11, collecte:1350,  lat:7.1300, lng:2.0900, ville:'Zoukou'},
  {zone:'zone8',n:95,assemblee:'Hlanxossougon',     evangeliste:'ADINDJE G. Francis',    contact:'0195539019', hommes:3,  femmes:6,  enfants:15, collecte:700,   lat:7.1400, lng:2.1000, ville:'Hlanxossougon'},
  // Zone 9 — Les Collines 1
  {zone:'zone9',n:96, assemblee:'Dassavedji',       evangeliste:'DJEDATIN C. Pascal',    contact:'0195358105', hommes:15, femmes:25, enfants:50, collecte:5000,  lat:7.8400, lng:2.1900, ville:'Dassavedji'},
  {zone:'zone9',n:97, assemblee:'Soclogbo',         evangeliste:'DJEDATIN C. Pascal',    contact:'0195358105', hommes:12, femmes:20, enfants:35, collecte:2000,  lat:7.8600, lng:2.2100, ville:'Soclogbo'},
  {zone:'zone9',n:98, assemblee:'Akofodjoulé',      evangeliste:'DJEDATIN C. Pascal',    contact:'0140921414', hommes:8,  femmes:15, enfants:22, collecte:2000,  lat:7.8800, lng:2.2300, ville:'Akofodjoulé'},
  {zone:'zone9',n:99, assemblee:'Arigbokoto',       evangeliste:'DJEDATIN C. Pascal',    contact:'0140921414', hommes:6,  femmes:11, enfants:39, collecte:1800,  lat:7.9000, lng:2.2500, ville:'Arigbokoto'},
  // Zone 10 — Les Collines 2
  {zone:'zone10',n:100,assemblee:'Savè-Centre 1',   evangeliste:'DJEBEDE Clément',       contact:'0162299955', hommes:5,  femmes:5,  enfants:9,  collecte:600,   lat:8.0400, lng:2.4700, ville:'Savè'},
  {zone:'zone10',n:101,assemblee:'Savè-Centre 2',   evangeliste:'ATCHO Expédit',         contact:'0169133377', hommes:3,  femmes:4,  enfants:7,  collecte:400,   lat:8.0450, lng:2.4750, ville:'Savè'},
  {zone:'zone10',n:102,assemblee:'Savè-Bessé',      evangeliste:'ASSOGBA André',         contact:'0194150521', hommes:5,  femmes:8,  enfants:14, collecte:850,   lat:8.0500, lng:2.4650, ville:'Savè'},
  {zone:'zone10',n:103,assemblee:'Savè-Gobé',       evangeliste:'ASSOGBA André',         contact:'0194150521', hommes:4,  femmes:6,  enfants:13, collecte:350,   lat:8.0350, lng:2.4800, ville:'Savè'},
  {zone:'zone10',n:104,assemblee:'Savè-Sandéou',    evangeliste:'DJEBEDE Clément',       contact:'0162299955', hommes:2,  femmes:2,  enfants:8,  collecte:350,   lat:8.0300, lng:2.4600, ville:'Savè'},
  {zone:'zone10',n:105,assemblee:'Ayékoto 1',       evangeliste:'AJAKOSSA Esdras',       contact:'0151285130', hommes:6,  femmes:12, enfants:10, collecte:1300,  lat:8.1000, lng:2.5000, ville:'Ayékoto'},
  {zone:'zone10',n:106,assemblee:'Ayékoto 2',       evangeliste:'ADJAKOSSA Esdras',      contact:'0151285130', hommes:4,  femmes:6,  enfants:6,  collecte:900,   lat:8.1050, lng:2.5050, ville:'Ayékoto'},
  {zone:'zone10',n:107,assemblee:'Ouessè-Gbédé',    evangeliste:'KASSA Janvier',         contact:'0159297282', hommes:11, femmes:13, enfants:15, collecte:550,   lat:8.8000, lng:2.4700, ville:'Ouessè'},
  {zone:'zone10',n:108,assemblee:'Savè-Kaboua',     evangeliste:'NAINTEY Francis',       contact:'0197045514', hommes:7,  femmes:10, enfants:17, collecte:450,   lat:8.0200, lng:2.5200, ville:'Savè'},
  {zone:'zone10',n:109,assemblee:'Ouessè-Kilibo',   evangeliste:'OLAYE Rodolpho',        contact:'0190668986', hommes:9,  femmes:15, enfants:10, collecte:320,   lat:8.7800, lng:2.5000, ville:'Kilibo'},
  // Zone 11 — Borgou/Alibori
  {zone:'zone11',n:110,assemblee:"N'dali",          evangeliste:'Calixte AZANHOUNDO',    contact:'0197702462', hommes:9,  femmes:10, enfants:16, collecte:3000,  lat:9.8500, lng:2.7100, ville:"N'dali"},
  {zone:'zone11',n:111,assemblee:'Sinahou',         evangeliste:'Issiakou OROU GOURA',   contact:'0196502673', hommes:7,  femmes:5,  enfants:9,  collecte:500,   lat:9.9000, lng:2.7200, ville:'Sinahou'},
  {zone:'zone11',n:112,assemblee:'Bembèrèkè',       evangeliste:"Elie M'PO KOUAGOU",     contact:'0196925783', hommes:7,  femmes:6,  enfants:13, collecte:800,   lat:10.2167,lng:2.6667, ville:'Bembèrèkè'},
  {zone:'zone11',n:113,assemblee:'Tchaourou',       evangeliste:'Coffi TCHATI',          contact:'0153158595', hommes:13, femmes:16, enfants:26, collecte:2150,  lat:8.8833, lng:2.6000, ville:'Tchaourou'},
  {zone:'zone11',n:114,assemblee:'Papanin',         evangeliste:'Benjamin YAGO',         contact:'0199288936', hommes:5,  femmes:9,  enfants:12, collecte:1500,  lat:9.7000, lng:2.7000, ville:'Papanin'},
  {zone:'zone11',n:115,assemblee:'Kaki-koka',       evangeliste:'Pédro SAMBIENI',        contact:'0166622083', hommes:4,  femmes:7,  enfants:13, collecte:1200,  lat:9.6500, lng:2.6800, ville:'Kaki-koka'},
  {zone:'zone11',n:116,assemblee:'Bétérou',         evangeliste:'Sandé TAGALI',          contact:'0167410199', hommes:5,  femmes:6,  enfants:11, collecte:1300,  lat:9.2000, lng:2.2700, ville:'Bétérou'},
  {zone:'zone11',n:117,assemblee:'Wari-Maro',       evangeliste:'Pierre MOUSSA',         contact:'0159494181', hommes:22, femmes:27, enfants:36, collecte:4500,  lat:9.4000, lng:2.4500, ville:'Wari-Maro'},
  {zone:'zone11',n:118,assemblee:'Parakou (Tian 1)',evangeliste:'Daniel BARKA',          contact:'0194763070', hommes:13, femmes:9,  enfants:15, collecte:5000,  lat:9.3417, lng:2.6283, ville:'Parakou'},
  {zone:'zone11',n:119,assemblee:'Oke-dama',        evangeliste:'Blaise ATTA',           contact:'0197830019', hommes:6,  femmes:9,  enfants:11, collecte:1500,  lat:9.3500, lng:2.6200, ville:'Parakou'},
  {zone:'zone11',n:120,assemblee:'Titirou 2',       evangeliste:'Janvier AYENA',         contact:'0196586584', hommes:4,  femmes:6,  enfants:9,  collecte:1000,  lat:9.3300, lng:2.6400, ville:'Titirou'},
  {zone:'zone11',n:121,assemblee:'Thian 2 (Parakou)',evangeliste:'Benoît OSSOU',         contact:'0195421225', hommes:7,  femmes:12, enfants:10, collecte:2000,  lat:9.3600, lng:2.6350, ville:'Parakou'},
  {zone:'zone11',n:122,assemblee:'Nikki',           evangeliste:'Pierre SAMBIENI',       contact:'0145811183', hommes:21, femmes:44, enfants:24, collecte:1500,  lat:9.9400, lng:3.2100, ville:'Nikki'},
  // Zone 12 — Atacora/Donga
  {zone:'zone12',n:123,assemblee:'Natitingou',      evangeliste:'MINTRI Dieudonné',      contact:'0164196098', hommes:6,  femmes:4,  enfants:15, collecte:700,   lat:10.3167,lng:1.3833, ville:'Natitingou'},
  {zone:'zone12',n:124,assemblee:'Tamporifaka',     evangeliste:'KOUAGOU Gaston',        contact:'0196649887', hommes:15, femmes:20, enfants:30, collecte:3000,  lat:10.3300,lng:1.4000, ville:'Tamporifaka'},
  {zone:'zone12',n:125,assemblee:'Nabaka',          evangeliste:'KOUAGOU Gaston',        contact:'0196649887', hommes:7,  femmes:10, enfants:15, collecte:400,   lat:10.3500,lng:1.4200, ville:'Nabaka'},
  {zone:'zone12',n:126,assemblee:'Fontrouguè',      evangeliste:'YAGO Félicien',         contact:'0196112209', hommes:8,  femmes:19, enfants:27, collecte:825,   lat:10.4000,lng:1.5000, ville:'Fontrouguè'},
  {zone:'zone12',n:127,assemblee:'Tarpingou',       evangeliste:'YAGO Félicien',         contact:'0196112209', hommes:11, femmes:23, enfants:37, collecte:1425,  lat:10.3800,lng:1.4800, ville:'Tarpingou'},
  {zone:'zone12',n:128,assemblee:'Datori',          evangeliste:'BOUKARI Joël',          contact:'0194065728', hommes:12, femmes:28, enfants:36, collecte:800,   lat:10.2000,lng:1.3500, ville:'Datori'},
  {zone:'zone12',n:129,assemblee:'Kamakè (Cobly)',  evangeliste:'YANTEKOUA Boniface',    contact:'0147116904', hommes:7,  femmes:6,  enfants:18, collecte:350,   lat:10.6900,lng:1.3600, ville:'Cobly'},
  {zone:'zone12',n:130,assemblee:'Kpètissohoun',    evangeliste:'—',                     contact:'',           hommes:1,  femmes:5,  enfants:16, collecte:700,   lat:10.3200,lng:1.3700, ville:'Kpètissohoun'},
  {zone:'zone12',n:131,assemblee:'Oukomou (Cobly)', evangeliste:'—',                     contact:'',           hommes:3,  femmes:5,  enfants:13, collecte:250,   lat:10.6800,lng:1.3500, ville:'Cobly'},
  {zone:'zone12',n:132,assemblee:'Nangbénin (Cobly)',evangeliste:'SAMBIENI André',       contact:'0162567488', hommes:7,  femmes:16, enfants:45, collecte:725,   lat:10.7000,lng:1.3800, ville:'Cobly'},
  {zone:'zone12',n:133,assemblee:'Sinni',           evangeliste:'YAGO Félicien',         contact:'0196112209', hommes:1,  femmes:8,  enfants:12, collecte:0,     lat:10.4200,lng:1.5200, ville:'Sinni'},
];

const STORAGE_KEY   = 'ecb_assemblies_v2';
const ACTIVITES_KEY = 'ecb_activites_v1';

/* ════════════════════════════
   ÉTAT GLOBAL
════════════════════════════ */
let currentZone = null;
let assemblies  = load(STORAGE_KEY, SEED_ASSEMBLIES);
let activites   = load(ACTIVITES_KEY, []);
let leafletMap  = null;
let mapMarkers  = [];
let activeZoneFilter = 'all';

/* ════════════════════════════
   PERSISTENCE
════════════════════════════ */
function load(key, fallback) {
  try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : [...fallback]; }
  catch { return [...fallback]; }
}
function save(key, data) { localStorage.setItem(key, JSON.stringify(data)); }

/* ════════════════════════════
   AUTH — SHA-256
════════════════════════════ */
async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

async function doLogin() {
  const zoneId = document.getElementById('loginZone').value;
  const code   = document.getElementById('loginCode').value;
  const errEl  = document.getElementById('loginError');
  errEl.style.display = 'none';
  if (!zoneId) { showToast('Veuillez sélectionner votre zone.','warn'); return; }
  if (!code)   { showToast('Veuillez saisir votre code d\'accès.','warn'); return; }
  const zone = ZONES.find(z=>z.id===zoneId);
  const hash = await sha256(code.trim());
  if (!zone || hash !== zone.hash) {
    errEl.style.display = 'block';
    document.getElementById('loginCode').value = '';
    return;
  }
  currentZone = zone;
  document.getElementById('loginCard').style.display = 'none';
  showDashboard();
}

function doLogout() {
  currentZone = null;
  document.getElementById('dashboard').hidden = true;
  document.getElementById('loginCard').style.display = 'block';
  document.getElementById('loginCode').value = '';
  document.getElementById('loginError').style.display = 'none';
  showToast('Déconnexion réussie.');
  document.getElementById('coordinateurs').scrollIntoView({behavior:'smooth'});
}

/* ════════════════════════════
   DASHBOARD
════════════════════════════ */
function showDashboard() {
  const dash = document.getElementById('dashboard');
  dash.hidden = false;
  document.getElementById('dashTitle').textContent    = `Tableau de bord — ${currentZone.label}`;
  document.getElementById('dashCoord').textContent    = `Coordinateur : ${currentZone.coord}`;
  document.getElementById('dashZonePill').textContent = currentZone.label;
  dash.scrollIntoView({behavior:'smooth'});
  renderDashTable();
  renderActivitesDash();
  renderZoneStats();
}

function getZoneData() { return assemblies.filter(a=>a.zone===currentZone.id); }

function renderDashTable() {
  const list = getZoneData();
  const body = document.getElementById('dashTableBody');
  body.innerHTML = '';
  let H=0,F=0,E=0,C=0;
  if (!list.length) {
    body.innerHTML = `<tr class="empty-msg"><td colspan="10">Aucune assemblée. Cliquez « ＋ Ajouter ».</td></tr>`;
  } else {
    list.forEach((a,i) => {
      const t=(a.hommes||0)+(a.femmes||0)+(a.enfants||0);
      H+=a.hommes||0; F+=a.femmes||0; E+=a.enfants||0; C+=a.collecte||0;
      const gi=assemblies.indexOf(a);
      const tr=document.createElement('tr');
      tr.innerHTML=`
        <td><strong>${i+1}</strong></td>
        <td><div class="td-name-main">${esc(a.assemblee)}</div>${a.ville?`<div class="td-name-sub">${esc(a.ville)}</div>`:''}</td>
        <td>${esc(a.evangeliste)}</td>
        <td>${a.contact?`<a href="tel:${esc(a.contact)}" style="color:var(--red);text-decoration:none">📞 ${esc(a.contact)}</a>`:'—'}</td>
        <td>${a.hommes||0}</td><td>${a.femmes||0}</td><td>${a.enfants||0}</td>
        <td><strong>${t}</strong></td>
        <td>${a.collecte?fmt(a.collecte)+' FCFA':'—'}</td>
        <td><div class="td-actions">
          <button class="btn-edit" data-idx="${gi}" title="Modifier">✏️</button>
          <button class="btn-del" data-idx="${gi}" title="Supprimer">🗑️</button>
        </div></td>`;
      body.appendChild(tr);
    });
    const tot=document.createElement('tr');
    tot.className='totals-row';
    tot.innerHTML=`<td colspan="4" style="font-size:.72rem;letter-spacing:.06em;text-transform:uppercase">Totaux</td>
      <td>${H}</td><td>${F}</td><td>${E}</td>
      <td class="total-val"><strong>${H+F+E}</strong></td>
      <td><strong>${fmt(C)} FCFA</strong></td><td></td>`;
    body.appendChild(tot);
  }
  document.getElementById('dStatAssemblees').textContent = list.length;
  document.getElementById('dStatFideles').textContent    = fmt(H+F+E);
  document.getElementById('dStatCollecte').textContent   = fmt(C);
  document.getElementById('dStatPred').textContent       = [...new Set(list.map(a=>a.evangeliste).filter(e=>e&&e!=='—'))].length;
}

/* ════════════════════════════
   MODAL ASSEMBLÉE
════════════════════════════ */
const A_FIELDS = ['fAssemblee','fEvangeliste','fContact','fSignature','fCollecte','fVille','fHommes','fFemmes','fEnfants','fLat','fLng'];

function openAddModal() {
  document.getElementById('modalTitle').textContent='Ajouter une assemblée';
  document.getElementById('editIndex').value='';
  A_FIELDS.forEach(id=>{ document.getElementById(id).value=''; });
  openModal('assemblyModal');
}

function openEditModal(idx) {
  const a=assemblies[idx];
  document.getElementById('modalTitle').textContent="Modifier l'assemblée";
  document.getElementById('editIndex').value=idx;
  document.getElementById('fAssemblee').value   = a.assemblee   ||'';
  document.getElementById('fEvangeliste').value = a.evangeliste ||'';
  document.getElementById('fContact').value     = a.contact     ||'';
  document.getElementById('fSignature').value   = a.signature   ||'';
  document.getElementById('fCollecte').value    = a.collecte    ||'';
  document.getElementById('fHommes').value      = a.hommes      ||'';
  document.getElementById('fFemmes').value      = a.femmes      ||'';
  document.getElementById('fEnfants').value     = a.enfants     ||'';
  document.getElementById('fLat').value         = a.lat         ||'';
  document.getElementById('fLng').value         = a.lng         ||'';
  document.getElementById('fVille').value       = a.ville       ||'';
  openModal('assemblyModal');
}

function saveAssembly() {
  const assemblee   = document.getElementById('fAssemblee').value.trim();
  const evangeliste = document.getElementById('fEvangeliste').value.trim();
  if (!assemblee)   { showToast("Le nom de l'assemblée est requis.",'error'); return; }
  if (!evangeliste) { showToast("Le nom de l'évangéliste est requis.",'error'); return; }
  const lat=parseFloat(document.getElementById('fLat').value)||null;
  const lng=parseFloat(document.getElementById('fLng').value)||null;
  if (lat!==null&&(lat<6||lat>12.5))  { showToast('Latitude invalide pour le Bénin (6–12.5)','error'); return; }
  if (lng!==null&&(lng<1||lng>3.8))   { showToast('Longitude invalide pour le Bénin (1–3.8)','error'); return; }
  const obj={
    zone:currentZone.id, assemblee, evangeliste,
    contact:  document.getElementById('fContact').value.trim(),
    signature:document.getElementById('fSignature').value.trim(),
    collecte: parseFloat(document.getElementById('fCollecte').value)||0,
    hommes:   parseInt(document.getElementById('fHommes').value)||0,
    femmes:   parseInt(document.getElementById('fFemmes').value)||0,
    enfants:  parseInt(document.getElementById('fEnfants').value)||0,
    lat, lng, ville: document.getElementById('fVille').value.trim()
  };
  const idxStr=document.getElementById('editIndex').value;
  if (idxStr==='') { assemblies.push(obj); showToast('Assemblée ajoutée ✓'); }
  else             { assemblies[parseInt(idxStr)]=obj; showToast('Assemblée mise à jour ✓'); }
  save(STORAGE_KEY, assemblies);
  closeModal('assemblyModal');
  renderDashTable();
  refreshMap();
  updateHeroStats();
}

function deleteAssembly(idx) {
  if (!confirm(`Supprimer « ${assemblies[idx].assemblee} » ? Action irréversible.`)) return;
  assemblies.splice(idx,1);
  save(STORAGE_KEY, assemblies);
  renderDashTable(); refreshMap(); updateHeroStats();
  showToast('Assemblée supprimée.');
}

/* ════════════════════════════
   ACTIVITÉS
════════════════════════════ */
function openAddActiviteModal() {
  document.getElementById('activiteModalTitle').textContent='Publier une activité';
  document.getElementById('editActiviteIndex').value='';
  ['fActTitre','fActDate','fActLieu','fActDesc','fActMedia'].forEach(id=>{ document.getElementById(id).value=''; });
  document.getElementById('fActType').value='image';
  openModal('activiteModal');
}

function saveActivite() {
  const titre=document.getElementById('fActTitre').value.trim();
  const desc=document.getElementById('fActDesc').value.trim();
  if (!titre) { showToast('Le titre est requis.','error'); return; }
  if (!desc)  { showToast('La description est requise.','error'); return; }
  const obj={
    zone:currentZone.id, zoneLabel:currentZone.label,
    titre, desc,
    date:document.getElementById('fActDate').value,
    lieu:document.getElementById('fActLieu').value.trim(),
    media:document.getElementById('fActMedia').value.trim(),
    type:document.getElementById('fActType').value,
    ts:Date.now()
  };
  const idxStr=document.getElementById('editActiviteIndex').value;
  if (idxStr==='') { activites.unshift(obj); showToast('Activité publiée ✓'); }
  else             { activites[parseInt(idxStr)]=obj; showToast('Activité mise à jour ✓'); }
  save(ACTIVITES_KEY, activites);
  closeModal('activiteModal');
  renderActivitesPublic();
  renderActivitesDash();
}

function deleteActivite(idx) {
  if (!confirm('Supprimer cette activité ?')) return;
  activites.splice(idx,1);
  save(ACTIVITES_KEY, activites);
  renderActivitesPublic(); renderActivitesDash();
  showToast('Activité supprimée.');
}

function renderActivitesPublic() {
  const grid=document.getElementById('activitesGrid');
  const noMsg=document.getElementById('noActivites');
  grid.querySelectorAll('.activite-card').forEach(c=>c.remove());
  if (!activites.length) { noMsg.style.display='block'; return; }
  noMsg.style.display='none';
  activites.forEach(a=>{
    const card=document.createElement('div');
    card.className='activite-card';
    const mediaHtml=buildMediaHtml(a,'activite-card-media');
    card.innerHTML=`
      ${mediaHtml}
      <div class="activite-card-body">
        <span class="activite-card-zone">${esc(a.zoneLabel||a.zone)}</span>
        <div class="activite-card-titre">${esc(a.titre)}</div>
        ${a.date?`<div class="activite-card-date">📅 ${fmtDate(a.date)}</div>`:''}
        ${a.lieu?`<div class="activite-card-lieu">📍 ${esc(a.lieu)}</div>`:''}
        <div class="activite-card-desc">${esc(a.desc)}</div>
      </div>`;
    grid.insertBefore(card, noMsg);
  });
}

function renderActivitesDash() {
  if (!currentZone) return;
  const grid=document.getElementById('activitesDashGrid');
  const noMsg=document.getElementById('noActDash');
  grid.querySelectorAll('.act-dash-card').forEach(c=>c.remove());
  const mine=activites.filter(a=>a.zone===currentZone.id);
  if (!mine.length) { noMsg.style.display='block'; return; }
  noMsg.style.display='none';
  mine.forEach((a,i)=>{
    const gi=activites.indexOf(a);
    const card=document.createElement('div');
    card.className='act-dash-card';
    card.innerHTML=`
      ${a.media&&a.type!=='aucun'?`<div class="act-dash-media-tag">${a.type==='youtube'?'📹 Vidéo':'🖼️ Image'}</div>`:''}
      <div class="act-dash-card-titre">${esc(a.titre)}</div>
      <div class="act-dash-card-meta">${a.date?fmtDate(a.date)+' — ':'' }${a.lieu||''}</div>
      <div class="act-dash-card-desc">${esc(a.desc).substring(0,120)}${a.desc.length>120?'…':''}</div>
      <div class="act-dash-card-actions">
        <button class="btn-edit" onclick="editActivite(${gi})">✏️ Modifier</button>
        <button class="btn-del" onclick="deleteActivite(${gi})">🗑️ Supprimer</button>
      </div>`;
    grid.insertBefore(card, noMsg);
  });
}

function editActivite(idx) {
  const a=activites[idx];
  document.getElementById('activiteModalTitle').textContent="Modifier l'activité";
  document.getElementById('editActiviteIndex').value=idx;
  document.getElementById('fActTitre').value=a.titre||'';
  document.getElementById('fActDate').value=a.date||'';
  document.getElementById('fActLieu').value=a.lieu||'';
  document.getElementById('fActDesc').value=a.desc||'';
  document.getElementById('fActMedia').value=a.media||'';
  document.getElementById('fActType').value=a.type||'image';
  openModal('activiteModal');
}

function buildMediaHtml(a, cls) {
  if (!a.media || a.type==='aucun') return `<div class="activite-card-no-media">📢</div>`;
  if (a.type==='youtube') {
    const id=getYoutubeId(a.media);
    if (id) return `<div class="${cls}"><iframe src="https://www.youtube.com/embed/${id}" allowfullscreen loading="lazy"></iframe></div>`;
  }
  return `<img class="${cls}" src="${esc(a.media)}" alt="Media" loading="lazy" onerror="this.parentElement.innerHTML='<div class=activite-card-no-media>🖼️</div>'">`;
}

function getYoutubeId(url) {
  const m=url.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m?m[1]:null;
}

/* ════════════════════════════
   STATISTIQUES ZONE
════════════════════════════ */
function renderZoneStats() {
  if (!currentZone) return;
  const list=getZoneData();
  const H=list.reduce((s,a)=>s+(a.hommes||0),0);
  const F=list.reduce((s,a)=>s+(a.femmes||0),0);
  const E=list.reduce((s,a)=>s+(a.enfants||0),0);
  const C=list.reduce((s,a)=>s+(a.collecte||0),0);
  const el=document.getElementById('zoneStatsContent');
  el.innerHTML=`
    <table class="stats-compare-table">
      <thead><tr><th>Indicateur</th><th>Votre zone</th><th>Moyenne nationale</th></tr></thead>
      <tbody>
        <tr><td>Nombre d'assemblées</td><td><strong>${list.length}</strong></td><td>${(133/12).toFixed(1)}</td></tr>
        <tr><td>Total fidèles</td><td><strong class="up-val">${fmt(H+F+E)}</strong></td><td>${fmt(Math.round(6045/12))}</td></tr>
        <tr><td>Hommes</td><td>${H}</td><td>${Math.round(979/12)}</td></tr>
        <tr><td>Femmes</td><td>${F}</td><td>${Math.round(1564/12)}</td></tr>
        <tr><td>Enfants</td><td>${E}</td><td>${Math.round(2516/12)}</td></tr>
        <tr><td>Collecte / dimanche</td><td><strong>${fmt(C)} FCFA</strong></td><td>${fmt(Math.round(534410/12))} FCFA</td></tr>
      </tbody>
    </table>`;
}

/* ════════════════════════════
   MISE À JOUR NATIONALE
════════════════════════════ */
function updateNational() {
  // Recalcule et ré-affiche les stats héro
  updateHeroStats();
  showToast('✅ Statistiques nationales mises à jour. Générez le PDF pour l\'exporter.');
}

/* ════════════════════════════
   CARTE LEAFLET
════════════════════════════ */
function initMap() {
  leafletMap=L.map('map').setView([7.5,2.3],7);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© <a href="https://www.openstreetmap.org">OpenStreetMap</a>',maxZoom:18}).addTo(leafletMap);
  refreshMap();
}

function refreshMap(zoneFilter) {
  if (zoneFilter!==undefined) activeZoneFilter=zoneFilter;
  mapMarkers.forEach(m=>leafletMap.removeLayer(m));
  mapMarkers=[];
  const filtered=assemblies.filter(a=>activeZoneFilter==='all'||a.zone===activeZoneFilter);
  filtered.filter(a=>a.lat&&a.lng).forEach(a=>{
    const icon=L.divIcon({className:'',html:`<div style="background:#bf2c1e;width:13px;height:13px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.4)"></div>`,iconSize:[13,13],iconAnchor:[6,6]});
    const zone=ZONES.find(z=>z.id===a.zone);
    const t=(a.hommes||0)+(a.femmes||0)+(a.enfants||0);
    const m=L.marker([a.lat,a.lng],{icon}).addTo(leafletMap);
    m.bindPopup(L.popup({maxWidth:250}).setContent(`
      <div style="font-family:'Outfit',sans-serif;padding:2px 0">
        <div style="font-weight:700;color:#0d1e45;font-size:.94rem;margin-bottom:3px">${esc(a.assemblee)}</div>
        <div style="color:#bf2c1e;font-size:.77rem;font-weight:600;margin-bottom:8px">${zone?zone.label:a.zone}</div>
        <div style="font-size:.81rem;color:#374151;margin-bottom:3px"><b>Évangéliste :</b> ${esc(a.evangeliste)}</div>
        <div style="font-size:.81rem;color:#374151;margin-bottom:3px"><b>Contact :</b> <a href="tel:${esc(a.contact)}" style="color:#bf2c1e;text-decoration:none">${a.contact||'—'}</a></div>
        <div style="font-size:.81rem;color:#374151;margin-bottom:8px"><b>Lieu :</b> ${esc(a.ville||'—')}</div>
        <div style="background:#f8f6f0;border-radius:5px;padding:6px 9px;font-size:.78rem;color:#64748b;font-style:italic">🔐 Effectifs réservés aux coordinateurs</div>
      </div>`));
    mapMarkers.push(m);
  });
  renderAssemblyList('',activeZoneFilter);
  document.getElementById('mapCount').textContent=filtered.length;
}

function renderAssemblyList(query,zoneFilter) {
  const container=document.getElementById('assemblyList');
  container.innerHTML='';
  const filtered=assemblies.filter(a=>{
    const zOk=!zoneFilter||zoneFilter==='all'||a.zone===zoneFilter;
    if (!zOk) return false;
    if (!query) return true;
    return a.assemblee.toLowerCase().includes(query)||a.evangeliste.toLowerCase().includes(query)||(a.ville||'').toLowerCase().includes(query);
  });
  if (!filtered.length) { const p=document.createElement('p'); p.className='ac-empty'; p.textContent='Aucune assemblée trouvée'; container.appendChild(p); return; }
  filtered.forEach(a=>{
    const gi=assemblies.indexOf(a);
    const zone=ZONES.find(z=>z.id===a.zone);
    const card=document.createElement('div');
    card.className='assembly-card'; card.setAttribute('role','listitem');
    card.innerHTML=`<div class="ac-name">${esc(a.assemblee)}</div><div class="ac-ev">${esc(a.evangeliste)}</div>${a.contact?`<div class="ac-ev">📞 ${esc(a.contact)}</div>`:''}<span class="ac-zone">${zone?zone.label.split('—')[0].trim():a.zone}</span>`;
    card.addEventListener('click',()=>{
      document.querySelectorAll('.assembly-card').forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      if (a.lat&&a.lng) {
        leafletMap.setView([a.lat,a.lng],14);
        const mIdx=assemblies.filter(x=>x.lat&&x.lng).indexOf(a);
        if (mapMarkers[mIdx]) mapMarkers[mIdx].openPopup();
      }
    });
    container.appendChild(card);
  });
}

/* ════════════════════════════
   STATISTIQUES HERO
════════════════════════════ */
function updateHeroStats() {
  const fideles=assemblies.reduce((s,a)=>s+(a.hommes||0)+(a.femmes||0)+(a.enfants||0),0);
  const collecte=assemblies.reduce((s,a)=>s+(a.collecte||0),0);
  animCount('statZones',12);
  animCount('statAssemblees',assemblies.length);
  animCount('statFideles',fideles);
  animCount('statCollecte',collecte);
}
function animCount(id,target){const el=document.getElementById(id);let n=0;const step=Math.max(1,Math.floor(target/50));const t=setInterval(()=>{n=Math.min(n+step,target);el.textContent=fmt(n);if(n>=target)clearInterval(t);},25);}

/* ════════════════════════════
   GÉNÉRATION PDF (jsPDF)
════════════════════════════ */
function generatePDF(zoneOnly) {
  showSendingOverlay(true,'Génération du PDF…');
  setTimeout(()=>{
    try {
      const {jsPDF}=window.jspdf;
      const doc=new jsPDF({orientation:'landscape',unit:'mm',format:'a4'});
      const list=zoneOnly?getZoneData():assemblies;
      const title=zoneOnly?`Rapport Zone — ${currentZone.label}`:'Recensement Général — Église du Christ au Bénin';
      // En-tête
      doc.setFillColor(13,30,69); doc.rect(0,0,297,22,'F');
      doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(13);
      doc.text('ÉGLISE DU CHRIST AU BÉNIN',148.5,9,{align:'center'});
      doc.setFontSize(9); doc.setFont('helvetica','normal');
      doc.text(title,148.5,15,{align:'center'});
      doc.setTextColor(13,30,69);
      // Date
      doc.setFontSize(8);
      doc.text(`Généré le ${new Date().toLocaleDateString('fr-FR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}`,10,28);
      if (zoneOnly) doc.text(`Coordinateur : ${currentZone.coord}`,10,33);
      // Tableau
      const startY=zoneOnly?37:30;
      let rows=[], H=0,F=0,E=0,C=0;
      if (zoneOnly) {
        list.forEach((a,i)=>{const t=(a.hommes||0)+(a.femmes||0)+(a.enfants||0);H+=a.hommes||0;F+=a.femmes||0;E+=a.enfants||0;C+=a.collecte||0;rows.push([i+1,a.assemblee,a.evangeliste,a.contact||'—',a.hommes||0,a.femmes||0,a.enfants||0,t,a.collecte?fmt(a.collecte)+' F':'—',a.signature||'—']);});
        rows.push(['','','','TOTAUX',H,F,E,H+F+E,fmt(C)+' FCFA','']);
        doc.autoTable({startY,head:[['N°','Assemblée','Évangéliste','Contact','H.','F.','Enf.','Total','Collecte/Dim.','Signature']],body:rows,styles:{fontSize:7,cellPadding:2},headStyles:{fillColor:[13,30,69],textColor:255,fontStyle:'bold'},alternateRowStyles:{fillColor:[248,246,240]},footStyles:{fillColor:[191,44,30],textColor:255},margin:{left:8,right:8}});
      } else {
        // Par zone
        let currentY=startY;
        ZONES.forEach(zone=>{
          const zList=assemblies.filter(a=>a.zone===zone.id);
          if(!zList.length) return;
          let zH=0,zF=0,zE=0,zC=0;
          const zRows=zList.map((a,i)=>{const t=(a.hommes||0)+(a.femmes||0)+(a.enfants||0);zH+=a.hommes||0;zF+=a.femmes||0;zE+=a.enfants||0;zC+=a.collecte||0;H+=a.hommes||0;F+=a.femmes||0;E+=a.enfants||0;C+=a.collecte||0;return[a.n||i+1,a.assemblee,a.evangeliste,a.contact||'—',a.hommes||0,a.femmes||0,a.enfants||0,t,a.collecte?fmt(a.collecte)+' F':'—'];});
          zRows.push(['','','TOTAL ZONE','',zH,zF,zE,zH+zF+zE,fmt(zC)+' F']);
          doc.autoTable({startY:currentY,head:[[{content:`${zone.label} — Coord. : ${zone.coord}`,colSpan:9,styles:{fillColor:[13,30,69],textColor:255,fontStyle:'bold',fontSize:8}}],['N°','Assemblée','Évangéliste','Contact','H.','F.','Enf.','Total','Collecte/Dim.']],body:zRows,styles:{fontSize:6.5,cellPadding:1.8},headStyles:{fillColor:[22,37,84],textColor:255},alternateRowStyles:{fillColor:[248,246,240]},margin:{left:8,right:8},didDrawPage:()=>{currentY=20;}});
          currentY=doc.lastAutoTable.finalY+4;
        });
        // Totaux nationaux
        doc.setFillColor(191,44,30); doc.setTextColor(255);
        doc.setFont('helvetica','bold'); doc.setFontSize(8);
        if (currentY>175) { doc.addPage(); currentY=20; }
        doc.rect(8,currentY,281,8,'F');
        doc.text(`TOTAUX NATIONAUX : ${fmt(H+F+E)} fidèles (H:${H} F:${F} Enf:${E}) — Collecte/dim : ${fmt(C)} FCFA`,148.5,currentY+5,{align:'center'});
      }
      // Pied de page
      const pages=doc.internal.getNumberOfPages();
      for(let i=1;i<=pages;i++){doc.setPage(i);doc.setFontSize(7);doc.setTextColor(150);doc.text(`Église du Christ au Bénin — Recensement 2025 — Page ${i}/${pages}`,148.5,205,{align:'center'});}
      doc.save(zoneOnly?`Rapport_${currentZone.id}_2025.pdf`:'Recensement_National_ECB_2025.pdf');
      showSendingOverlay(false);
      showToast('✅ PDF généré et téléchargé !');
    } catch(e) {
      console.error(e);
      showSendingOverlay(false);
      showToast('Erreur lors de la génération du PDF.','error');
    }
  },400);
}

/* ════════════════════════════
   RAPPORT EMAIL
════════════════════════════ */
function buildReportText() {
  const list=getZoneData();
  let H=0,F=0,E=0,C=0;
  const lines=list.map((a,i)=>{const t=(a.hommes||0)+(a.femmes||0)+(a.enfants||0);H+=a.hommes||0;F+=a.femmes||0;E+=a.enfants||0;C+=a.collecte||0;return`${i+1}. ${a.assemblee} [${a.ville||'—'}]\n   Évangéliste : ${a.evangeliste}\n   Contact : ${a.contact||'—'}\n   Effectifs : ${a.hommes||0}H | ${a.femmes||0}F | ${a.enfants||0}E = ${t} total\n   Collecte/Dim : ${a.collecte?fmt(a.collecte)+' FCFA':'—'}\n   Signature : ${a.signature||'—'}`;}).join('\n\n');
  const sep='='.repeat(54);
  const extra=(document.getElementById('senderMessage')?.value||'').trim();
  return `ÉGLISE DU CHRIST AU BÉNIN\nFICHE DE RECENSEMENT GÉNÉRAL 2025\n${sep}\nZone : ${currentZone.label}\nCoordinateur : ${currentZone.coord}\nDate : ${new Date().toLocaleDateString('fr-FR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}\n${sep}\n\nASSEMBLÉES DE LA ZONE :\n\n${lines||'(aucune)'}\n\n${sep}\nTOTAUX : ${H}H | ${F}F | ${E}Enf | TOTAL : ${H+F+E}\nCollecte/dim. : ${fmt(C)} FCFA\n${sep}\n${extra?'\nObservations :\n'+extra+'\n':''}\nN.B. : Généré depuis le Portail Officiel ECB.`;
}

async function sendReport() {
  const list=getZoneData();
  if (!list.length) { showToast('Aucune assemblée à rapporter.','error'); return; }
  closeModal('sendModal');
  showSendingOverlay(true,'Envoi du rapport…');
  const senderEmail=document.getElementById('senderEmail').value.trim();
  const reportText=buildReportText();
  const subject=`Rapport Recensement 2025 — ${currentZone.label}`;
  let ok=false;
  if (EMAILJS_SERVICE_ID!=='YOUR_SERVICE_ID') {
    try { emailjs.init(EMAILJS_PUBLIC_KEY); await emailjs.send(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,{to_email:'michdeg32@gmail.com',from_email:senderEmail||'portail@ecb.bj',zone:currentZone.label,coordinateur:currentZone.coord,rapport:reportText,subject}); ok=true; }
    catch(e){ console.warn('EmailJS failed:',e); }
  }
  setTimeout(()=>{
    showSendingOverlay(false);
    if (ok) { showToast('✅ Rapport envoyé au Bureau du Comité !'); }
    else { window.location.href=`mailto:michdeg32@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(reportText)}${senderEmail?'&cc='+encodeURIComponent(senderEmail):''}`;showToast('📬 Client mail ouvert avec le rapport.','warn'); }
  },1500);
}

/* ════════════════════════════
   MODALS
════════════════════════════ */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id){ document.getElementById(id).classList.remove('open'); }

/* ════════════════════════════
   TOAST / OVERLAY
════════════════════════════ */
let toastTimer=null;
function showToast(msg,type='success'){const el=document.getElementById('toast');el.textContent=msg;el.className=`toast show${type!=='success'?' '+type:''}`;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),4500);}
function showSendingOverlay(v,msg=''){const el=document.getElementById('sendingOverlay');if(msg) document.getElementById('sendingMsg').textContent=msg;el.classList.toggle('open',v);el.setAttribute('aria-hidden',String(!v));}

/* ════════════════════════════
   UTILITAIRES
════════════════════════════ */
function esc(s){if(!s)return'';return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function fmt(n){return Number(n).toLocaleString('fr-FR');}
function fmtDate(d){try{return new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});}catch{return d;}}

/* ════════════════════════════
   INITIALISATION
════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{

  // Peupler select zones
  const sel=document.getElementById('loginZone');
  ZONES.forEach(z=>{ const o=document.createElement('option'); o.value=z.id; o.textContent=z.label; sel.appendChild(o); });

  // Carte
  initMap();
  updateHeroStats();
  renderActivitesPublic();

  // Hamburger
  const hb=document.getElementById('hamburger'),nl=document.getElementById('navLinks');
  hb.addEventListener('click',()=>{ const o=nl.classList.toggle('open'); hb.setAttribute('aria-expanded',String(o)); });
  nl.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{ nl.classList.remove('open'); hb.setAttribute('aria-expanded','false'); }));

  // Recherche carte
  document.getElementById('mapSearch').addEventListener('input',e=>renderAssemblyList(e.target.value.toLowerCase().trim(),activeZoneFilter));

  // Filtres zones carte
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      refreshMap(btn.dataset.zone);
    });
  });

  // Auth
  document.getElementById('loginBtn').addEventListener('click',doLogin);
  document.getElementById('loginCode').addEventListener('keydown',e=>{ if(e.key==='Enter') doLogin(); });
  document.getElementById('btnLogout').addEventListener('click',doLogout);

  // Dashboard assemblées
  document.getElementById('btnAddAssembly').addEventListener('click',openAddModal);
  document.getElementById('btnSaveAssembly').addEventListener('click',saveAssembly);
  document.getElementById('dashTableBody').addEventListener('click',e=>{
    const eb=e.target.closest('.btn-edit'), db=e.target.closest('.btn-del');
    if(eb) openEditModal(parseInt(eb.dataset.idx));
    if(db) deleteAssembly(parseInt(db.dataset.idx));
  });

  // Dashboard activités
  document.getElementById('btnAddActivite').addEventListener('click',openAddActiviteModal);
  document.getElementById('btnSaveActivite').addEventListener('click',saveActivite);

  // Tabs dashboard
  document.querySelectorAll('.dash-tab').forEach(tab=>{
    tab.addEventListener('click',()=>{
      document.querySelectorAll('.dash-tab').forEach(t=>t.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach(p=>p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  // Envoi rapport
  document.getElementById('btnOpenSend').addEventListener('click',()=>openModal('sendModal'));
  document.getElementById('btnConfirmSend').addEventListener('click',sendReport);

  // PDF
  document.getElementById('btnDownloadNational').addEventListener('click',()=>generatePDF(false));
  document.getElementById('btnDownloadZone').addEventListener('click',()=>{ if(currentZone) generatePDF(true); });
  document.getElementById('btnUpdateNational').addEventListener('click',updateNational);

  // Modals fermeture
  document.querySelectorAll('[data-close]').forEach(btn=>btn.addEventListener('click',()=>closeModal(btn.dataset.close)));
  document.querySelectorAll('.modal-overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o) o.classList.remove('open'); }));
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open')); });

});
