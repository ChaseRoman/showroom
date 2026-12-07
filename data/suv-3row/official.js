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
    sources: ["https://www.kia.com/us/en/telluride", "https://www.kia.com/us/en/telluride/build", "https://www.kia.com/us/en/telluride/specs-compare", "https://www.kia.com/us/en/telluride-hybrid"],
    dims: { clearance: 7.4, legroom3: 32.1, cargo3: 22.3, cargo2: 48.7, cargoMax: 89.3 },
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
      { name: "X-Line EX", base: "EX", like: "EX", msrp: 47290, drive: ["AWD"], seats: ["7c"], wheels: 21, mpg: 20, adds: ["heated_wheel"] },
      { name: "SX", base: "EX", like: "SX", msrp: 48790, wheels: 20, seats: null,
        adds: ["panoramic_roof", "memory_seat", "surround_camera", "premium_audio"] },
      { name: "X-Line SX", like: "SX", msrp: 51790, drive: ["AWD"], wheels: 21, mpg: 20 },
      { name: "X-Pro SX", like: "SX", msrp: 53690, drive: ["AWD"], wheels: 18, mpg: 19, clearance: 9.1, adds: ["offroad", "heated_wheel"] },
      { name: "SX Prestige", base: "SX", like: "SX-Prestige X-Pro", msrp: 53890, drive: ["AWD"], mpg: 20,
        adds: ["digital_mirror", "heated_2nd", "ventilated_2nd", "hud"] },
      { name: "X-Line SX Prestige", like: "SX-Prestige X-Pro", msrp: 54890, wheels: 21 },
      { name: "X-Pro SX Prestige", base: "SX Prestige", like: "SX-Prestige X-Pro", msrp: 56790, wheels: 18, mpg: 19, clearance: 9.1, adds: ["offroad", "heated_wheel"] },
      { name: "EX Hybrid", base: "EX", like: "SX Hybrid", msrp: 46490, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 35, tow: 4500, drive: ["FWD"], seats: null, wheels: null },
      { name: "SX Hybrid", base: "SX", like: "SX Hybrid", msrp: 51490, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 33, tow: 4500, drive: ["FWD"], seats: ["7c"], wheels: null },
      { name: "X-Line SX Hybrid", base: "X-Line SX", like: "SX Hybrid", msrp: 54490, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 31, tow: 4500, seats: null },
      { name: "SX Prestige Hybrid", base: "SX Prestige", like: "SX Hybrid", msrp: 56590, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 31, tow: 4500, seats: null, wheels: null },
      { name: "X-Line SX Prestige Hybrid", base: "X-Line SX Prestige", like: "SX Hybrid", msrp: 57590, powertrain: "hybrid", engine: "2.5L turbo hybrid", hp: 329, mpg: 31, tow: 4500, seats: null, adds: ["massage", "ambient_lighting"] },
    ],
    notes: "Hybrid towing (4,500 lbs) requires the available hitch. Overall length isn't listed on Kia's spec page.",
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
    sources: ["https://pressroom.toyota.com/vehicle/2027-toyota-grand-highlander/", "https://pressroom.toyota.com/room-with-a-view-toyota-grand-highlander-adds-woodland-edition-for-2027/"],
    dims: { legroom3: 33.5, cargoMax: 97.5 },
    warranty: [3, 5],
    colors: ["Blueprint", "Celestial Silver Metallic", "Cement", "Midnight Black Metallic", "Storm Cloud", "Wind Chill Pearl", "Ruby Flare Pearl", "Heavy Metal"],
    trims: [
      { name: "LE", like: "XLE", msrp: 42560, powertrain: "gas", engine: "2.4L turbo I4", hp: 265, mpg: 24, tow: 5000, drive: ["FWD", "AWD"], seats: ["8b"], wheels: 18,
        features: ["power_liftgate", "blind_spot", "adaptive_cruise", "wireless_carplay", "wireless_charging", "big_screen", "tri_zone"] },
      { name: "LE Hybrid", like: "XLE Hybrid", msrp: 45910, powertrain: "hybrid", engine: "2.5L hybrid", hp: 245, mpg: 34, tow: 3500 },
      { name: "XLE", base: "LE", like: "XLE", msrpEst: 47500, seats: ["8b", "7c"],
        adds: ["roof_rails", "heated_front", "leather", "rear_sunshades", "heated_wheel"] },
      { name: "XLE Hybrid", like: "XLE Hybrid", msrpEst: 50500, powertrain: "hybrid", engine: "2.5L hybrid", hp: 245, mpg: 36, tow: 3500 },
      { name: "Woodland Edition Hybrid", like: "XLE Hybrid", msrpEst: 54000, drive: ["AWD"], seats: ["7c"], mpg: 34, adds: ["tow_package", "offroad"] },
      { name: "Limited", base: "XLE", like: "Limited", msrpEst: 52500, wheels: 20, seats: null,
        adds: ["handsfree_liftgate", "ventilated_front", "heated_2nd", "memory_seat", "power_mirrors_fold", "ambient_lighting", "premium_audio", "rear_auto_brake"] },
      { name: "Limited Hybrid", like: "Limited Hybrid", msrpEst: 55500, powertrain: "hybrid", engine: "2.5L hybrid", hp: 245, mpg: 34, tow: 3500, drive: ["AWD"] },
      { name: "Platinum", base: "Limited", like: "Platinum Hybrid MAX", msrpEst: 57500, mpg: null, drive: null,
        adds: ["ventilated_2nd", "panoramic_roof", "hud", "surround_camera", "digital_mirror"] },
      { name: "Platinum Hybrid MAX", like: "Platinum Hybrid MAX", msrpEst: 61000, powertrain: "hybrid", engine: null, hp: 362, mpg: 27, tow: 5000, drive: ["AWD"] },
    ],
    notes: "Toyota publishes the 2027 lineup, features, MPG and towing, but only the LE prices; the pricing sheet is a PDF that blocks automated reading. Gas MPG is FWD (AWD 23). Toyota's press photos can't be embedded on other sites.",
  },

  "toyota-sequoia": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://pressroom.toyota.com/vehicle/2027-toyota-sequoia/", "https://pressroom.toyota.com/toyota-updates-2027-sequoia-with-elevated-style-advanced-technology-and-newly-available-trailhunter-package/"],
    warranty: [3, 5],
    trims: [
      { name: "SR5", like: "SR5", msrp: 69900, powertrain: "hybrid", engine: "3.4L twin-turbo V6 hybrid", hp: 437, tow: 9120, features: ["big_screen", "adaptive_cruise", "blind_spot", "surround_camera"] },
      { name: "Limited", like: "Limited", msrpEst: 78000, adds: ["leather", "heated_front", "ventilated_front"] },
      { name: "Platinum", like: "Platinum", msrpEst: 85000, seats: ["7c"], adds: ["panoramic_roof", "premium_audio"] },
      { name: "1794 Edition", base: "Limited", like: "Platinum", msrpEst: 86000 },
      { name: "TRD Pro", base: "SR5", like: "TRD Pro", msrpEst: 90000, adds: ["offroad"] },
      { name: "Capstone", base: "Platinum", like: "Capstone", msrpEst: 93000, wheels: 22, adds: ["running_boards"] },
    ],
    notes: "$69,900 is the lineup's starting price. Other grade prices, dimensions and MPG are in a pricing/spec PDF that blocks automated reading. 9,120 lbs is the lineup's maximum towing. A Trailhunter package is available on SR5.",
  },

  "acura-mdx": {
    year: 2027, checked: "2026-12-07", destination: 1550, featuresComplete: true,
    sources: ["https://acuranews.com/en-US/releases/release-13ba6c2e3059d1e0065b1d398b08d185-2027-acura-mdx-specifications-features",
      "https://acuranews.com/en-US/releases/refreshed-2027-acura-mdx-arriving-with-enhanced-styling-premium-cabin-updates-and-new-urban-spec-trim",
      "https://acuranews.com/en-US/channels/acura-mdx?selectedTabId=acura-mdx-pricing-and-epa"],
    dims: { length: 198.4, clearance: 7.3, legroom3: 29.1, cargo3: 16.3, cargo2: 39.1, cargoMax: 71.4 },
    colors: ["Solar Silver Metallic", "Canyon River Blue Metallic", "Majestic Black Pearl", "Platinum White Pearl", "Performance Red Pearl", "Liquid Carbon Metallic", "Double Apex Blue Pearl", "Urban Gray Pearl"],
    trims: [
      { name: "MDX", like: "Base", msrp: 51800, powertrain: "gas", engine: "3.5L V6", hp: 290, mpg: 22, tow: 5000, drive: ["FWD", "AWD"], seats: ["7b", "6c"], wheels: 19,
        features: ["panoramic_roof", "power_liftgate", "air_suspension", "heated_front", "memory_seat", "tri_zone", "ambient_lighting", "wireless_carplay", "wireless_charging", "big_screen", "premium_audio", "adaptive_cruise", "blind_spot"] },
      { name: "Urban Spec", like: "Base", msrp: 53300, wheels: 20 },
      { name: "Technology", base: "MDX", like: "Technology", msrp: 57950, wheels: 20,
        adds: ["handsfree_liftgate", "power_mirrors_fold", "rear_sunshades", "surround_camera", "leather"] },
      { name: "A-Spec", like: "A-Spec Advance", msrp: 63150, drive: ["AWD"], mpg: 21, adds: ["ventilated_front"] },
      { name: "Advance", like: "A-Spec Advance", msrp: 68600, adds: ["heated_2nd", "massage", "heated_wheel", "hud", "roof_rails"] },
      { name: "A-Spec Advance", like: "A-Spec Advance", msrp: 70950 },
    ],
    notes: "New for 2027: Urban Spec trim; no Type S this year. FWD/AWD prices differ by $2,200 (FWD shown). Towing is 5,000 lbs with SH-AWD, 3,500 lbs FWD. MPG: 22 FWD / 21 AWD. Acura's press photos require a login, so none are shown.",
  },

  "mercedes-gls": {
    year: 2027, checked: "2026-12-07", destination: 1550,
    sources: ["https://media.mbusa.com/news/2027-mercedes-benz-gls-quick-reference-guide", "https://media.mbusa.com/gls-suv"],
    dims: { length: 205.4, cargo3: 17.4, cargoMax: 84.7 },
    trims: [
      { name: "GLS 450 4MATIC", like: "GLS 450", msrp: 93950, powertrain: "gas", engine: "3.0L turbo I6 mild hybrid", hp: 375, mpg: 21, tow: 7700, drive: ["AWD"], seats: ["6c", "7b"], wheels: 21,
        features: ["panoramic_roof", "power_liftgate", "air_suspension", "heated_front", "ventilated_front", "memory_seat", "tri_zone", "big_screen", "wireless_charging", "premium_audio", "surround_camera", "adaptive_headlights", "adaptive_cruise", "blind_spot"] },
      { name: "GLS 580 4MATIC", like: "GLS 580", msrp: 120950, engine: "4.0L twin-turbo V8 mild hybrid", hp: 530, mpg: 17, wheels: 22,
        adds: ["leather", "massage", "heated_wheel", "heated_2nd"] },
    ],
    notes: "6-passenger captain's chairs are standard; 7-passenger is a no-cost option. Towing requires the optional hitch. GLS 580 arrives Q4 2026. AMG GLS 63 and Maybach GLS also offered.",
  },

  "lexus-tx": {
    year: 2027, checked: "2026-12-07", destination: 1550,
    sources: ["https://pressroom.lexus.com/2027-lexus-tx-style-meets-family-utility-and-comfort/", "https://pressroom.lexus.com/vehicle/2027-lexus-tx/", "https://pressroom.lexus.com/lexus-full-line-pricing/"],
    dims: { cargo3: 20.2, cargo2: 57.4, cargoMax: 97.0 },
    colors: ["Wind Chill Pearl", "Celestial Silver Metallic", "Cloudburst Gray", "Caviar", "Nightfall Mica", "Incognito", "Matador Red Mica"],
    trims: [
      { name: "TX 350", like: "TX 350", msrp: 57340, powertrain: "gas", engine: "2.4L turbo I4", hp: 275, drive: ["FWD", "AWD"], wheels: 20,
        features: ["big_screen", "wireless_carplay", "wireless_charging", "adaptive_cruise", "ambient_lighting", "leather"] },
      { name: "TX 350 Premium", like: "TX 350", msrp: 60140 },
      { name: "TX 350 Luxury", like: "TX 350", msrp: 62490 },
      { name: "TX 350 F SPORT Handling", like: "TX 350", msrp: 66610, drive: ["AWD"], wheels: 22, adds: ["air_suspension", "roof_rails"] },
      { name: "TX 500h F SPORT Performance Premium", like: "TX 500h F Sport Performance", msrp: 70860, powertrain: "hybrid", engine: "2.4L turbo hybrid", hp: 366 },
      { name: "TX 500h F SPORT Performance Luxury", like: "TX 500h F Sport Performance", msrp: 74010, adds: ["panoramic_roof"] },
    ],
    notes: "The TX 550h+ plug-in hybrid is discontinued for 2027. AWD adds $1,600 on TX 350 trims (FWD price shown). Lexus's spec PDF and press photos block automated access, so MPG, towing and dimensions other than cargo are estimates.",
  },

  "land-rover-defender-130": {
    year: 2027, checked: "2026-12-07", destination: 1950,
    sources: ["https://media.jlr.com/defender/en/tech-specs", "https://media.jlr.com/defender/vehicle/defender-130", "https://www.landroverusa.com/vehicles/defender/defender-130/index.html"],
    dims: { length: 210.9, clearance: 11.5, legroom3: 31.7 },
    images: {
      exterior: ["https://jlr.scene7.com/is/image/jlr/L663_23-5MY_098_US", "https://jlr.scene7.com/is/image/jlr/DEFENDER_130_SEDONA_RED_DUBAI_ON-ROAD_090323_02"],
      interior: ["https://jlr.scene7.com/is/image/jlr/DEFENDER_130_FUJI_WHITE_DUBAI_INTERIOR_090323_02", "https://jlr.scene7.com/is/image/jlr/L663_23-5MY_113_CN_FUJI_WHITE"],
    },
    notes: "Dimensions are from JLR's 2027 technical spec sheet (European spec, converted from mm). US trims and prices weren't readable, so they're estimates. European cargo figures use a different measuring method and aren't used.",
  },
  "nissan-pathfinder": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://usa.nissannews.com/en-US/releases/2027-nissan-pathfinder-press-kit"],
    dims: { length: 197.7, clearance: 7.1, legroom3: 28.0, cargo3: 16.6, cargo2: 45.0, cargoMax: 80.5 },
    images: { exterior: ["https://wieck-nissanao-production.s3.us-west-1.amazonaws.com/releaseInlineImages/1826b09724446c61eb8a908c9939c287e70feef4"], interior: [] },
    trims: [
      { name: "SV", like: "SV", msrp: 39990, powertrain: "gas", engine: "3.5L V6", hp: 284, mpg: 23, tow: 3500, drive: ["FWD", "4WD"], seats: ["8b"], wheels: 18,
        features: ["big_screen", "wireless_carplay", "power_liftgate", "roof_rails", "heated_front", "tri_zone", "blind_spot", "rear_auto_brake"] },
      { name: "SL", like: "SV", msrp: 42790, seats: ["8b", "7c"], features: ["roof_rails", "power_liftgate", "big_screen", "wireless_carplay", "wireless_charging", "heated_front", "heated_wheel", "surround_camera", "tri_zone", "blind_spot", "rear_auto_brake"] },
      { name: "Rock Creek", like: "Rock Creek", msrp: 45390, hp: 295, mpg: 21, tow: 6000, drive: ["4WD"], clearance: 7.7,
        features: ["offroad", "tow_package", "roof_rails", "power_liftgate", "big_screen", "wireless_carplay", "heated_front", "leather", "surround_camera", "tri_zone", "blind_spot", "rear_auto_brake"] },
      { name: "Special Edition", like: "Platinum", msrp: 47390, hp: 284, mpg: 23, tow: 6000, drive: ["FWD", "4WD"], seats: ["7c"], wheels: 20, clearance: null,
        features: ["panoramic_roof", "power_liftgate", "roof_rails", "tow_package", "leather", "heated_front", "heated_wheel", "power_mirrors_fold", "premium_audio", "big_screen", "wireless_carplay", "wireless_charging", "rear_sunshades", "surround_camera", "tri_zone", "blind_spot", "rear_auto_brake"] },
      { name: "Platinum", base: "Special Edition", like: "Platinum", msrp: 49890, seats: ["8b", "7c"],
        adds: ["ventilated_front", "heated_2nd", "memory_seat", "ambient_lighting", "hud"] },
    ],
    notes: "Prices are 2WD; 4WD adds $2,000 (Rock Creek is 4WD only). SV and SL tow 3,500 lbs standard, 6,000 lbs optional. Rock Creek uses premium fuel.",
  },

  "nissan-armada": {
    year: 2027, checked: "2026-12-07", destination: 2275,
    sources: ["https://usa.nissannews.com/en-US/releases/2027-nissan-armada-press-kit"],
    dims: { length: 209.6, clearance: 9.9, legroom3: 32.9, cargo3: 20.4, cargo2: 56.3, cargoMax: 97.1 },
    images: { exterior: ["https://wieck-nissanao-production.s3.amazonaws.com/photos/2e821fdf48137a039228d663823bb282b7c68d94/preview-928x522.jpg", "https://wieck-nissanao-production.s3.amazonaws.com/photos/390a972fdd33e8f1957b7d34982d039a9355cc9a/preview-928x522.jpg"], interior: [] },
    trims: [
      { name: "SL", like: "SL", msrp: 64290, powertrain: "gas", engine: "3.5L twin-turbo V6", hp: 425, mpg: 18, tow: 8500, drive: ["RWD", "4WD"], seats: ["7c", "8b"], wheels: 20,
        features: ["power_liftgate", "roof_rails", "running_boards", "tow_package", "power_3rd", "heated_front", "big_screen", "wireless_carplay", "wireless_charging", "premium_audio", "surround_camera", "tri_zone", "blind_spot", "rear_auto_brake"] },
      { name: "Platinum", like: "SL", msrp: 75790, mpg: 17, tow: null, drive: ["4WD"],
        adds: ["panoramic_roof", "handsfree_liftgate", "leather", "ventilated_front", "heated_2nd", "power_mirrors_fold", "ambient_lighting"] },
      { name: "Patrol PRO-4X", like: "PRO-4X", msrp: 78990, mpg: 16, removes: ["leather", "ambient_lighting"], adds: ["offroad", "air_suspension"] },
      { name: "NISMO", like: "Platinum Reserve", msrp: 80690, engine: "3.5L twin-turbo V6 (NISMO)", hp: 460, mpg: 17, seats: ["7c"], wheels: 22, removes: ["offroad", "ventilated_front", "heated_2nd", "power_mirrors_fold"], adds: ["ambient_lighting"] },
      { name: "Platinum Reserve", base: "Platinum", like: "Platinum Reserve", msrp: 84590, wheels: 22,
        adds: ["air_suspension", "handsfree_driving", "hud"] },
    ],
    notes: "SL 4WD is $67,290 (RWD shown). Towing is up to 8,500 lbs; Nissan lists 8,500 / 8,199 / 7,920 lbs across trims. PRO-4X was renamed Patrol PRO-4X.",
  },
  "kia-sorento": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.kia.com/us/en/sorento/specs-compare", "https://www.kia.com/us/en/sorento-hybrid/specs-compare", "https://www.kia.com/us/en/sorento-plug-in-hybrid/specs-compare"],
    dims: { length: 189.6, clearance: 6.9, legroom3: 29.6, cargo3: 12.6, cargo2: 38.5, cargoMax: 75.5 },
    warranty: [5, 10],
    colors: ["Ivory Silver", "Glacial White Pearl", "Ebony Black", "Midnight Lake Blue", "Panthera Metal", "Wolf Gray", "Black Jade Green", "Road Rider Brown"],
    images: {
      exterior: ["https://www.kia.com/us/content/dam/kia/us/en/vehicles/sorento/2027/mep/hero/375-hero.jpg", "https://www.kia.com/us/content/dam/kia/us/en/vehicles/sorento/2027/mep/gallery/exterior/my27-sorento-ice-gallery-ext1.jpg"],
      interior: ["https://www.kia.com/us/content/dam/kia/us/en/vehicles/sorento/2027/mep/gallery/interior/my27-sorento-ice-gallery-int1.jpg"],
    },
    trims: [
      { name: "LX", like: "LX", msrp: 32590, powertrain: "gas", engine: "2.5L I4", hp: 186, mpg: 26, tow: 2000, drive: ["FWD"], seats: ["7b"], wheels: 17, features: ["big_screen"] },
      { name: "S", like: "S", msrp: 35490, drive: ["FWD", "AWD"], wheels: 18, adds: ["roof_rails", "leather", "heated_front", "wireless_charging"] },
      { name: "EX", like: "X-Line SX Prestige", msrp: 38690, engine: "2.5L turbo I4", hp: 274, mpg: 23, tow: 3500, seats: ["7b", "6c"], wheels: 20, adds: ["power_liftgate"] },
      { name: "SX", like: "X-Line SX Prestige", msrp: 42490, seats: ["6c"], adds: ["blind_spot", "surround_camera"] },
      { name: "X-Line EX", base: "EX", like: "X-Line SX Prestige", msrp: 42990, drive: ["AWD"], seats: ["6c"], adds: ["panoramic_roof", "premium_audio"] },
      { name: "X-Line SX", base: "SX", like: "X-Line SX Prestige", msrp: 44290, drive: ["AWD"], adds: ["panoramic_roof", "premium_audio", "heated_wheel"] },
      { name: "X-Line SX Prestige", like: "X-Line SX Prestige", msrp: 46990, wheels: null, adds: ["memory_seat", "heated_2nd"] },
      { name: "X-Pro SX Prestige", like: "X-Line SX Prestige", msrp: 47990, tow: 4500, wheels: 17, clearance: 8.2, adds: ["offroad"] },
      { name: "EX Hybrid", base: "EX", like: "EX Hybrid", msrp: 39090, powertrain: "hybrid", engine: "1.6L turbo hybrid", hp: 232, mpg: 37, tow: 2000, drive: ["FWD", "AWD"], wheels: 19, adds: ["heated_front"] },
      { name: "X-Line EX Hybrid", like: "EX Hybrid", msrp: 43090, mpg: 34, drive: ["AWD"], seats: ["6c"], adds: ["panoramic_roof", "premium_audio"] },
      { name: "X-Line SX Prestige Hybrid", like: "EX Hybrid", msrp: 47590, adds: ["heated_2nd", "memory_seat", "blind_spot", "surround_camera"] },
      { name: "X-Line SX Prestige Plug-in Hybrid", like: "PHEV SX Prestige", msrp: 53890, powertrain: "phev", engine: "1.6L turbo plug-in hybrid", hp: 268, mpg: 33, mpge: 74, range: 31,
        adds: ["ventilated_front", "heated_wheel", "digital_mirror"] },
    ],
    notes: "Compact 3rd row. Plug-in hybrid MPG/MPGe/range are Kia estimates. AWD gas trims have 8.2 in of ground clearance. Hybrid and plug-in hybrid colors differ from the gas Sorento.",
  },

  "kia-ev9": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.kia.com/us/en/ev9/specs-compare", "https://www.kia.com/us/en/ev9"],
    dims: { length: 197.2, clearance: 7.0, legroom3: 30.8, cargo3: 20.2, cargo2: 43.5, cargoMax: 81.7 },
    warranty: [5, 10],
    colors: ["Panthera Metal", "Panthera Metal Matte", "Ivory Silver", "Ebony Black", "Glacial White Pearl", "Wolf Gray", "Ocean Blue", "Road Rider Brown"],
    images: {
      exterior: ["https://www.kia.com/us/content/dam/kia/us/en/vehicles/ev9/2027/mep/hero/375-hero.jpg", "https://www.kia.com/us/content/dam/kia/us/en/vehicles/ev9/2027/mep/gallery/my27-EV9-mep-gallery-ext1.jpg"],
      interior: ["https://www.kia.com/us/content/dam/kia/us/en/vehicles/ev9/2027/mep/gallery/my27-ev9-mep-gallery-int1.jpg"],
    },
    trims: [
      { name: "Light", like: "Light Long Range RWD", msrp: 54990, powertrain: "ev", engine: "Single motor, 76.1 kWh", hp: 215, mpge: 88, range: 230, tow: 2000, drive: ["RWD"], seats: ["7b"], wheels: 19, features: ["big_screen", "heated_front"] },
      { name: "Light Long Range", like: "Light Long Range RWD", msrp: 57990, engine: "Single motor, 99.8 kWh", hp: 201, mpge: 89, range: 305, seats: ["7b", "6c"] },
      { name: "Wind AWD", like: "Wind AWD", msrp: 64090, engine: "Dual motor, 99.8 kWh", hp: 379, mpge: 84, range: 283, tow: 3500, drive: ["AWD"], seats: ["7b"], adds: ["blind_spot", "surround_camera", "memory_seat", "heated_wheel"] },
      { name: "Land AWD", like: "Land AWD", msrp: 69990, seats: ["6c", "7b"], wheels: 20, clearance: 7.8, adds: ["leather", "heated_2nd", "ventilated_2nd", "premium_audio"] },
      { name: "GT-Line AWD", like: "Land AWD", msrp: 71990, mpge: 82, range: 280, seats: ["6c"], wheels: 21, adds: ["roof_rails", "hud"] },
    ],
    notes: "AWD trims tow 3,500 lbs, or 5,000 lbs with a weight-distributing hitch. 3rd-row legroom is 32.0 in with captain's chairs.",
  },
  "lincoln-aviator": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.lincoln.com/luxury-suvs/aviator/2027/models/premiere", "https://www.lincoln.com/luxury-suvs/aviator/2027/models/reserve", "https://www.lincoln.com/luxury-suvs/aviator/2027/models/black-label"],
    dims: { length: 199.7, legroom3: 29.2, cargo3: 16.5, cargo2: 39.9, cargoMax: 75.9 },
    warranty: [4, 6],
    colors: ["Infinite Black", "Pristine White", "Avalanche Gray", "Asher Gray", "Ruby Red", "Whisper Blue", "Cenote Green", "Harbor Gray", "Crystal White", "Red Carpet"],
    images: {
      exterior: ["https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:13853058-1460-435d-91c7-1f70d5d01d94/as/_DSC0091.webp?max-quality=75&crop-names=1_21x9&width=2048", "https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:5b0dbbbd-bf9b-45d1-9ecc-e8ef0fd1b8d4/as/27-AVI-PerfBackup.webp?max-quality=75&crop-names=1_21x9&width=2048"],
      interior: ["https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:7724285a-d3a0-429e-988b-0bb634590397/as/27_LCN_AVI_64168.webp?max-quality=75&crop-names=1_16x7&width=2048", "https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:1e134072-8b39-429c-ba04-f34a8f3f6797/as/27_LCN_AVI_66015_res.webp?max-quality=75&crop-names=1_16x7&width=2048"],
    },
    trims: [
      { name: "Premiere", like: "Premiere", powertrain: "gas", engine: "3.0L twin-turbo V6", hp: 400, mpg: 20, drive: ["RWD", "AWD"], seats: ["6c"], wheels: 20,
        features: ["power_liftgate", "handsfree_liftgate", "roof_rails", "tow_package", "power_mirrors_fold", "air_suspension", "heated_front", "heated_wheel", "memory_seat", "power_3rd", "tri_zone", "big_screen", "premium_audio", "surround_camera", "handsfree_driving", "adaptive_cruise", "blind_spot", "rear_auto_brake"] },
      { name: "Reserve", like: "Reserve", seats: ["6c", "7b"], wheels: 21, adds: ["panoramic_roof", "leather", "ventilated_front", "ambient_lighting", "wireless_charging", "hud"] },
      { name: "Black Label", like: "Black Label", drive: ["AWD"], seats: ["6c"], wheels: 22, adds: ["adaptive_headlights", "heated_2nd", "ventilated_2nd", "massage"] },
    ],
    notes: "Lincoln's site shows only as-configured prices, so base prices are estimates. Premiere seats are Lincoln Soft Touch (not leather).",
  },

  "lincoln-navigator": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.lincoln.com/luxury-suvs/navigator/2027/models/premiere", "https://www.lincoln.com/luxury-suvs/navigator/2027/models/reserve", "https://www.lincoln.com/luxury-suvs/navigator/2027/models/black-label"],
    dims: { length: 210.0, clearance: 9.2, legroom3: 36.5, cargo3: 22.9, cargo2: 69.9, cargoMax: 107.0 },
    warranty: [4, 6],
    colors: ["Nocturnal Blue Metallic", "Bronze Fire Tinted Clearcoat", "Gray Mist Metallic Tri-Coat", "Infinite Black Metallic", "Pristine White Metallic Tri-Coat", "Starlight Gray", "Chroma Caviar Dark Gray Metallic", "Frosted Fig"],
    images: {
      exterior: ["https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:808302f0-ebcf-4fcb-89f6-a2e9adf39941/as/25_LCN_NAV_67151_ADOBE_RGB_FLAT.webp?max-quality=75&crop-names=1_16x9&width=1920", "https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:09f6550f-5073-46fc-b1f9-926101bc01df/as/_S5A4806_profile_1r_V5.webp?max-quality=75&crop-names=1_21x9&width=1920"],
      interior: ["https://www.assets.lincoln.com/adobe/assets/urn:aaid:aem:8905bf76-9eda-4d3b-aed0-1ab5428d0955/as/27_LCN_NAV_70654_INT.webp?max-quality=75&crop-names=1_16x7&width=2048"],
    },
    trims: [
      { name: "Premiere", like: "Premiere", powertrain: "gas", engine: "3.5L twin-turbo V6", hp: 440, mpg: 18, tow: 8700, drive: ["RWD", "4WD"], seats: ["7c", "8b"], wheels: 22,
        features: ["power_liftgate", "handsfree_liftgate", "roof_rails", "tow_package", "power_mirrors_fold", "running_boards", "air_suspension", "adaptive_headlights", "heated_front", "heated_2nd", "massage", "heated_wheel", "memory_seat", "power_3rd", "tri_zone", "ambient_lighting", "wireless_charging", "big_screen", "premium_audio", "surround_camera", "handsfree_driving", "adaptive_cruise", "blind_spot", "rear_auto_brake"] },
      { name: "Reserve", like: "Premiere", msrpEst: 108000, adds: ["panoramic_roof", "leather", "ventilated_front"] },
      { name: "Black Label", like: "Black Label", seats: ["7c"] },
    ],
    notes: "Base prices are estimates (Lincoln shows only as-configured prices). Towing is 8,700 lbs 4x4 with the heavy-duty tow package (6,200 lbs 4x2). The extended Navigator L adds about 12 in of length and much more cargo room.",
  },

  "ford-expedition": {
    year: 2027, checked: "2026-12-07",
    sources: ["https://www.ford.com/suvs/expedition/2027/models/", "https://www.ford.com/suvs/expedition/2027/models/active", "https://www.ford.com/suvs/expedition/2027/models/platinum", "https://www.ford.com/suvs/expedition/2027/models/tremor", "https://www.ford.com/suvs/expedition/2027/models/king-ranch"],
    dims: { length: 209.9, cargo3: 22.9, cargo2: 69.9, cargoMax: 108.5 },
    colors: ["Agate Black Metallic", "Bronze Fire Metallic Tinted Clearcoat", "Dark Matter Gray Metallic", "Glacier Gray Metallic Tri-coat", "Nocturnal Blue Metallic", "Star White Metallic Tri-coat", "Marsh Gray", "Blue Ember Metallic"],
    images: {
      exterior: ["https://www.assets.ford.com/adobe/assets/urn:aaid:aem:39a06782-e5ce-4a0d-8909-d936e3d9b564/as/27_expedition_MDP_01_active_desktop_V2.webp?max-quality=75&crop-names=1_21x9&width=2048", "https://www.assets.ford.com/adobe/assets/urn:aaid:aem:cab55a8f-a63d-476a-9295-d59bb9e4a804/as/27_expedition_mdp_bb_trem_desktop.webp?max-quality=75&crop-names=21x9&width=2048"],
      interior: ["https://www.assets.ford.com/adobe/assets/urn:aaid:aem:e26dc979-f172-41cb-a26f-51f15c8c76c6/as/2027_Expedition_KingRanch_INT_A01.webp?max-quality=75&crop-names=1_3x4&width=1280"],
    },
    trims: [
      { name: "Active", like: "Active", powertrain: "gas", engine: "3.5L EcoBoost V6", hp: 400, tow: 9600, drive: ["RWD", "4WD"], seats: ["8b", "7c"], wheels: 18,
        features: ["power_liftgate", "roof_rails", "tow_package", "running_boards", "power_3rd", "tri_zone", "big_screen", "surround_camera", "adaptive_cruise", "blind_spot"] },
      { name: "Platinum", like: "Platinum", seats: ["7c", "8b"], wheels: 20,
        adds: ["leather", "heated_front", "ventilated_front", "heated_2nd", "heated_wheel", "ambient_lighting", "premium_audio", "handsfree_driving"] },
      { name: "Tremor", like: "Tremor", engine: "3.5L EcoBoost V6 High-Output", hp: 440, tow: 9300, drive: ["4WD"], wheels: 18, removes: ["ambient_lighting"], adds: ["panoramic_roof", "offroad"] },
      { name: "King Ranch", base: "Platinum", like: "Platinum", msrpEst: 86000, seats: ["7c"], wheels: 22, adds: ["panoramic_roof", "wireless_charging"] },
    ],
    notes: "Ford's site shows only as-configured prices, so base prices are estimates; MPG isn't listed either. Towing figures are 4x4 maximums with the heavy-duty tow package. The extended Expedition MAX adds about 12 in of length and 123 cu ft max cargo.",
  },
};
