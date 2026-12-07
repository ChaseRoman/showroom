/*
 * 3-Row SUV category: OFFICIAL MANUFACTURER DATA
 * ---------------------------------------------------------------------------
 * Values confirmed on manufacturer websites (consumer sites, press/media sites
 * and official spec sheets). Anything not listed here falls back to base.js
 * and is shown on the site with "≈".
 *
 *   checked      date the sources were read
 *   destination  destination fee; trim msrp values here EXCLUDE it
 *   dims         only the dimensions that were confirmed
 *   trims        replaces the estimated trim list. Each trim can use `base`
 *                (inherit from an earlier official trim) and `like` (the
 *                base.js trim to borrow unconfirmed fields from). Features
 *                borrowed from `like` are shown as unconfirmed.
 *   msrpEst      a placeholder price used only when no official price exists
 */
window.SHOWROOM_OFFICIAL = window.SHOWROOM_OFFICIAL || {};
window.SHOWROOM_OFFICIAL["suv-3row"] = {

  "kia-telluride": {
    year: 2027, checked: "2026-12-07", destination: 1545,
    sources: ["https://www.kia.com/us/en/telluride", "https://www.kia.com/us/en/telluride/build", "https://www.kia.com/us/en/telluride/specs-compare"],
    dims: { clearance: 7.4 },
    warranty: [5, 10],
    colors: ["Panthera Metal", "Panthera Metal Matte", "Ivory Silver", "Glacial White Pearl", "Ebony Black", "Midnight Lake Blue", "Black Jade Green", "Wolf Gray", "Terrain Brown", "Terrain Brown Matte"],
    images: { exterior: ["https://www.kia.com/us/content/dam/kia/us/en/vehicles/telluride/2027/mep/hero/375-hero.jpg"], interior: [] },
    trims: [
      { name: "LX", like: "LX", msrp: 39190, powertrain: "gas", engine: "2.5L turbo I4", hp: 274, mpg: 22, tow: 5000, seats: ["8b"], wheels: 18,
        features: ["wireless_carplay", "big_screen", "adaptive_cruise", "blind_spot"] },
      { name: "S", like: "EX", msrp: 42090, seats: ["7c"], wheels: 20,
        adds: ["heated_front", "roof_rails", "power_liftgate", "handsfree_liftgate"] },
      { name: "EX", like: "EX", msrp: 43790, seats: ["8b"],
        adds: ["ventilated_front", "leather", "rear_sunshades", "power_mirrors_fold"] },
      { name: "Hybrid", like: "SX Hybrid", msrp: 46490, seats: null, wheels: null, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 35, tow: 4500 },
      { name: "X-Line EX", base: "EX", like: "EX", msrp: 47290, drive: ["AWD"], seats: ["7c"], wheels: 21, mpg: 20, adds: ["heated_wheel"] },
      { name: "SX", base: "EX", like: "SX", msrp: 48790, wheels: 20, seats: null,
        adds: ["panoramic_roof", "memory_seat", "surround_camera", "premium_audio"] },
      { name: "X-Line SX", like: "SX", msrp: 51790, drive: ["AWD"], wheels: 21, mpg: 20 },
      { name: "X-Pro SX", like: "SX", msrp: 53690, drive: ["AWD"], wheels: 18, mpg: 19, clearance: 9.1, adds: ["offroad", "heated_wheel"] },
      { name: "SX Prestige", base: "SX", like: "SX-Prestige X-Pro", msrp: 53890, drive: ["AWD"], mpg: 20,
        adds: ["digital_mirror", "heated_2nd", "ventilated_2nd", "hud"] },
      { name: "X-Line SX Prestige", like: "SX-Prestige X-Pro", msrp: 54890, wheels: 21 },
      { name: "X-Pro SX Prestige", base: "SX Prestige", like: "SX-Prestige X-Pro", msrp: 56790, wheels: 18, mpg: 19, clearance: 9.1, adds: ["offroad", "heated_wheel"] },
    ],
    notes: "Hybrid price is the starting MSRP for the Telluride Hybrid lineup; its feature list per trim wasn't published.",
  },

  "honda-pilot": {
    year: 2026, checked: "2026-12-07",
    sources: ["https://hondanews.com/en-US/honda-automobiles/releases/release-14c469388b7fed5af247fc02e2009aa7-2026-honda-pilot-specifications-features",
      "https://hondanews.com/en-US/honda-automobiles/releases/release-8392405fb9d3452d534eafa5d7040b49-honda-refreshes-class-leading-pilot-with-improved-driving-experience-more-standard-technology-and-bold-new-styling-for-2026"],
    dims: { length: 200.1, clearance: 7.3, legroom3: 32.5, cargo3: 18.6, cargo2: 48.5, cargoMax: 87.0 },
    colors: ["Solar Silver Metallic", "Modern Steel Metallic", "Smoke Blue Pearl", "Crystal Black Pearl", "Platinum White Pearl", "Sonic Gray Pearl", "Radiant Red Metallic II", "Ash Green Metallic"],
    images: { exterior: [
      "https://wieck-honda-production.s3.amazonaws.com/photos/eb782f8006df6a934450ed3224268ae44a0125b9/thumbnail-364x204.jpg",
      "https://wieck-honda-production.s3.amazonaws.com/photos/5eb2182f2aae5f7679f1f36a7c5f733ed844714e/thumbnail-364x204.jpg",
      "https://wieck-honda-production.s3.amazonaws.com/photos/e4e62e5a0be734e89fe6b4b4ec23fcff7bc3eecf/thumbnail-364x204.jpg"], interior: [] },
    trims: [
      { name: "Sport", like: "Sport", powertrain: "gas", engine: "3.5L V6", hp: 285, mpg: 22, tow: 5000, drive: ["FWD", "AWD"], seats: ["8b"], wheels: 20,
        features: ["power_liftgate", "roof_rails", "heated_front", "tri_zone", "ambient_lighting", "wireless_carplay", "big_screen", "adaptive_cruise", "blind_spot"] },
      { name: "EX-L", like: "EX-L", engine: "3.5L V6", hp: 285, mpg: 22, tow: 5000, drive: ["FWD", "AWD"], seats: ["8b"], wheels: 18,
        features: ["power_liftgate", "roof_rails", "leather", "heated_front", "memory_seat", "rear_sunshades", "wireless_charging", "tri_zone", "ambient_lighting", "wireless_carplay", "big_screen", "adaptive_cruise", "blind_spot"] },
      { name: "TrailSport", like: "TrailSport", mpg: 20, drive: ["AWD"], seats: ["7c"], wheels: 18, clearance: 8.3,
        features: ["panoramic_roof", "power_liftgate", "roof_rails", "tow_package", "power_mirrors_fold", "offroad", "leather", "heated_front", "heated_2nd", "heated_wheel", "memory_seat", "rear_sunshades", "tri_zone", "ambient_lighting", "wireless_carplay", "wireless_charging", "big_screen", "surround_camera", "adaptive_cruise", "blind_spot"] },
      { name: "Touring", like: "Touring", mpg: 21, drive: ["AWD"], seats: ["8b"], wheels: 20,
        features: ["panoramic_roof", "power_liftgate", "handsfree_liftgate", "roof_rails", "power_mirrors_fold", "leather", "heated_front", "heated_2nd", "memory_seat", "rear_sunshades", "tri_zone", "ambient_lighting", "wireless_carplay", "wireless_charging", "big_screen", "premium_audio", "surround_camera", "adaptive_cruise", "blind_spot"] },
      { name: "Elite", like: "Elite", mpg: 21, drive: ["AWD"], seats: ["8b"], wheels: 20,
        adds: ["ventilated_front", "heated_wheel", "hud"] },
      { name: "Black Edition", like: "Elite", msrpEst: 56500, mpg: 21 },
    ],
    notes: "Honda's consumer site blocks automated reading and the press spec sheet has no prices, so prices are still estimates. Tow 5,000 lbs is AWD; FWD Sport/EX-L tow 3,500. MPG for Sport/EX-L is the FWD figure (AWD 21).",
  },

  "subaru-ascent": {
    year: 2027, checked: "2026-12-07", destination: 1545,
    sources: ["https://www.subaru.com/vehicles/ascent/2027/features.html", "https://media.subaru.com/newsrelease.do?id=2457&mid=422&allImage=1", "https://media.subaru.com/view-spec.do?bFileId=50432"],
    dims: { length: 196.8, clearance: 8.7, legroom3: 31.7, cargo3: 17.8, cargo2: 43.5, cargoMax: 75.6 },
    warranty: [3, 5],
    colors: ["Autumn Green Metallic", "Crystal Black Silica", "Dark Mahogany Pearl", "Ice Silver Metallic", "Magnetite Gray Metallic", "Crystal White Pearl", "Daybreak Blue Pearl", "Deepwater Blue Pearl"],
    images: {
      exterior: ["https://s7d1.scene7.com/is/image/scomv2/27_ASC_capability_feature_1?wid=1600", "https://s7d1.scene7.com/is/image/scomv2/27_ASC_capability_feature_3?wid=1600"],
      interior: ["https://s7d1.scene7.com/is/image/scomv2/27_ASC_interior_feature_5?wid=1600", "https://s7d1.scene7.com/is/image/scomv2/27_ASC_Interior_feature_6?wid=1600"],
    },
    trims: [
      { name: "Premium", like: "Premium", msrp: 40795, powertrain: "gas", engine: "2.4L turbo flat-4", hp: 260, mpg: 22, tow: 5000, drive: ["AWD"], seats: ["8b", "7c"], wheels: 18,
        features: ["heated_front", "power_liftgate", "roof_rails", "wireless_carplay", "heated_wheel", "adaptive_cruise", "blind_spot", "rear_auto_brake"] },
      { name: "Limited", like: "Limited", msrp: 47985, mpg: 21, wheels: 20,
        adds: ["panoramic_roof", "heated_2nd", "rear_sunshades", "memory_seat", "power_mirrors_fold", "premium_audio", "surround_camera"] },
      { name: "Limited Bronze Edition", like: "Limited", msrp: 49095, seats: ["7c"] },
      { name: "Touring", base: "Limited", like: "Touring", msrp: 51165, seats: ["7c"],
        adds: ["ventilated_front", "leather", "ambient_lighting", "digital_mirror"] },
      { name: "Onyx Edition Touring", like: "Touring", msrp: 51995, wheels: 20 },
    ],
  },

  "mazda-cx90": {
    year: 2027, checked: "2026-12-07", destination: 1645,
    sources: ["https://news.mazdausa.com/vehicles-2027-cx-90", "https://news.mazdausa.com/download/MY27CX-90_SpecSheet_091626+FINAL.pdf", "https://www.mazdausa.com/vehicles/cx-90/gallery"],
    colors: ["Platinum Quartz Metallic", "Polymetal Gray Metallic", "Soul Red Crystal Metallic", "Machine Gray Metallic", "Rhodium White Premium", "Aero Gray Metallic", "Melting Copper Metallic", "Zircon Sand Metallic", "Artisan Red Premium", "Navy Blue Mica"],
    images: {
      exterior: [
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--dced70c0-85ec-4047-9047-95e9061d773d/MY27-CX90-MHEV-gallery-01-1144x1144_V2.jpg?quality=82&preferwebp=true",
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--9b9ea639-61c6-446b-bf7a-b3feba4ed2d3/MY27-CX90-MHEV-gallery-03-1144x1144.jpg?quality=82&preferwebp=true",
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--e22cdfbd-24b1-4ab2-a20b-d8820154cd77/MY27-CX90-MHEV-gallery-05-1144x1144_v2.jpg?quality=82&preferwebp=true"],
      interior: [
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--3996ac93-d661-43f1-b27a-7de166f4a840/MY27-CX90-MHEV-gallery-02-1144x1144.jpg?quality=82&preferwebp=true",
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--1ccaa6e4-4bb7-4d00-8d71-23a2f612e8f1/MY27-CX90-MHEV-gallery-08-1144x1144.jpg?quality=82&preferwebp=true",
        "https://www.mazdausa.com/adobe/dynamicmedia/deliver/dm-aid--21168dfc-5783-4843-be1d-85f58b920710/MY27-CX90-MHEV-gallery-14-1144x1144-v2.jpg?quality=82&preferwebp=true"],
    },
    trims: [
      { name: "3.3 Turbo Select", like: "3.3 Turbo Select", msrp: 39700, powertrain: "gas", engine: "3.3L turbo I6 mild hybrid", hp: 280, mpg: 25, drive: ["AWD"], seats: ["8b"], wheels: 19,
        features: ["power_liftgate", "tri_zone", "adaptive_cruise", "blind_spot"] },
      { name: "3.3 Turbo Preferred", like: "3.3 Turbo Preferred", msrp: 43850, wheels: 21,
        adds: ["roof_rails", "heated_front", "ventilated_front", "heated_2nd", "heated_wheel", "memory_seat", "wireless_carplay", "wireless_charging", "big_screen"] },
      { name: "3.3 Turbo Premium Sport", like: "3.3 Turbo Preferred", msrp: 48080, seats: ["8b", "7c"] },
      { name: "3.3 Turbo Premium Plus", like: "3.3 Turbo S Premium Plus", msrp: 50670,
        adds: ["adaptive_headlights", "surround_camera", "leather", "rear_auto_brake"] },
      { name: "PHEV Preferred", base: "3.3 Turbo Preferred", like: "PHEV Premium Plus", msrp: 50695, powertrain: "phev", engine: "2.5L plug-in hybrid", hp: 323, mpge: 56, range: 27, seats: ["7b"], mpg: null },
      { name: "PHEV Premium Sport", like: "PHEV Premium Plus", msrp: 55500, seats: ["7b", "7c"],
        adds: ["handsfree_liftgate", "power_mirrors_fold", "hud", "premium_audio"] },
      { name: "PHEV Premium Plus", like: "PHEV Premium Plus", msrp: 58700,
        adds: ["adaptive_headlights", "leather", "surround_camera", "rear_auto_brake"] },
      { name: "3.3 Turbo S Premium Sport", like: "3.3 Turbo S Premium Plus", msrp: 54740, powertrain: "gas", engine: "3.3L turbo I6 (Turbo S)", hp: 340, mpge: null, range: null, tow: 5000, drive: ["AWD"], seats: ["8b", "7c"], wheels: 21,
        features: ["power_liftgate", "panoramic_roof", "roof_rails", "heated_front", "ventilated_front", "heated_2nd", "heated_wheel", "memory_seat", "leather", "wireless_charging", "wireless_carplay", "big_screen", "premium_audio", "hud", "surround_camera", "tri_zone", "adaptive_cruise", "blind_spot", "rear_auto_brake"] },
      { name: "3.3 Turbo S Premium Plus", like: "3.3 Turbo S Premium Plus", msrp: 57970, seats: ["7c"], adds: ["ventilated_2nd"] },
    ],
    notes: "Premium Sport prices are the 3-row versions (2-row versions are $1,200 less). Mazda's spec sheet gives 25 mpg combined for the 3.3 Turbo and up to 5,000 lbs towing, but no dimensions.",
  },

  "ford-explorer": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.ford.com/suvs/explorer/", "https://www.ford.com/suvs/explorer/2027/models/active", "https://www.ford.com/suvs/explorer/2027/models/platinum", "https://www.ford.com/suvs/explorer/2027/models/st"],
    dims: { length: 198.7, legroom3: 31.8, cargo3: 16.3, cargoMax: 85.8 },
    colors: ["Agate Black Metallic", "Avalanche Gray", "Carbonized Gray Metallic", "Marsh Gray", "Ruby Red Metallic Tinted Clearcoat", "Star White Metallic Tri-Coat", "Vapor Blue Metallic"],
    images: { exterior: [
      "https://www.assets.ford.com/adobe/assets/urn:aaid:aem:7fc4ef6a-0875-4ae0-8b73-befd430ee480/as/shot_06_u625_27my_multi_spec_mountain_7_8_ext_active_agateblack_v15_desktop.webp?max-quality=75&crop-names=1_21x9&width=2048",
      "https://www.assets.ford.com/adobe/assets/urn:aaid:aem:4d738540-9e0d-4e4d-a235-8cc3c86a2d4c/as/shot_06_u625_27my_multi_spec_mountain_7_8_ext_platinum_starwhite_v13_desktop_V1.webp?max-quality=75&crop-names=1_21x9&width=2048",
      "https://www.assets.ford.com/adobe/assets/urn:aaid:aem:1c923d1c-32d6-47c3-bc6e-40d199e9c129/as/shot_06_u625_27my_multi_spec_mountain_7_8_ext_st_rubyred_v02_desktop.webp?max-quality=75&crop-names=1_21x9&width=2048"], interior: [] },
    trims: [
      { name: "Active", like: "Active", powertrain: "gas", engine: "2.3L EcoBoost I4", hp: 300, tow: 5000, drive: ["RWD", "4WD"], seats: ["6c", "7b"], wheels: 18,
        features: ["power_liftgate", "roof_rails", "tow_package", "big_screen", "heated_front", "wireless_carplay"] },
      { name: "ST-Line", like: "ST-Line", wheels: 20, features: ["power_liftgate", "tow_package", "heated_front", "wireless_carplay", "surround_camera"] },
      { name: "Tremor", like: "ST-Line", msrpEst: 52000, drive: ["4WD"], seats: ["6c"], wheels: 18,
        features: ["power_liftgate", "tow_package", "offroad", "heated_front", "heated_2nd", "heated_wheel", "wireless_carplay", "surround_camera"] },
      { name: "Platinum", like: "Platinum", drive: ["RWD", "4WD"], seats: ["6c", "7b"], wheels: 20,
        features: ["power_liftgate", "tow_package", "heated_front", "ventilated_front", "heated_2nd", "premium_audio", "handsfree_driving", "wireless_carplay", "surround_camera"] },
      { name: "ST", like: "ST", engine: "3.0L EcoBoost V6", hp: 400, wheels: 21,
        features: ["power_liftgate", "tow_package", "heated_front", "ventilated_front", "heated_2nd", "handsfree_driving", "wireless_carplay", "surround_camera"] },
    ],
    notes: "Ford's site lists no prices or MPG without a ZIP code, so those are estimates. ST horsepower is 385 or 400 depending on state. Platinum seats are leather-trimmed ActiveX; full leather is optional.",
  },

  "vw-atlas": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.vw.com/en/models/atlas.html", "https://www.vw.com/en/builder.html/__app/atlas.app"],
    dims: { cargoMax: 95.4 },
    trims: [
      { name: "SE", like: "SE", msrp: 41610, powertrain: "gas", engine: "2.0L turbo I4", hp: 282, tow: 5000, drive: ["AWD"], features: ["adaptive_cruise", "blind_spot", "handsfree_liftgate"] },
      { name: "SE with Technology", like: "SE with Technology", msrp: 45610 },
      { name: "SEL R-Line", like: "Peak Edition SEL Premium", msrp: 52110 },
      { name: "SEL Premium R-Line", like: "Peak Edition SEL Premium", msrp: 56610 },
    ],
    notes: "VW's configurator gave prices, power and towing; per-trim features and dimensions weren't readable.",
  },

  "toyota-grand-highlander": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://pressroom.toyota.com/vehicle/2027-toyota-grand-highlander/"],
    dims: { cargoMax: 97.5 },
    notes: "For 2027 Toyota lists hybrid LE, XLE, Limited, Woodland Edition and Platinum Hybrid MAX (362 hp), plus gas LE, XLE, Limited and Platinum. Toyota.com and its spec/pricing PDFs block automated reading, so trims and prices below are estimates.",
  },
};
