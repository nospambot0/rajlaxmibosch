import { autoCatalogueProducts } from "./auto-catalogue";

export type CatalogueProduct = {
  id: string;
  name: string;
  model: string;
  category: string;
  categoryLabel: string;
  series: string;
  summary: string;
  image: string;
  imageAlt: string;
  officialUrl: string;
  highlights: string[];
  specs: { label: string; value: string }[];
  source: string;
  sourceChecked: string;
  manufacturerMrp: number | null;
  manufacturerMrpSourceUrl: string | null;
  manufacturerMrpCheckedAt: string | null;
  documentsUrl: string;
  retailer: { mrp: number | null; offerPrice: number | null; availability: "enquiry" | "in-stock" | "out-of-stock" };
};

const manuallyCuratedCatalogueProducts: CatalogueProduct[] = [
  {
    id: "sms6hmi00i", name: "Series 6 freestanding dishwasher 60 cm", model: "SMS6HMI00I",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 6",
    summary: "60 cm Series 6 freestanding dishwasher in brushed steel anti-fingerprint finish, with 15 place settings, six programmes, steam pre-treatment, Extra Clean Zone and Home Connect.", image: "https://media3.bsh-group.com/Product_Shots/5120x/23349764_SMS6HMI00I_STP_def.webp", imageAlt: "Bosch SMS6HMI00I product image",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6HMI00I", highlights: ["15 place settings","6 wash programmes","9 L water consumption per Eco cycle","42 dB noise level","Home Connect","Steam pre-treatment and Extra Clean Zone"],
    specs: [{"label":"Installation","value":"Freestanding"},{"label":"Capacity","value":"15 place settings"},{"label":"Programmes","value":"6"},{"label":"Water consumption","value":"9.0 L per Eco cycle"},{"label":"Noise level","value":"42 dB"},{"label":"Drying system","value":"Heat exchanger"},{"label":"Dimensions (H × W × D)","value":"845 × 600 × 600 mm"},{"label":"Net weight","value":"50.4 kg"},{"label":"Connectivity","value":"Home Connect"},{"label":"Finish","value":"Brushed steel anti-fingerprint"}],
    source: "Bosch Home Appliances India product page and official specification sheet; Decure.in cross-check", sourceChecked: "2026-12-21",
    manufacturerMrp: 79490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6HMI00I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "smp6hmi00i", name: "Series 6 freestanding dishwasher 60 cm", model: "SMP6HMI00I",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 6",
    summary: "60 cm Series 6 freestanding dishwasher in brushed steel anti-fingerprint finish, with 15 place settings, six programmes, heat-exchanger drying, VarioFlex baskets and Home Connect.", image: "https://media3.bsh-group.com/Product_Shots/5120x/25373937_SMP6HMI00I_STP_def.webp", imageAlt: "Bosch SMP6HMI00I product image",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMP6HMI00I", highlights: ["15 place settings","6 wash programmes","9 L water consumption per Eco cycle","42 dB noise level","Home Connect","Self-cleaning filter and VarioFlex baskets"],
    specs: [{"label":"Installation","value":"Freestanding"},{"label":"Capacity","value":"15 place settings"},{"label":"Programmes","value":"6"},{"label":"Water consumption","value":"9.0 L per Eco cycle"},{"label":"Noise level","value":"42 dB"},{"label":"Drying system","value":"Heat exchanger"},{"label":"Dimensions (H × W × D)","value":"845 × 600 × 600 mm"},{"label":"Net weight","value":"50.2 kg"},{"label":"Connectivity","value":"Home Connect"},{"label":"Finish","value":"Brushed steel anti-fingerprint"}],
    source: "Bosch Home Appliances India product page and official specification sheet; Decure.in cross-check", sourceChecked: "2026-12-21",
    manufacturerMrp: 84990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMP6HMI00I", manufacturerMrpCheckedAt: "2026-12-24",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "dwa91bj60i", name: "Series 2 wall-mounted cooker hood 90 cm", model: "DWA91BJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 2",
    summary: "90 cm matt-black wall-mounted cooker hood with glass and coated-steel body, LED lighting and three speed settings.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29454469_DWA91BJ60I_STP_def.webp", imageAlt: "Bosch DWA91BJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWA91BJ60I", highlights: ["90 cm width","Matt black finish","Wall-mounted design","69 dB sound power at max speed"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Colour","value":"Matt black"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Coil-coated steel and glass"},{"label":"Maximum sound power","value":"69 dB"},{"label":"Speed settings","value":"3-stage"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 25990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWA91BJ60I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwa98ij60i", name: "Series 4 wall-mounted cooker hood 90 cm", model: "DWA98IJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "90 cm black wall-mounted glass cooker hood with touch control, three fan speeds, LED lighting and 65-degree inclined capture design.", image: "https://media3.bsh-group.com/Product_Shots/25909175_DWA98IJ60I_STP_def.webp", imageAlt: "Bosch DWA98IJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWA98IJ60I", highlights: ["90 cm width","Black glass body","Touch control","Three fan speeds","LED lighting"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Glass"},{"label":"Speed settings","value":"3-stage"},{"label":"Noise level","value":"59–69 dB"},{"label":"Connected load","value":"182 W"},{"label":"Dimensions","value":"1500 × 895 × 420 mm"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 25490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWA98IJ60I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwb68ij60i", name: "Series 4 wall-mounted cooker hood 60 cm", model: "DWB68IJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "60 cm black wall-mounted cooker hood with BLDC motor, touch control, three speed settings, LED lighting and heat auto-clean.", image: "https://media3.bsh-group.com/Product_Shots/25909177_DWB68IJ60I_STP_def.webp", imageAlt: "Bosch DWB68IJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB68IJ60I", highlights: ["60 cm width","BLDC motor","1800 m³/h advertised maximum extraction","Heat auto-clean","LED lighting"],
    specs: [{"label":"Width","value":"60 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Glass"},{"label":"Motor power","value":"180 W"},{"label":"Speed settings","value":"3-stage"},{"label":"Sound power at max speed","value":"69 dB"},{"label":"Maximum extraction (IS 374)","value":"1300 m³/h"},{"label":"Dimensions","value":"470 × 600 × 450 mm"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 31490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB68IJ60I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwk91cj60i", name: "Series 4 wall-mounted cooker hood 90 cm", model: "DWK91CJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "90 cm black inclined wall-mounted cooker hood with touch controls, LED lighting and four speed settings plus intensive mode.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29458760_DWK91CJ60I_STP_def.webp", imageAlt: "Bosch DWK91CJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK91CJ60I", highlights: ["90 cm width","Black inclined glass design","Touch control","Four speeds plus intensive mode","69 dB maximum sound power"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Colour","value":"Black"},{"label":"Body material","value":"Coil-coated steel and glass"},{"label":"Speed settings","value":"4-stage + 1 intensive"},{"label":"Sound power at max speed","value":"69 dB"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 39990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK91CJ60I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwb91qk62i", name: "Series 6 wall-mounted cooker hood 90 cm", model: "DWB91QK62I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "90 cm black glass wall-mounted cooker hood with BLDC motor, automatic suction adjustment, heat auto-clean and nine speed settings plus intensive mode.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29676509_DWB91QK62I_STP_def.webp", imageAlt: "Bosch DWB91QK62I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB91QK62I", highlights: ["90 cm width","BLDC motor","Up to 1800 m³/h advertised extraction","Automatic suction adjustment","Heat auto-clean"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Glass"},{"label":"Motor power","value":"190 W"},{"label":"Speed settings","value":"9-stage + intensive"},{"label":"Sound power at max speed","value":"69 dB"},{"label":"Dimensions","value":"470 × 900 × 450 mm"},{"label":"LED power","value":"3 W"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 51990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB91QK62I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwk91qk62i", name: "Series 6 inclined wall-mounted cooker hood 90 cm", model: "DWK91QK62I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "90 cm black inclined wall-mounted cooker hood with BLDC motor, 65-degree capture design, heat auto-clean and four speeds plus intensive mode.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29676344_DWK91QK62I_STP_def.webp", imageAlt: "Bosch DWK91QK62I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK91QK62I", highlights: ["90 cm width","Inclined glass design","BLDC motor","Up to 1800 m³/h advertised extraction","Heat auto-clean"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Coil-coated steel and glass"},{"label":"Motor power","value":"180 W"},{"label":"Speed settings","value":"4-stage + 1 intensive"},{"label":"Sound power at max speed","value":"69 dB"},{"label":"Dimensions","value":"1100 × 895 × 340 mm"},{"label":"LED power","value":"3 W"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 50690, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK91QK62I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwb61qk62i", name: "Series 6 wall-mounted cooker hood 60 cm", model: "DWB61QK62I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "60 cm black glass wall-mounted cooker hood with BLDC motor, heat sensor, automatic suction adjustment and nine speed settings plus intensive mode.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29675877_DWB61QK62I_STP_def.webp", imageAlt: "Bosch DWB61QK62I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB61QK62I", highlights: ["60 cm width","BLDC motor","Heat sensor","Automatic suction adjustment","Daylight Optimisation"],
    specs: [{"label":"Width","value":"60 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Glass"},{"label":"Motor power","value":"190 W"},{"label":"Speed settings","value":"9-stage + intensive"},{"label":"Sound power at max speed","value":"69 dB"},{"label":"Dimensions","value":"470 × 600 × 450 mm"},{"label":"LED power","value":"3 W"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 42690, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB61QK62I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwk61qk62i", name: "Series 6 inclined wall-mounted cooker hood 60 cm", model: "DWK61QK62I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "60 cm black inclined wall-mounted cooker hood with BLDC motor, heat auto-clean, 65-degree capture design and four speed settings plus intensive mode.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29675882_DWK61QK62I_STP_def.webp", imageAlt: "Bosch DWK61QK62I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK61QK62I", highlights: ["60 cm width","Inclined glass design","BLDC motor","Heat auto-clean","69 dB maximum sound power"],
    specs: [{"label":"Width","value":"60 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Body material","value":"Coil-coated steel and glass"},{"label":"Motor power","value":"180 W"},{"label":"Speed settings","value":"4-stage + 1 intensive"},{"label":"Sound power at max speed","value":"69 dB"},{"label":"Dimensions","value":"810 × 595 × 340 mm"},{"label":"LED power","value":"3 W"}],
    source: "Bosch Home Appliances India product page and product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 41390, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWK61QK62I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "bel553ms0i", name: "Series 4 built-in microwave with grill 25 L", model: "BEL553MS0I",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 4",
    summary: "25 L built-in microwave with grill, 900 W microwave power, eight automatic programmes and five power levels. Stainless-steel finish with stainless-steel interior.",
    image: "https://media3.bsh-group.com/Product_Shots/MCSA02120299_BEL553MS0B_CompactOven_Bosch_STP_def.webp", imageAlt: "Bosch BEL553MS0I built-in microwave product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL553MS0I",
    highlights: ["25 L cavity capacity", "900 W maximum microwave power", "1,200 W grill", "AutoPilot 8 automatic programmes", "Five power levels"],
    specs: [{"label":"Capacity","value":"25 L"},{"label":"Maximum microwave power","value":"900 W"},{"label":"Grill power","value":"1,200 W"},{"label":"Automatic programmes","value":"8"},{"label":"Power levels","value":"5"},{"label":"Dimensions","value":"382 × 594 × 388 mm"},{"label":"Interior","value":"Stainless steel"}],
    source: "Bosch Home Appliances India product page and official product specification sheet; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 67990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL553MS0I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "bic7101b1", name: "Series 8 built-in warming drawer 60 × 14 cm", model: "BIC7101B1",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 8",
    summary: "Black built-in warming drawer with electronic controls, space for up to 12 place settings and Home Connect connectivity.", image: "https://media3.bsh-group.com/Product_Shots/19882832_BIC7101B1_STP_def.webp", imageAlt: "Bosch BIC7101B1 product image",
    officialUrl: "https://www.bosch-home.in/en/product/platewarmerswarmingdrawers/BIC7101B1", highlights: ["60 × 14 cm built-in format","Electronic controls","Holds up to 12 plates","Home Connect"],
    specs: [{"label":"Dimensions","value":"140 × 594 × 518 mm"},{"label":"Control type","value":"Electronic"},{"label":"Maximum number of plates","value":"12"},{"label":"Maximum number of espresso cups","value":"64"},{"label":"Connectivity","value":"Home Connect"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 109990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/platewarmerswarmingdrawers/BIC7101B1", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "bel554mb0i", name: "Series 6 built-in microwave with grill 25 L", model: "BEL554MB0I",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 6",
    summary: "Black 25 L built-in microwave with grill, 900 W microwave power, eight automatic programmes and five power levels.", image: "https://media3.bsh-group.com/Product_Shots/23599508_BEL554MB0_CompactOven_Bosch_STP_def.webp", imageAlt: "Bosch BEL554MB0I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL554MB0I", highlights: ["25 L capacity","900 W microwave power","1,200 W quartz grill","AutoPilot 8","Five power levels"],
    specs: [{"label":"Capacity","value":"25 L"},{"label":"Maximum microwave power","value":"900 W"},{"label":"Grill power","value":"1,200 W"},{"label":"Automatic programmes","value":"8"},{"label":"Dimensions","value":"382 × 594 × 388 mm"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 73990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL554MB0I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "pie63kbb5e", name: "Series 4 induction hob 60 cm", model: "PIE63KBB5E",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 4",
    summary: "60 cm black induction hob with four cooking zones, TouchControl, Power Boost, Quick Start, Restart and a switch-off timer.", image: "https://media3.bsh-group.com/Product_Shots/5120x/17738451_PIE63KBB5E_STP_def.webp", imageAlt: "Bosch PIE63KBB5E product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/inductionandelectrohobs/induction-hobs/PIE63KBB5E", highlights: ["60 cm induction hob","Four cooking zones","Power Boost","17-stage power settings","TouchControl"],
    specs: [{"label":"Width","value":"60 cm"},{"label":"Cooking zones","value":"4"},{"label":"Zone diameters","value":"2 × 18 cm, 1 × 14.5 cm, 1 × 21 cm"},{"label":"Control","value":"TouchControl +/-"},{"label":"Power settings","value":"17-stage per zone"},{"label":"Dimensions","value":"51 × 592 × 522 mm"},{"label":"Connected load","value":"7,400 W"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 84990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/inductionandelectrohobs/induction-hobs/PIE63KBB5E", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "pph9o6f20i", name: "Series 6 gas hob 90 cm", model: "PPH9O6F20I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "90 cm black frameless tempered-glass gas hob with four burners, cast-iron pan supports and flame-failure safety on all burners.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29290283_PPH9O6F20I_STP_def.webp", imageAlt: "Bosch PPH9O6F20I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/gas-hobs/gas-hobs-90-cm/PPH9O6F20I", highlights: ["90 cm width","Four cooking positions","Tempered-glass surface","Cast-iron pan supports","Flame-failure safety"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Cooking positions","value":"4"},{"label":"Surface","value":"Tempered glass"},{"label":"Pan supports","value":"Cast iron"},{"label":"Dimensions","value":"45 × 900 × 520 mm"},{"label":"Gas connection rating","value":"8,300 W"},{"label":"Safety","value":"Flame-failure safety device"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 63490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/gas-hobs/gas-hobs-90-cm/PPH9O6F20I", manufacturerMrpCheckedAt: "2026-12-21",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "bel550ms0i", name: "Series 4 built-in microwave with grill 25 L", model: "BEL550MS0I",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 4",
    summary: "25 L built-in microwave with microwave and quartz-grill cooking, five microwave power levels and stainless-steel interior.", image: "https://media3.bsh-group.com/Product_Shots/5120x/MCSA02032222_BEL550MS0_CompactOven_Bosch_STP_def.webp", imageAlt: "Bosch BEL550MS0I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/microwave/builtinmicrowave/BEL550MS0I", highlights: ["25 L cavity","900 W maximum microwave power","1,200 W quartz grill","Five microwave power levels"],
    specs: [{"label":"Capacity","value":"25 L"},{"label":"Maximum microwave power","value":"900 W"},{"label":"Grill power","value":"1,200 W"},{"label":"Dimensions","value":"382 × 594 × 388 mm"},{"label":"Interior","value":"Stainless steel"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 58990, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "pnf9b6f20i", name: "Series 4 gas hob 90 cm", model: "PNF9B6F20I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "90 cm tempered-glass gas hob with four cooking positions, cast-iron pan supports and flame-failure safety on all burners.", image: "https://media3.bsh-group.com/Product_Shots/19898052_PNF9B6F20I_STP_def.webp", imageAlt: "Bosch PNF9B6F20I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/gas-hobs/gas-hobs-90-cm/PNF9B6F20I", highlights: ["90 cm tempered-glass surface","Four cooking positions","Cast-iron pan supports","Flame-failure safety device"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Cooking positions","value":"4"},{"label":"Surface","value":"Tempered glass"},{"label":"Pan supports","value":"Cast iron"},{"label":"Dimensions","value":"45 × 915 × 520 mm"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 76990, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "prs9o6t20i", name: "Series 8 gas hob 90 cm", model: "PRS9O6T20I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 8",
    summary: "90 cm frameless tempered-glass gas hob with five cooking positions and separable cast-iron pan supports.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29290277_PRS9O6T20I_STP_def.webp", imageAlt: "Bosch PRS9O6T20I product image",
    officialUrl: "https://www.bosch-home.in/en/product/PRS9O6T20I", highlights: ["90 cm width","Five cooking positions","Frameless tempered glass","Separable cast-iron pan supports"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Cooking positions","value":"5"},{"label":"Surface","value":"Tempered glass"},{"label":"Pan supports","value":"Separable cast iron"},{"label":"Frame","value":"Frameless"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 79990, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "prh9o6t20i", name: "Series 8 gas hob 90 cm", model: "PRH9O6T20I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 8",
    summary: "90 cm frameless tempered-glass gas hob with four cooking positions, separable cast-iron pan supports and biomethane readiness.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29290284_PRH9O6T20I_STP_def.webp", imageAlt: "Bosch PRH9O6T20I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/gas-hobs/gas-hobs-90-cm/PRH9O6T20I", highlights: ["90 cm width","Four cooking positions","Frameless tempered glass","Biomethane ready"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Cooking positions","value":"4"},{"label":"Surface","value":"Tempered glass"},{"label":"Pan supports","value":"Separable cast iron"},{"label":"Gas compatibility","value":"Natural gas and LPG (with included nozzle set)"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 70990, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ppe9o6f20i", name: "Series 6 gas hob 90 cm", model: "PPE9O6F20I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 6",
    summary: "90 cm frameless tempered-glass gas hob with three cooking positions and cast-iron pan supports.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29290276_PPE9O6F20I_STP_def.webp", imageAlt: "Bosch PPE9O6F20I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/gas-hobs/gas-hobs-90-cm/PPE9O6F20I", highlights: ["90 cm width","Three cooking positions","Frameless tempered glass","Cast-iron pan supports"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Cooking positions","value":"3"},{"label":"Surface","value":"Tempered glass"},{"label":"Pan supports","value":"Cast iron single"},{"label":"Frame","value":"Frameless"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 53490, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwb91cj60i", name: "Series 4 wall-mounted cooker hood 90 cm", model: "DWB91CJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "90 cm black wall-mounted cooker hood with touch controls, four speed settings plus intensive mode and LED lighting.", image: "https://media3.bsh-group.com/Product_Shots/5120x/29458465_DWB91CJ60I_STP_def.webp", imageAlt: "Bosch DWB91CJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWB91CJ60I", highlights: ["90 cm wall-mounted design","Touch controls","Four speeds plus intensive mode","LED lighting"],
    specs: [{"label":"Width","value":"90 cm"},{"label":"Motor power","value":"180 W"},{"label":"Speed settings","value":"4-stage + 1 intensive"},{"label":"Noise level at max speed","value":"Not stated in checked overview"},{"label":"Dimensions","value":"470 × 895 × 450 mm"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 34690, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "dwa68ij60i", name: "Series 4 wall-mounted cooker hood 60 cm", model: "DWA68IJ60I",
    category: "Hobs & chimneys", categoryLabel: "Cooking", series: "Series 4",
    summary: "60 cm black wall-mounted cooker hood with automatic heat-cleaning technology and LED lighting.", image: "https://media3.bsh-group.com/Product_Shots/25909172_DWA68IJ60I_STP_def.webp", imageAlt: "Bosch DWA68IJ60I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-hoods/wall-mounted-hoods/DWA68IJ60I", highlights: ["60 cm width","Automatic heat-cleaning technology","Black finish","LED lighting"],
    specs: [{"label":"Width","value":"60 cm"},{"label":"Installation","value":"Wall-mounted"},{"label":"Colour","value":"Black"},{"label":"Maximum sound power","value":"69 dB"},{"label":"Cleaning","value":"Automatic heat-cleaning"}],
    source: "Bosch Home Appliances India product page; MRP from RajlaxmiDisplay spreadsheet", sourceChecked: "2026-12-21",
    manufacturerMrp: 22990, manufacturerMrpSourceUrl: null, manufacturerMrpCheckedAt: null,
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "wga254zsin", name: "Series 6 front-loading washing machine 10 kg", model: "WGA254ZSIN",
    manufacturerMrp: 71490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254ZSIN",
    manufacturerMrpCheckedAt: "2026-12-14",
    category: "Washing machines", categoryLabel: "Laundry", series: "Series 6",
    summary: "10 kg front-loading washer with 1400 rpm spin speed, Reload and SilentPowerDrive.", image: "https://media3.bsh-group.com/Product_Shots/5120x/25838190_WGA254ZSIN_STP_def.webp", imageAlt: "Bosch WGA254ZSIN product image",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254ZSIN", highlights: ["10 kg capacity","1400 rpm spin speed","Reload function","SilentPowerDrive"],
    specs: [{"label":"Capacity","value":"10 kg"},{"label":"Maximum spin speed","value":"1400 rpm"},{"label":"Key feature","value":"Reload"},{"label":"Drive","value":"SilentPowerDrive"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "wga244ztin", name: "Series 6 front-loading washing machine 9 kg", model: "WGA244ZTIN",
    manufacturerMrp: 69290,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA244ZTIN",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Washing machines", categoryLabel: "Laundry", series: "Series 6",
    summary: "9 kg front-loading washer with 1400 rpm spin speed, Anti Stain and SpeedPerfect.", image: "https://media3.bsh-group.com/Product_Shots/5120x/24511597_WGA244ZTIN_STP_def.webp", imageAlt: "Bosch WGA244ZTIN product image",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA244ZTIN", highlights: ["9 kg capacity","1400 rpm spin speed","Anti Stain","SpeedPerfect"],
    specs: [{"label":"Capacity","value":"9 kg"},{"label":"Maximum spin speed","value":"1400 rpm"},{"label":"Key feature","value":"Anti Stain"},{"label":"Speed function","value":"SpeedPerfect"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "cmc36k23vi", name: "Series 6 top-freezer fridge-freezer", model: "CMC36K23VI",
    manufacturerMrp: 70190,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/free-standing-top-freezers/CMC36K23VI",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 6",
    summary: "Top-freezer fridge-freezer with Total No Frost cooling and VarioInverter technology.", image: "https://media3.bsh-group.com/Product_Shots/5120x/28465636_CMC36K23VI_PGA4_def.webp", imageAlt: "Bosch CMC36K23VI product image",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CMC36K23VI", highlights: ["Total No Frost","VarioInverter compressor","187 cm height","Made in India"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"187 × 67 cm"},{"label":"Cooling","value":"Total No Frost"},{"label":"Compressor","value":"VarioInverter"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc35s21vi", name: "Series 4 top-freezer fridge-freezer", model: "CTC35S21VI",
    manufacturerMrp: 62990,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/free-standing-top-freezers/CTC35S21VI",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "175 cm top-freezer fridge-freezer with Total No Frost and VitaFresh.", image: "https://media3.bsh-group.com/Product_Shots/5120x/28043003_CTC35S21VI_PGA4_def.webp", imageAlt: "Bosch CTC35S21VI product image",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC35S21VI", highlights: ["175 cm height","Total No Frost","VitaFresh","Silver finish"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"175 × 67 cm"},{"label":"Cooling","value":"Total No Frost"},{"label":"Freshness system","value":"VitaFresh"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "cmc33s23vi", name: "Series 6 top-freezer fridge-freezer", model: "CMC33S23VI",
    manufacturerMrp: 60290,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CMC33S23VI",
    manufacturerMrpCheckedAt: "2026-12-12",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 6",
    summary: "175 cm top-freezer fridge-freezer with Total No Frost cooling.", image: "https://media3.bsh-group.com/Product_Shots/5120x/28465620_CMC33S23VI_PGA4_def.webp", imageAlt: "Bosch CMC33S23VI product image",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CMC33S23VI", highlights: ["175 cm height","Total No Frost","Series 6","Silver finish"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"175 × 67 cm"},{"label":"Cooling","value":"Total No Frost"},{"label":"Series","value":"Series 6"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc29k22vi", name: "Series 4 top-freezer fridge-freezer", model: "CTC29K22VI",
    manufacturerMrp: 52440,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/CTC29K22VI",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "168 cm top-freezer fridge-freezer with Total No Frost cooling.", image: "https://media3.bsh-group.com/Product_Shots/5120x/28042986_CTC29K22VI_PGA3_def.webp", imageAlt: "Bosch CTC29K22VI product image",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC29K22VI", highlights: ["168 cm height","Total No Frost","Dark grey metallic"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"168 × 60.5 cm"},{"label":"Cooling","value":"Total No Frost"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc29s22vi", name: "Series 4 top-freezer fridge-freezer", model: "CTC29S22VI",
    manufacturerMrp: 52590,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/free-standing-top-freezers/CTC29S22VI",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "168 cm top-freezer fridge-freezer with Total No Frost cooling and silver finish.", image: "https://media3.bsh-group.com/Product_Shots/5120x/28222130_CTC29S22VI_PGA3_def.webp", imageAlt: "Bosch CTC29S22VI product image",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC29S22VI", highlights: ["168 cm height","Total No Frost","Silver finish"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"168 × 60.5 cm"},{"label":"Cooling","value":"Total No Frost"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "sms66gb01i", name: "Series 6 freestanding dishwasher 60 cm", model: "SMS66GB01I",
    manufacturerMrp: 64490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS66GB01I",
    manufacturerMrpCheckedAt: "2026-12-24",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 6",
    summary: "Black 60 cm freestanding dishwasher with six programmes and Bosch wash technology.", image: "https://media3.bsh-group.com/Product_Shots/5120x/27434028_SMS66GB01I_STP_def.webp", imageAlt: "Bosch SMS66GB01I product image",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS66GB01I", highlights: ["60 cm freestanding design","Series 6","Black finish"],
    specs: [{"label":"Installation","value":"Freestanding"},{"label":"Width","value":"60 cm"},{"label":"Finish","value":"Black"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "smv6hmx01i", name: "Series 6 fully integrated dishwasher 60 cm", model: "SMV6HMX01I",
    manufacturerMrp: 92490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/built-in-dishwashers/fully-integrated-dishwasher-60-cm/SMV6HMX01I",
    manufacturerMrpCheckedAt: "2026-12-24",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 6",
    summary: "Fully integrated 60 cm dishwasher designed for a seamless kitchen fit.", image: "https://media3.bsh-group.com/Product_Shots/5120x/23349767_SMV6HMX01I_STP_def.webp", imageAlt: "Bosch SMV6HMX01I product image",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/built-in-dishwashers/fully-integrated-dishwasher-60-cm/SMV6HMX01I", highlights: ["Fully integrated","60 cm width","Series 6"],
    specs: [{"label":"Installation","value":"Fully integrated"},{"label":"Width","value":"60 cm"},{"label":"Series","value":"Series 6"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "smi4iks00i", name: "Series 4 semi-integrated dishwasher 60 cm", model: "SMI4IKS00I",
    manufacturerMrp: 83990,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/built-in-dishwashers/semi-integrated-dishwasher-60-cm/SMI4IKS00I",
    manufacturerMrpCheckedAt: "2026-12-24",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 4",
    summary: "Semi-integrated 60 cm dishwasher with stainless-steel front.", image: "https://media3.bsh-group.com/Product_Shots/5120x/23353200_SMI4IKS00I_STP_def.webp", imageAlt: "Bosch SMI4IKS00I product image",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/built-in-dishwashers/semi-integrated-dishwasher-60-cm/SMI4IKS00I", highlights: ["Semi-integrated design","60 cm width","Stainless steel finish"],
    specs: [{"label":"Installation","value":"Semi-integrated"},{"label":"Width","value":"60 cm"},{"label":"Finish","value":"Stainless steel"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "hjg852yb0i", name: "Series 6 built-in oven 60 × 60 cm", model: "HJG852YB0I",
    manufacturerMrp: 135000,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HJG852YB0I",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 6",
    summary: "Black Series 6 built-in oven for modern fitted kitchens.", image: "https://media3.bsh-group.com/Product_Shots/5120x/25497349_HJG852YB0I_STP_def.webp", imageAlt: "Bosch HJG852YB0I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HJG852YB0I", highlights: ["60 × 60 cm format","Series 6","Black finish"],
    specs: [{"label":"Type","value":"Built-in oven"},{"label":"Dimensions","value":"60 × 60 cm"},{"label":"Finish","value":"Black"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "hua716eg0i", name: "Series 4 built-in oven with added steam function", model: "HUA716EG0I",
    manufacturerMrp: 132990,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/HUA716EG0I",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 4",
    summary: "Series 4 built-in oven with added steam function and dark grey metallic finish.", image: "https://media3.bsh-group.com/Product_Shots/5120x/25862471_HUA716EG0I_PGA_1_def.webp", imageAlt: "Bosch HUA716EG0I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HUA716EG0I", highlights: ["Added steam function","60 × 60 cm format","Dark grey metallic"],
    specs: [{"label":"Type","value":"Built-in oven with added steam function"},{"label":"Dimensions","value":"60 × 60 cm"},{"label":"Finish","value":"Dark grey metallic"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "hua716ea0i", name: "Series 4 built-in oven with added steam function", model: "HUA716EA0I",
    manufacturerMrp: 130990,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/HUA716EA0I",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 4",
    summary: "Series 4 black built-in oven with added steam function.", image: "https://media3.bsh-group.com/Product_Shots/5120x/25497345_HUA716EA0I_STP_def.webp", imageAlt: "Bosch HUA716EA0I product image",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HUA716EA0I", highlights: ["Added steam function","60 × 60 cm format","Black finish"],
    specs: [{"label":"Type","value":"Built-in oven with added steam function"},{"label":"Dimensions","value":"60 × 60 cm"},{"label":"Finish","value":"Black"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "wga244zpin",
    name: "Series 6 front-loading washing machine 9 kg",
    model: "WGA244ZPIN",
    manufacturerMrp: 77690,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA244ZPIN",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Washing machines",
    categoryLabel: "Laundry",
    series: "Series 6",
    summary: "9 kg front-loading washer with 1400 rpm spin speed, Anti Stain, SpeedPerfect and Reload.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/24491159_WGA244ZPIN_STP_def.webp",
    imageAlt: "Bosch Series 6 WGA244ZPIN front-loading washing machine",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA244ZPIN",
    highlights: ["9 kg capacity", "1400 rpm spin speed", "Anti Stain", "Reload function"],
    specs: [
      { label: "Capacity", value: "9 kg" },
      { label: "Maximum spin speed", value: "1400 rpm" },
      { label: "Dimensions (H × W × D)", value: "848 × 598 × 590 mm" },
      { label: "Drum volume", value: "60 litres" },
      { label: "Noise level (wash)", value: "54 dB(A)" },
      { label: "Home Connect", value: "No" },
      { label: "Reload function", value: "Yes" },
      { label: "Water protection", value: "Multiple water protection" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "sms6hmi01i",
    name: "Series 6 freestanding dishwasher 60 cm",
    model: "SMS6HMI01I",
    manufacturerMrp: 77490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/SMS6HMI01I",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Dishwashers",
    categoryLabel: "Kitchen",
    series: "Series 6",
    summary: "Freestanding 60 cm dishwasher with 15 place settings, six programmes, heat-exchanger drying and Home Connect.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/23349765_SMS6HMI01I_STP_def.webp",
    imageAlt: "Bosch Series 6 SMS6HMI01I freestanding dishwasher",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6HMI01I",
    highlights: ["15 place settings", "6 programmes", "Home Connect", "Extra Clean Zone"],
    specs: [
      { label: "Installation", value: "Freestanding with built-under possibility" },
      { label: "Place settings", value: "15" },
      { label: "Programmes", value: "6" },
      { label: "Water consumption", value: "9 litres" },
      { label: "Dimensions (H × W × D)", value: "845 × 600 × 600 mm" },
      { label: "Drying system", value: "Heat exchanger" },
      { label: "Cutlery system", value: "Third rack / cutlery drawer" },
      { label: "Home Connect", value: "Yes" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc35s22vi",
    name: "Series 4 top-freezer fridge-freezer",
    model: "CTC35S22VI",
    manufacturerMrp: 64690,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/free-standing-top-freezers/CTC35S22VI",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Refrigerators",
    categoryLabel: "Cooling",
    series: "Series 4",
    summary: "Freestanding top-freezer fridge-freezer, 175 cm tall, with Total No Frost and VitaFresh.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28043065_CTC35S22VI_STP_def.webp",
    imageAlt: "Bosch Series 4 CTC35S22VI silver top-freezer fridge-freezer",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC35S22VI",
    highlights: ["Total No Frost", "VitaFresh", "175 cm height", "Silver finish"],
    specs: [
      { label: "Type", value: "Freestanding top-freezer fridge-freezer" },
      { label: "Dimensions (H × W)", value: "175 × 67 cm" },
      { label: "Cooling", value: "Total No Frost" },
      { label: "Freshness system", value: "VitaFresh" },
      { label: "Home Connect", value: "No" },
      { label: "Colour", value: "Fine steel / silver" },
      { label: "Origin", value: "Made in India" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "wga254irin",
    name: "Series 6 front-loading washing machine 10 kg",
    model: "WGA254IRIN",
    manufacturerMrp: 77690,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254IRIN",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Washing machines",
    categoryLabel: "Laundry",
    series: "Series 6",
    summary: "10 kg front-loading washing machine with a 1400 rpm maximum spin speed and Reload function.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/27207068_WGA254IRIN_STP_def.webp",
    imageAlt: "Bosch Series 6 WGA254IRIN front-loading washing machine in cast iron grey",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254IRIN",
    highlights: ["10 kg capacity", "1400 rpm spin speed", "Reload function", "Made in India"],
    specs: [
      { label: "Capacity", value: "10 kg" },
      { label: "Maximum spin speed", value: "1400 rpm" },
      { label: "Dimensions (H × W × D)", value: "848 × 598 × 590 mm" },
      { label: "Drum volume", value: "60 litres" },
      { label: "Home Connect", value: "No" },
      { label: "Finish", value: "Cast iron grey" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "sms6iki01i",
    name: "Series 6 freestanding dishwasher 60 cm",
    model: "SMS6IKI01I",
    manufacturerMrp: 65490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6IKI01I",
    manufacturerMrpCheckedAt: "2026-12-24",
    category: "Dishwashers",
    categoryLabel: "Kitchen",
    series: "Series 6",
    summary: "60 cm freestanding dishwasher with 14 place settings, six programmes and Home Connect.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/23283772_SMS6IKI01I_STP_def.webp",
    imageAlt: "Bosch Series 6 SMS6IKI01I freestanding dishwasher in brushed steel anti-fingerprint finish",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6IKI01I",
    highlights: ["14 place settings", "6 programmes", "9.5 litre water use", "Home Connect"],
    specs: [
      { label: "Installation", value: "Freestanding, built-under possibility" },
      { label: "Place settings", value: "14" },
      { label: "Programmes", value: "6" },
      { label: "Water consumption", value: "9.5 litres" },
      { label: "Dimensions (H × W × D)", value: "845 × 600 × 600 mm" },
      { label: "Home Connect", value: "Yes" },
      { label: "Finish", value: "Brushed steel anti-fingerprint" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc39l01pi",
    name: "Series 4 top-freezer fridge-freezer",
    model: "CTC39L01PI",
    manufacturerMrp: 74590,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/CTC39L01PI",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Refrigerators",
    categoryLabel: "Cooling",
    series: "Series 4",
    summary: "Freestanding top-freezer fridge-freezer with Total No Frost, VitaFresh and VarioInverter compressor.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28043077_CTC39L01PI_STP_def.webp",
    imageAlt: "Bosch Series 4 CTC39L01PI top-freezer fridge-freezer",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC39L01PI",
    highlights: ["Total No Frost", "VitaFresh freshness system", "VarioInverter compressor", "Made in India"],
    specs: [
      { label: "Type", value: "Freestanding top-freezer fridge-freezer" },
      { label: "Dimensions (H × W)", value: "187 × 67 cm" },
      { label: "Freshness system", value: "VitaFresh" },
      { label: "Cooling highlights", value: "Total No Frost, Multi Airflow" },
      { label: "Compressor", value: "VarioInverter" },
      { label: "Finish", value: "Dark grey metallic" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "wga254zpin",
    name: "Series 6 washing machine, front loader 10 kg",
    model: "WGA254ZPIN",
    manufacturerMrp: 81890,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254ZPIN",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Washing machines",
    categoryLabel: "Laundry",
    series: "Series 6",
    summary: "10 kg front-loading washing machine with a 1400 rpm maximum spin speed, Anti Stain and Iron Steam Assist.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/25796548_WGA254ZPIN_STP_def.webp",
    imageAlt: "Bosch Series 6 WGA254ZPIN front-loading washing machine",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA254ZPIN",
    highlights: ["10 kg capacity", "1400 rpm spin speed", "Anti Stain", "Iron Steam Assist"],
    specs: [
      { label: "Capacity", value: "10 kg" },
      { label: "Maximum spin speed", value: "1400 rpm" },
      { label: "Dimensions (H × W × D)", value: "848 × 598 × 590 mm" },
      { label: "Home Connect", value: "No" },
      { label: "Colour", value: "Dark lake" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "sms46ki03i",
    name: "Series 4 free-standing dishwasher 60 cm",
    model: "SMS46KI03I",
    manufacturerMrp: 73490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS46KI03I",
    manufacturerMrpCheckedAt: "2026-12-24",
    category: "Dishwashers",
    categoryLabel: "Kitchen",
    series: "Series 4",
    summary: "Freestanding 60 cm dishwasher in brushed steel anti-fingerprint finish, with 15 place settings and six programmes.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/MCSA02916482_J1044_2247725_SMS46KI03I_CMYK_def.webp",
    imageAlt: "Bosch Series 4 SMS46KI03I freestanding dishwasher",
    officialUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS46KI03I",
    highlights: ["15 place settings", "6 programmes", "9.5 litre water use", "VarioFlex baskets"],
    specs: [
      { label: "Type", value: "Freestanding" },
      { label: "Place settings", value: "15" },
      { label: "Programmes", value: "6" },
      { label: "Water consumption", value: "9.5 litres" },
      { label: "Dimensions (H × W × D)", value: "845 × 600 × 600 mm" },
      { label: "Finish", value: "Brushed steel anti-fingerprint" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc39k22ai",
    name: "Series 4 fridge-freezer with top freezer",
    model: "CTC39K22AI",
    manufacturerMrp: 72490,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/CTC39K22AI",
    manufacturerMrpCheckedAt: "2026-11-06",
    category: "Refrigerators",
    categoryLabel: "Cooling",
    series: "Series 4",
    summary: "Freestanding top-freezer fridge-freezer in dark grey metallic finish, with Total No Frost.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28779808_CTC39K22AI_STP_def.webp",
    imageAlt: "Bosch Series 4 CTC39K22AI dark grey fridge-freezer",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC39K22AI",
    highlights: ["Total No Frost", "Top freezer design", "Dark grey metallic", "Made in India"],
    specs: [
      { label: "Type", value: "Freestanding top-freezer fridge-freezer" },
      { label: "Dimensions (H × W)", value: "187 × 67 cm" },
      { label: "Cooling", value: "Total No Frost" },
      { label: "Finish", value: "Dark grey metallic" },
      { label: "Origin", value: "Made in India" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "hjg852ygoi",
    name: "Series 6 built-in oven 60 × 60 cm",
    model: "HJG852YG0I",
    manufacturerMrp: 148990,
    manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HJG852YG0I",
    manufacturerMrpCheckedAt: "2026-12-18",
    category: "Ovens & cooking",
    categoryLabel: "Cooking",
    series: "Series 6",
    summary: "Built-in oven with AirFry function, 3D Hotair, eight heating modes and a 76 litre cavity.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/25497376_HJG852YG0I_STP_def.webp",
    imageAlt: "Bosch Series 6 HJG852YG0I built-in oven",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-ovens/built-in-oven/HJG852YG0I",
    highlights: ["76 litre cavity", "8 heating modes", "AirFry function", "3D Hotair"],
    specs: [
      { label: "Cavity volume", value: "76 litres" },
      { label: "Heating modes", value: "8" },
      { label: "Temperature range", value: "30–275 °C" },
      { label: "Dimensions (H × W × D)", value: "595 × 594 × 548 mm" },
      { label: "Connection rating", value: "3600 W" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "bcs71petin",
    name: "Unlimited 7 ProAnimal cordless vacuum cleaner",
    model: "BCS71PETIN",
    manufacturerMrp: null,
    manufacturerMrpSourceUrl: null,
    manufacturerMrpCheckedAt: null,
    category: "Vacuum cleaners",
    categoryLabel: "Floor care",
    series: "Unlimited 7",
    summary: "Cordless ProAnimal vacuum cleaner with a bendable Flex Tube, Quick Stand and exchangeable battery.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/22966880__BCS71PETIN_def.webp",
    imageAlt: "Bosch Unlimited 7 ProAnimal BCS71PETIN cordless vacuum cleaner",
    officialUrl: "https://www.bosch-home.in/en/product/vacuumcleaners/rechargeablefloorvacuumcleaners/unlimited/unlimited-7/BCS71PETIN",
    highlights: ["ProAnimal model", "Bendable Flex Tube", "Quick Stand", "Exchangeable 3.0 Ah battery"],
    specs: [
      { label: "Product type", value: "Cordless vacuum cleaner" },
      { label: "Range", value: "Unlimited 7" },
      { label: "Special feature", value: "ProAnimal" },
      { label: "Battery", value: "Exchangeable 3.0 Ah" }
    ],
    source: "Bosch Home Appliances India product page",
    sourceChecked: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },

  {
    id: "wga1320tin", name: "Series 4 front-loading washing machine 8 kg", model: "WGA1320TIN",
    category: "Washing machines", categoryLabel: "Laundry", series: "Series 4",
    summary: "8 kg front-loading washer with 1200 rpm spin speed, Reload and SpeedPerfect.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/26417991_WGA1320TIN_STP_def.webp", imageAlt: "Bosch WGA1320TIN front-loading washing machine",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA1320TIN",
    highlights: ["8 kg capacity","1200 rpm spin speed","Reload function","SpeedPerfect"],
    specs: [{"label":"Capacity","value":"8 kg"},{"label":"Maximum spin speed","value":"1200 rpm"},{"label":"Dimensions","value":"848 × 598 × 590 mm"},{"label":"Home Connect","value":"No"},{"label":"Finish","value":"Dark lake"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 64590, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA1320TIN", manufacturerMrpCheckedAt: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "wga1420tin", name: "Series 6 front-loading washing machine 9 kg", model: "WGA1420TIN",
    category: "Washing machines", categoryLabel: "Laundry", series: "Series 6",
    summary: "9 kg front-loading washer with 1200 rpm spin speed, Anti Stain Plus and SpeedPerfect.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/24731107_WGA1420TIN_STP_def.webp", imageAlt: "Bosch WGA1420TIN front-loading washing machine",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA1420TIN",
    highlights: ["9 kg capacity","1200 rpm spin speed","Anti Stain Plus","SpeedPerfect"],
    specs: [{"label":"Capacity","value":"9 kg"},{"label":"Maximum spin speed","value":"1200 rpm"},{"label":"Dimensions","value":"848 × 598 × 590 mm"},{"label":"Drum volume","value":"53 litres"},{"label":"Home Connect","value":"No"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 70490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WGA1420TIN", manufacturerMrpCheckedAt: "2026-12-18",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "waj2826din", name: "Series 2 front-loading washing machine 8 kg", model: "WAJ2826DIN",
    category: "Washing machines", categoryLabel: "Laundry", series: "Series 2",
    summary: "8 kg front-loading washer with 1400 rpm spin speed, AntiVibration design and ActiveOxygen Refresh.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/26384240_WAJ2826DIN_STP_def.webp", imageAlt: "Bosch WAJ2826DIN front-loading washing machine",
    officialUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WAJ2826DIN",
    highlights: ["8 kg capacity","1400 rpm spin speed","AntiVibration design","ActiveOxygen Refresh"],
    specs: [{"label":"Capacity","value":"8 kg"},{"label":"Maximum spin speed","value":"1400 rpm"},{"label":"Dimensions","value":"848 × 598 × 590 mm"},{"label":"Drum volume","value":"55 litres"},{"label":"Home Connect","value":"No"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 69290, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/washer-dryer/washing-machines/front-loading-washing-machines/WAJ2826DIN", manufacturerMrpCheckedAt: "2026-12-17",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctn35s31vi", name: "Series 4 top-freezer fridge-freezer 175 cm", model: "CTN35S31VI",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "175 cm top-freezer fridge-freezer with Total No Frost, VitaFresh and VarioInverter compressor.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28043135_CTN35S31VI_STP_def.webp", imageAlt: "Bosch CTN35S31VI silver top-freezer fridge-freezer",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTN35S31VI",
    highlights: ["175 cm height","Total No Frost","VitaFresh","VarioInverter compressor"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"175 × 67 cm"},{"label":"Cooling","value":"Total No Frost"},{"label":"Freshness system","value":"VitaFresh"},{"label":"Home Connect","value":"No"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 60390, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTN35S31VI", manufacturerMrpCheckedAt: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctn29s21vi", name: "Series 4 free-standing fridge-freezer with freezer at top, 168 × 60.5 cm, Silver, Total No Frost", model: "CTN29S21VI",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "Bosch Series 4 264-litre free-standing top-freezer refrigerator in silver, measuring 168 × 60.5 × 66 cm. Features Total No Frost, VitaFresh near-0°C freshness drawers, a VarioInverter compressor and CoolExtend freezer temperature retention during power cuts.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28043123_CTN29S21VI_STP_def.webp", imageAlt: "Bosch CTN29S21VI Series 4 silver 264-litre top-freezer refrigerator",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTN29S21VI",
    highlights: ["264 L total net capacity (290 L gross)","1680 × 605 × 660 mm dimensions","Total No Frost cooling","VitaFresh climate-controlled freshness drawers near 0°C","VarioInverter compressor for optimised, quiet and efficient cooling","CoolExtend helps keep freezer contents frozen for up to 30 hours during a power cut","SuperCooling and SuperFreezing","Fine steel finish"],
    specs: [
      {"label":"Appliance type","value":"Free-standing fridge-freezer with freezer at top"},
      {"label":"Series","value":"Series 4"},
      {"label":"Main colour","value":"Fine steel"},
      {"label":"Door hinge","value":"Right"},
      {"label":"Hinge type","value":"Flat hinge"},
      {"label":"Door handle","value":"Integrated vertical handle"},
      {"label":"Total net capacity","value":"264 L"},
      {"label":"Gross capacity","value":"290 L"},
      {"label":"Refrigerator gross capacity","value":"228 L"},
      {"label":"Freezer gross capacity","value":"62 L"},
      {"label":"Cooling technology","value":"Total No Frost"},
      {"label":"Freshness system","value":"VitaFresh climate-controlled drawers near 0°C"},
      {"label":"Compressor","value":"VarioInverter"},
      {"label":"Power-cut protection","value":"CoolExtend – freezer temperature retention for up to 30 hours"},
      {"label":"SuperCooling","value":"Yes"},
      {"label":"SuperFreezing","value":"Yes"},
      {"label":"VarioZone","value":"Yes"},
      {"label":"Refrigerator shelves","value":"4 total; 3 adjustable"},
      {"label":"Refrigerator door bins","value":"3"},
      {"label":"Display","value":"LED"},
      {"label":"Energy Stars (India)","value":"1"},
      {"label":"Freezer star rating","value":"2"},
      {"label":"Annual energy consumption","value":"284 kWh"},
      {"label":"Noise level","value":"42 dB(A)"},
      {"label":"Dimensions (H × W × D)","value":"1680 × 605 × 660 mm"},
      {"label":"Packed dimensions (H × W × D)","value":"1789 × 674 × 777 mm"},
      {"label":"Net weight","value":"59.2 kg"},
      {"label":"Power cord length","value":"175 cm"},
      {"label":"Ice cube trays","value":"2"},
      {"label":"Included accessories","value":"1 egg tray"},
      {"label":"Home Connect","value":"No"},
      {"label":"Camera","value":"No"},
      {"label":"Country of manufacture","value":"India"}
    ],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-12-10",
    manufacturerMrp: 48040, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTN29S21VI", manufacturerMrpCheckedAt: "2026-12-10",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "ctc27s22vi", name: "Series 4 top-freezer fridge-freezer 156 cm", model: "CTC27S22VI",
    category: "Refrigerators", categoryLabel: "Cooling", series: "Series 4",
    summary: "156 cm silver top-freezer fridge-freezer with Total No Frost and VitaFresh.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/28222189_CTC27S22VI_STP_def.webp", imageAlt: "Bosch CTC27S22VI silver top-freezer fridge-freezer",
    officialUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC27S22VI",
    highlights: ["156 cm height","Total No Frost","VitaFresh","Silver finish"],
    specs: [{"label":"Type","value":"Freestanding top-freezer fridge-freezer"},{"label":"Dimensions","value":"156 × 60.5 cm"},{"label":"Cooling","value":"Total No Frost"},{"label":"Freshness system","value":"VitaFresh"},{"label":"Home Connect","value":"No"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 43640, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/fridges-freezers/fridgefreezers/free-standing-top-freezers/CTC27S22VI", manufacturerMrpCheckedAt: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "sms6hvi01i", name: "Series 6 freestanding dishwasher 60 cm", model: "SMS6HVI01I",
    category: "Dishwashers", categoryLabel: "Kitchen", series: "Series 6",
    summary: "Freestanding dishwasher with 14 place settings, six programmes, heat-exchanger drying and Home Connect.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/17016139_SMS6HVI01I_STP_def.webp", imageAlt: "Bosch SMS6HVI01I freestanding dishwasher",
    officialUrl: "https://www.bosch-home.in/en/product/SMS6HVI01I",
    highlights: ["14 place settings","6 programmes","Home Connect","Heat exchanger drying"],
    specs: [{"label":"Installation","value":"Freestanding"},{"label":"Place settings","value":"14"},{"label":"Programmes","value":"6"},{"label":"Water consumption","value":"9.5 litres"},{"label":"Dimensions","value":"845 × 600 × 600 mm"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 69690, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/dishwashers/free-standing-dishwashers/free-standing-dishwashers-with-60cm-width/SMS6HVI01I", manufacturerMrpCheckedAt: "2026-12-11",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "pib375fb5i", name: "Series 6 Domino induction hob 30 cm", model: "PIB375FB5I",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 6",
    summary: "30 cm two-zone Domino induction hob with touch controls, PowerBoost and child lock.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/MCSA02951098_PIB375FB5I_ElectricHob_Bosch_STP_def.webp", imageAlt: "Bosch PIB375FB5I Domino induction hob",
    officialUrl: "https://www.bosch-home.in/en/product/PIB375FB5I",
    highlights: ["30 cm width","2 cooking zones","Touch control","PowerBoost"],
    specs: [{"label":"Cooktop type","value":"Induction"},{"label":"Cooking zones","value":"2"},{"label":"Dimensions","value":"51 × 306 × 527 mm"},{"label":"Control","value":"Touch control"},{"label":"Safety","value":"Child lock"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 64490, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/PIB375FB5I", manufacturerMrpCheckedAt: "2026-11-06",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
  {
    id: "bel554mh2i", name: "Series 6 built-in microwave with grill", model: "BEL554MH2I",
    category: "Ovens & cooking", categoryLabel: "Cooking", series: "Series 6",
    summary: "Built-in 25 litre microwave with grill, AutoPilot 8 programmes and hydrolytic cleaning assistance.",
    image: "https://media3.bsh-group.com/Product_Shots/5120x/25607446_BEL554MH2I_STP_def.webp", imageAlt: "Bosch BEL554MH2I built-in microwave with grill",
    officialUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL554MH2I",
    highlights: ["25 litre capacity","900 W microwave power","Grill function","8 automatic programmes"],
    specs: [{"label":"Installation","value":"Built-in"},{"label":"Cavity capacity","value":"25 litres"},{"label":"Microwave power","value":"900 W"},{"label":"Automatic programmes","value":"8"},{"label":"Cleaning","value":"Hydrolytic"}],
    source: "Bosch Home Appliances India product page", sourceChecked: "2026-11-06",
    manufacturerMrp: 79990, manufacturerMrpSourceUrl: "https://www.bosch-home.in/en/product/cooking-baking/built-in-microwaves/builtinmicrowave/BEL554MH2I", manufacturerMrpCheckedAt: "2026-12-18",
    documentsUrl: "https://www.bosch-home.in/service/get-support/manual-search",
    retailer: { mrp: null, offerPrice: null, availability: "enquiry" }
  },
];

// Clean text fields from the scheduled Bosch sync before they reach pages or metadata.
function cleanSyncedProduct(product: CatalogueProduct): CatalogueProduct {
  const modelPattern = new RegExp(product.model, "gi");
  const name = product.name
    .replace(modelPattern, " ")
    .replace(/\bBOSCH\b/gi, " ")
    .replace(/\d(?:\.\d+)?\s*\(\d+\)/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const summary = product.summary
    .replace(modelPattern, " ")
    .replace(/\bBOSCH\b/gi, " ")
    .replace(/\|?\s*Buy at\b.*$/i, "")
    .replace(/[|!]+\s*$/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const cleanName = name || `${product.category} appliance`;
  const isChimney = product.officialUrl.includes("/built-in-hoods/");
  const isGasHob = product.officialUrl.includes("/gas-hobs/");
  const hasMarketingDebris = /buy at|buy now|\|\s*$|!\s*$/i.test(product.summary);
  const verifiedHighlights = product.highlights
    .filter((item) => item && !/^(list of programmes|not applicable)$/i.test(item.split(": ").slice(1).join(": ").trim()))
    .slice(0, 2)
    .map((item) => item.replace(/\s+/g, " ").trim());
  const usefulSummary = isChimney
    ? `Bosch ${cleanName}. Compare the listed width, finish and model specifications, then confirm installation suitability and availability for your kitchen.`
    : isGasHob
      ? `Bosch ${cleanName}. Review the appliance dimensions and official gas connection requirements before planning the countertop cut-out or installation.`
      : !hasMarketingDebris && summary.length >= 35
        ? summary
        : `Bosch ${product.series} ${product.category.toLowerCase()} — ${cleanName}. ${verifiedHighlights.length ? `Key details: ${verifiedHighlights.join(", ")}.` : "View verified model specifications and enquire for current price and availability."}`;
  return {
    ...product,
    name: cleanName,
    summary: usefulSummary,
    imageAlt: `Bosch ${product.model} ${cleanName}`,
  };
}

// Keep hand-curated product records authoritative; append only new Bosch models
// discovered and validated by the scheduled official-catalogue sync.
const curatedModelNumbers = new Set(manuallyCuratedCatalogueProducts.map((product) => product.model.toUpperCase()));
export const catalogueProducts: CatalogueProduct[] = [
  ...manuallyCuratedCatalogueProducts,
  ...autoCatalogueProducts.filter((product) => !curatedModelNumbers.has(product.model.toUpperCase())).map(cleanSyncedProduct),
];

export const catalogueCategories = [
  "All products",
  "Washing machines",
  "Washer dryers",
  "Refrigerators",
  "Dishwashers",
  "Ovens & cooking",
  "Hobs & chimneys",
  "Mixer grinders",
  "Food processors",
  "Coffee machines",
  "Vacuum cleaners"
];

export const officialCategorySources = [
  { name: "Washing machines", count: 157, url: "https://www.bosch-home.in/en/category/washer-dryer/washing-machines" },
  { name: "Dishwashers", count: 30, url: "https://www.bosch-home.in/en/category/dishwashers" },
  { name: "Refrigerators", count: 139, url: "https://www.bosch-home.in/en/category/fridges-freezers" },
  { name: "Cooking & baking", count: 141, url: "https://www.bosch-home.in/en/category/cooking-baking" },
  { name: "Mixer grinders", count: 47, url: "https://www.bosch-home.in/en/category/mixer-grinders" },
  { name: "Coffee machines", count: 3, url: "https://www.bosch-home.in/en/category/filter-coffee-makers" },
  { name: "Vacuum cleaners", count: 2, url: "https://www.bosch-home.in/en/category/vacuumcleaners" }
];
