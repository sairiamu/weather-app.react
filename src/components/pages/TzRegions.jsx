import { useState, useMemo } from "react";

const regions = [
  {
    name: "Arusha",
    lat: -3.3869,
    lng: 36.6830,
    capital: "Arusha City",
    zone: "Northern",
    image:"https://cdn.jacadatravel.com/wp-content/uploads/bis-images/451290/Arusha-AdobeStock_472967067-MAIN-2400x1400-f50_50.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Maasai", "Arusha", "Meru", "Iraqw", "Waarusha"],
    ecoActivities: ["Safari in Serengeti", "Ngorongoro Crater tours", "Mount Meru trekking", "Cultural Maasai visits", "Hot air balloon rides"],
    beautyFact: "Home to Ngorongoro Crater — the world's largest intact volcanic caldera and a UNESCO World Heritage Site teeming with the Big Five.",
    highlight: "Gateway to Africa's greatest wildlife spectacles",
    emoji: ""
  },
  {
    name: "Dar es Salaam",
    lat: -6.7924,
    lng: 39.2083,
    capital: "Dar es Salaam",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/DSM_Aerial_View.jpg/1280px-DSM_Aerial_View.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Zaramo", "Ndengereko", "Makonde", "Swahili"],
    ecoActivities: ["Coco Beach relaxation", "Msasani Bay sailing", "Bongoyo Island snorkeling", "Botanical garden walks", "Mangrove kayaking"],
    beautyFact: "Tanzania's largest city sits on a natural harbour so beautiful that early Arab traders named it 'Haven of Peace' (Dar es Salaam in Arabic).",
    highlight: "East Africa's commercial pulse on the Indian Ocean",
    emoji: ""
  },
  {
    name: "Dodoma",
    lat: -6.1722,
    lng: 35.7395,
    capital: "Dodoma City",
    zone: "Central",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Dodoma_-_Tanzania_%2813%29.jpg/1280px-Dodoma_-_Tanzania_%2813%29.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Gogo", "Hehe", "Rangi", "Sandawe"],
    ecoActivities: ["Wine tourism (Dodoma Wine)", "Geological rock formations hiking", "Isimila Stone Age Site visits", "Bird watching in dry savannah"],
    beautyFact: "Tanzania's national capital sits at the geographic centre of the country and is Africa's driest capital city — surprisingly, it produces fine wines in its semi-arid landscape.",
    highlight: "Africa's wine secret and the nation's political heart",
    emoji: ""
  },
  {
    name: "Geita",
    lat: -2.8667,
    lng: 32.1667,
    capital: "Geita",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Lake_Victoria_Tanzania.jpg/1280px-Lake_Victoria_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Sukuma", "Zinza", "Haya"],
    ecoActivities: ["Lake Victoria fishing trips", "Gold mine tours", "Rubondo Island chimp tracking", "Lake shore bird watching"],
    beautyFact: "Geita borders the world's second-largest freshwater lake — Lake Victoria — and sits atop one of Africa's richest gold deposits.",
    highlight: "Gold country on Africa's greatest lake shore",
    emoji: ""
  },
  {
    name: "Iringa",
    lat: -7.7667,
    lng: 35.7000,
    capital: "Iringa",
    zone: "Southern Highlands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Ruaha_National_Park_-_Tanzania.jpg/1280px-Ruaha_National_Park_-_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Hehe", "Bena", "Sangu", "Kinga"],
    ecoActivities: ["Ruaha National Park safaris", "Isimila Stone Age site", "Iringa highlands hiking", "Coffee farm tours", "Wild dog watching (rare)"],
    beautyFact: "Ruaha National Park — Tanzania's largest national park — protects the biggest elephant population in East Africa and rare African wild dogs.",
    highlight: "Tanzania's untouched wilderness giant",
    emoji: ""
  },
  {
    name: "Kagera",
    lat: -1.4000,
    lng: 31.8000,
    capital: "Bukoba",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Kagera_region_-_Bukoba.jpg/1280px-Kagera_region_-_Bukoba.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Haya", "Subi", "Hangaza", "Kerewe", "Zinza"],
    ecoActivities: ["Kagera River rafting", "Coffee plantation tours", "Rubondo Island NP chimp safaris", "Fishing on Lake Victoria", "Cultural Haya kingdom visits"],
    beautyFact: "Kagera is the source region of the Kagera River — a tributary of the mighty Nile — and the Haya people here had written records before European contact.",
    highlight: "Where the Nile begins its epic journey",
    emoji: ""
  },
  {
    name: "Katavi",
    lat: -6.8333,
    lng: 31.0000,
    capital: "Mpanda",
    zone: "Western",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Katavi_National_Park_hippos.jpg/1280px-Katavi_National_Park_hippos.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Fipa", "Bende", "Konongo", "Pimbwe"],
    ecoActivities: ["Katavi NP dry season hippo watching", "Walking safaris", "Fly camping", "Remote wilderness expeditions", "Crocodile spotting"],
    beautyFact: "Katavi National Park hosts one of Africa's most dramatic dry-season spectacles — thousands of hippos jammed into shrinking pools, watched by lions and crocodiles.",
    highlight: "Africa's most remote and raw wilderness experience",
    emoji: ""
  },
  {
    name: "Kigoma",
    lat: -4.8833,
    lng: 29.6333,
    capital: "Kigoma",
    zone: "Western",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Lake_Tanganyika_Tanzania.jpg/1280px-Lake_Tanganyika_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Ha", "Jiji", "Bende", "Tongwe", "Vinza"],
    ecoActivities: ["Gombe Stream chimp trekking", "Lake Tanganyika snorkeling", "Mahale Mountains chimp safari", "Dhow sailing", "Deep-water diving"],
    beautyFact: "Lake Tanganyika — bordering Kigoma — is the world's longest freshwater lake and second deepest, with over 350 species of colorful cichlid fish found nowhere else on Earth.",
    highlight: "Jane Goodall's chimp research ground since 1960",
    emoji: ""
  },
  {
    name: "Kilimanjaro",
    lat: -3.3667,
    lng: 37.3333,
    capital: "Moshi",
    zone: "Northern",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Kilimanjaroam.jpg/1280px-Kilimanjaroam.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Chagga", "Pare", "Maasai", "Kahe"],
    ecoActivities: ["Kilimanjaro summit trekking (6 routes)", "Coffee farm tours", "Materuni waterfall hike", "Arusha NP day walks", "Cultural Chagga village stays"],
    beautyFact: "Mount Kilimanjaro at 5,895m is Africa's highest peak and the world's tallest free-standing mountain. It has three volcanic cones and is one of few equatorial places with permanent glaciers — though they are retreating.",
    highlight: "Africa's rooftop — climb it and touch the sky",
    emoji: ""
  },
  {
    name: "Lindi",
    lat: -9.9984,
    lng: 39.7184,
    capital: "Lindi",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Lindi_Bay_Tanzania.jpg/1280px-Lindi_Bay_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Makonde", "Yao", "Makua", "Mwera", "Ndengereko"],
    ecoActivities: ["Selous Game Reserve safaris", "Hippo boat tours on Rufiji", "Makonde wood carving workshops", "Pristine beach camping", "Traditional dhow rides"],
    beautyFact: "Lindi is home to the Makonde — master wood carvers renowned across the world for their intricate 'Ujamaa' family-tree sculptures and face masks.",
    highlight: "Land of the legendary Makonde carvers",
    emoji: ""
  },
  {
    name: "Manyara",
    lat: -3.8667,
    lng: 35.8333,
    capital: "Babati",
    zone: "Northern",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Lake_Manyara_Tanzania.jpg/1280px-Lake_Manyara_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Iraqw", "Maasai", "Gorowa", "Alagwa", "Datoga"],
    ecoActivities: ["Lake Manyara NP tree-climbing lion spotting", "Flamingo watching on the alkaline lake", "Tarangire NP elephant herds", "Escarpment birding", "Datoga blacksmith visits"],
    beautyFact: "Lake Manyara is famous for its tree-climbing lions — a phenomenon so rare it still baffles scientists. The lake turns flamingo-pink with over a million birds at peak season.",
    highlight: "Where lions climb trees and flamingos paint the lake",
    emoji: ""
  },
  {
    name: "Mara",
    lat: -1.7500,
    lng: 34.0000,
    capital: "Musoma",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Wildebeest_migration_Mara_River.jpg/1280px-Wildebeest_migration_Mara_River.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Kuria", "Luo", "Zanaki", "Ikoma", "Nata"],
    ecoActivities: ["Serengeti wildebeest migration crossing at Mara River", "Mara River boat safaris", "Lake Victoria fishing", "Sukuma cultural dances", "Bush walks"],
    beautyFact: "The Mara River — flowing through this region — is the dramatic stage of the Great Migration's most perilous crossing, where 1.5 million wildebeest brave crocodile-filled waters annually.",
    highlight: "Stage of the greatest wildlife show on Earth",
    emoji: ""
  },
  {
    name: "Mbeya",
    lat: -8.9000,
    lng: 33.4667,
    capital: "Mbeya",
    zone: "Southern Highlands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Mbeya_Tanzania_highlands.jpg/1280px-Mbeya_Tanzania_highlands.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Nyakyusa", "Ndali", "Malila", "Safwa", "Sangu"],
    ecoActivities: ["Kitulo NP wildflower hiking (Serengeti of flowers)", "Crater Lakes exploration", "Tea estate tours", "Livingstone Mountains climbing", "Nyakyusa cultural homestays"],
    beautyFact: "Kitulo National Park — the 'Serengeti of Flowers' — bursts with thousands of orchid species and endemic wildflowers every rainy season in a spectacle of colour.",
    highlight: "Tanzania's floral paradise in the highlands",
    emoji: ""
  },
  {
    name: "Morogoro",
    lat: -6.8167,
    lng: 37.6667,
    capital: "Morogoro",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Udzungwa_Mountains.jpg/1280px-Udzungwa_Mountains.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Kaguru", "Luguru", "Sagara", "Vidunda", "Kwere"],
    ecoActivities: ["Udzungwa Mountains NP waterfall hikes", "Selous Game Reserve boat safaris", "Mikumi NP wildlife drives", "Rock climbing in Uluguru Mountains", "Butterfly watching"],
    beautyFact: "The Udzungwa Mountains are called the 'Galapagos of Africa' — a biodiversity hotspot with over 400 endemic plant and animal species, including primates found nowhere else.",
    highlight: "Africa's Galapagos — a secret biodiversity jewel",
    emoji: ""
  },
  {
    name: "Mtwara",
    lat: -10.2667,
    lng: 40.1833,
    capital: "Mtwara",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Mnazi_Bay_Tanzania.jpg/1280px-Mnazi_Bay_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Makonde", "Yao", "Makua", "Mwera"],
    ecoActivities: ["Mnazi Bay Ruvuma Estuary Marine Park snorkeling", "Mikindani old town walking", "Dugong spotting", "Pristine reef diving", "Cashew plantation tours"],
    beautyFact: "Mnazi Bay holds some of East Africa's most pristine and untouched coral reefs, and the rare dugong (sea cow) has been spotted in its crystal-clear waters.",
    highlight: "Africa's last unspoiled coral frontier",
    emoji: ""
  },
  {
    name: "Mwanza",
    lat: -2.5167,
    lng: 32.9000,
    capital: "Mwanza",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Mwanza_Rock_City.jpg/1280px-Mwanza_Rock_City.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Sukuma", "Kerewe", "Sinja", "Jita", "Kwaya"],
    ecoActivities: ["Lake Victoria fishing expeditions", "Rubondo Island NP chimp trekking", "Rock city boat tours", "Saa Nane Island wildlife sanctuary", "Traditional Sukuma dance shows"],
    beautyFact: "Mwanza is built on giant granite boulders dramatically rising from Lake Victoria's shore, earning it the name 'Rock City.' The Sukuma are Tanzania's largest ethnic group and masters of the Bugobogobo snake dance.",
    highlight: "Rock City on Africa's inland sea",
    emoji: ""
  },
  {
    name: "Njombe",
    lat: -9.3333,
    lng: 34.7667,
    capital: "Njombe",
    zone: "Southern Highlands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Njombe_highlands_Tanzania.jpg/1280px-Njombe_highlands_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Bena", "Kinga", "Hehe", "Pangwa"],
    ecoActivities: ["Kipengere Range trekking", "Tea estate walks", "Trout fishing in cold streams", "Pine forest hikes", "Crater Lakes exploration"],
    beautyFact: "Njombe is Tanzania's coolest and greenest region, with year-round temperatures as low as 5°C. The Kipengere Range contains endemic highland species and the region produces some of Tanzania's finest tea.",
    highlight: "Tanzania's cool highland escape and tea country",
    emoji: ""
  },
  {
    name: "Pemba North",
    lat: -5.0667,
    lng: 39.7667,
    capital: "Wete",
    zone: "Zanzibar Islands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Pemba_Island_Tanzania.jpg/1280px-Pemba_Island_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Pemba (Waswahili)", "Shirazi", "Hadimu"],
    ecoActivities: ["World-class wall diving (dramatic drop-offs)", "Flying fox bat colony watching", "Clove plantation tours", "Misali Island Marine Park snorkeling", "Traditional dhow building"],
    beautyFact: "Pemba is the 'Clove Island' — once producing 75% of the world's cloves. Its underwater walls plunge 800m and are considered among the top 10 dive sites in the world.",
    highlight: "The world's finest dive walls beneath Clove Island",
    emoji: ""
  },
  {
    name: "Pemba South",
    lat: -5.3333,
    lng: 39.7667,
    capital: "Chake Chake",
    zone: "Zanzibar Islands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Pemba_South_cloves.jpg/1280px-Pemba_South_cloves.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Pemba (Waswahili)", "Shirazi", "Arab-Swahili"],
    ecoActivities: ["Spice tour & clove harvesting", "Ngezi Forest Reserve primates", "Misali Island beach camping", "Traditional Swahili cooking classes", "Mangrove forest kayaking"],
    beautyFact: "Chake Chake's ancient ruins tell of a Shirazi Persian civilization that traded with China and India over 1,000 years ago, long before Europeans arrived in East Africa.",
    highlight: "Ancient spice trading empire lost in time",
    emoji: ""
  },
  {
    name: "Pwani (Coast)",
    lat: -7.3833,
    lng: 38.5000,
    capital: "Kibaha",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mafia_Island_Tanzania.jpg/1280px-Mafia_Island_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Zaramo", "Doe", "Kami", "Kwere", "Ndengereko"],
    ecoActivities: ["Mafia Island whale shark swimming", "Chole Bay Marine Park diving", "Saadani NP (only coastal bush-to-beach park)", "Mangrove ecosystem tours", "Ancient Kilwa Kisiwani ruins"],
    beautyFact: "Saadani National Park is Africa's only park where you can spot elephants, giraffes, and lions while lying on a beach and watching dhows sail by.",
    highlight: "Where safari meets sea — Africa's only bush-to-beach park",
    emoji: ""
  },
  {
    name: "Rukwa",
    lat: -8.0000,
    lng: 31.4333,
    capital: "Sumbawanga",
    zone: "Western",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Lake_Rukwa_Tanzania.jpg/1280px-Lake_Rukwa_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Fipa", "Mambwe", "Lungu", "Nyika"],
    ecoActivities: ["Lake Rukwa flamingo & pelican watching", "Katavi NP overflow safaris", "Fipa Plateau hiking", "Traditional iron smelting demonstrations", "Lake Tanganyika boat trips"],
    beautyFact: "Lake Rukwa is a shallow, highly alkaline endorheic lake that dramatically shrinks and expands with rainfall cycles — it once completely dried out in the 1950s, only to refill.",
    highlight: "The mysterious disappearing lake of western Tanzania",
    emoji: ""
  },
  {
    name: "Ruvuma",
    lat: -10.6833,
    lng: 35.7667,
    capital: "Songea",
    zone: "Southern",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Nyerere_NP_Tanzania.jpg/1280px-Nyerere_NP_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Ngoni", "Matengo", "Ndendeule", "Yao", "Bena"],
    ecoActivities: ["Nyerere (Selous) NP boat safaris", "Ruvuma River fishing", "Matengo traditional pit farming tours", "Miombo woodland bird watching", "Historical Maji Maji resistance sites"],
    beautyFact: "The Ngoni people here are descendants of Zulu warriors who trekked 3,000km from South Africa in the 1820s — one of history's greatest migrations, recreated through vivid oral traditions.",
    highlight: "Where Zulu warriors walked 3,000km to a new homeland",
    emoji: ""
  },
  {
    name: "Shinyanga",
    lat: -3.6614,
    lng: 33.4231,
    capital: "Shinyanga",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Shinyanga_Tanzania_landscape.jpg/1280px-Shinyanga_Tanzania_landscape.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Sukuma", "Nyamwezi", "Tindiga (Hadza-related)"],
    ecoActivities: ["Sukuma cultural dance performances", "Diamond mine heritage tours", "Serengeti ecosystem fringe safaris", "Traditional cattle blessing ceremonies", "Agropastoral village stays"],
    beautyFact: "Shinyanga was once stripped bare but restored through the Sukuma people's traditional 'ngitili' land management system — an indigenous conservation method now adopted globally.",
    highlight: "Where indigenous wisdom healed a devastated landscape",
    emoji: ""
  },
  {
    name: "Simiyu",
    lat: -2.8333,
    lng: 34.1667,
    capital: "Bariadi",
    zone: "Lake",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Serengeti_grass_plain.jpg/1280px-Serengeti_grass_plain.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Sukuma", "Taturu", "Luo"],
    ecoActivities: ["Serengeti NP western corridor calving season", "Grumeti River crocodile safaris", "Traditional Sukuma healing ceremonies", "Mara-Simiyu wetland birding", "Cotton farm tours"],
    beautyFact: "Simiyu borders the Serengeti's western corridor — the calving ground where over 400,000 wildebeest calves are born within just 3 weeks each February.",
    highlight: "Where life explodes — 400,000 wildebeest births in 3 weeks",
    emoji: ""
  },
  {
    name: "Singida",
    lat: -4.8167,
    lng: 34.7500,
    capital: "Singida",
    zone: "Central",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Lake_Singida_Tanzania.jpg/1280px-Lake_Singida_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Nyiramba", "Turu (Rimi)", "Sandawe", "Datoga"],
    ecoActivities: ["Lake Singida flamingo watching", "Sandawe rock art heritage trails (10,000-year-old art)", "Semi-arid landscape photography", "Wind energy farm tours", "Traditional Turu cattle markets"],
    beautyFact: "The Sandawe people of Singida are one of the world's last hunter-gatherer communities, speaking a rare click language related to the San bushmen of southern Africa — and their rock art dates back 10,000 years.",
    highlight: "10,000-year-old rock art of Africa's forgotten click people",
    emoji: ""
  },
  {
    name: "Songwe",
    lat: -8.9000,
    lng: 32.5000,
    capital: "Vwawa",
    zone: "Southern Highlands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Songwe_River_Tanzania.jpg/1280px-Songwe_River_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Nyakyusa", "Ndali", "Mwanga"],
    ecoActivities: ["Songwe River canyon hiking", "Hot springs bathing (Songwe Hot Springs)", "Tea and coffee plantation tours", "Border market cultural immersion", "Livingstone escarpment views"],
    beautyFact: "The Songwe River gorge marks the Tanzania–Malawi border and the region's rare hot springs bubble up from deep geothermal activity along the Great Rift Valley.",
    highlight: "Natural hot springs on the Great Rift's edge",
    emoji: ""
  },
  {
    name: "Tabora",
    lat: -5.0333,
    lng: 32.8000,
    capital: "Tabora",
    zone: "Western",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Tabora_Tanzania_old_town.jpg/1280px-Tabora_Tanzania_old_town.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Nyamwezi", "Sukuma", "Konongo", "Kimbu"],
    ecoActivities: ["David Livingstone's historical house museum", "Ugalla River GM walking safaris", "Miombo woodland birding", "Honey harvesting with Nyamwezi villages", "Railway history tours (TAZARA)"],
    beautyFact: "Tabora was the great crossroads of East Africa's 19th-century caravan trade — both David Livingstone and Henry Morton Stanley passed through, and Livingstone's house still stands.",
    highlight: "The Arab-Swahili caravan capital and Livingstone's refuge",
    emoji: ""
  },
  {
    name: "Tanga",
    lat: -5.0700,
    lng: 38.9700,
    capital: "Tanga",
    zone: "Coastal",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Tongoni_Ruins_Tanzania.jpg/1280px-Tongoni_Ruins_Tanzania.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Bondei", "Sambaa (Shambaa)", "Digo", "Segeju", "Zigula"],
    ecoActivities: ["Amboni Caves exploration (East Africa's most extensive limestone caves)", "Toten Island snorkeling", "Usambara Mountains nature walks", "Sisal plantation heritage tours", "Pangani colonial town walking"],
    beautyFact: "The Amboni Caves near Tanga are East Africa's most extensive limestone cave system, stretching 234km with underground rivers, bats, and ancient rock art.",
    highlight: "East Africa's deepest cave kingdom beneath the coast",
    emoji: ""
  },
  {
    name: "Zanzibar North",
    lat: -5.9333,
    lng: 39.3333,
    capital: "Mkokotoni",
    zone: "Zanzibar Islands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Nungwi_Beach_Zanzibar.jpg/1280px-Nungwi_Beach_Zanzibar.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Hadimu", "Tumbatu", "Shirazi", "Arab-Swahili"],
    ecoActivities: ["Nungwi beach swimming with sea turtles", "Mnemba Atoll scuba diving", "Traditional dhow building at Nungwi", "Tumbatu Island historical ruins", "Sandbank picnics at low tide"],
    beautyFact: "Nungwi's marine sanctuary houses a natural sea turtle pool where massive green turtles swim freely — you can snorkel beside them in their natural lagoon.",
    highlight: "Swim with ancient sea turtles in turquoise lagoons",
    emoji: ""
  },
  {
    name: "Zanzibar South & Central",
    lat: -6.1667,
    lng: 39.3667,
    capital: "Koani",
    zone: "Zanzibar Islands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Jozani_Forest_Zanzibar.jpg/1280px-Jozani_Forest_Zanzibar.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Hadimu", "Shirazi", "Arab-Swahili"],
    ecoActivities: ["Jozani Forest red colobus monkey tracking", "Pete-Jozani mangrove walks", "Kizimkazi dolphin snorkeling", "Seaweed farming tours", "Spice farm visits"],
    beautyFact: "The Zanzibar red colobus monkey found in Jozani Forest exists nowhere else on Earth — it's one of Africa's rarest primates, with only about 3,000 individuals remaining.",
    highlight: "Home of Earth's rarest colobus monkey",
    emoji: ""
  },
  {
    name: "Zanzibar West (Stone Town)",
    lat: -6.1667,
    lng: 39.1833,
    capital: "Zanzibar City",
    zone: "Zanzibar Islands",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Stone_Town_Zanzibar.jpg/1280px-Stone_Town_Zanzibar.jpg",
    imageCredit: "Wikimedia Commons",
    tribes: ["Arab-Swahili", "Omani Arab", "Indian-Swahili", "Comorian"],
    ecoActivities: ["Stone Town UNESCO World Heritage walking tours", "Forodhani night food market", "Spice tours", "Freddie Mercury museum", "Persian bath (Hammam) restoration visits", "Sunset dhow cruises"],
    beautyFact: "Stone Town is a living UNESCO World Heritage City where Arab, Persian, Indian, and African cultures have blended for 1,000+ years. Freddie Mercury of Queen was born here in 1946.",
    highlight: "A 1,000-year UNESCO cultural crossroads — Freddie Mercury's birthplace",
    emoji: ""
  }
];

const zoneColors = {
  "Northern": { bg: "#E8F5E9", accent: "#2E7D32", text: "#1B5E20" },
  "Coastal": { bg: "#E3F2FD", accent: "#1565C0", text: "#0D47A1" },
  "Central": { bg: "#FFF8E1", accent: "#F9A825", text: "#E65100" },
  "Lake": { bg: "#E8EAF6", accent: "#283593", text: "#1A237E" },
  "Southern Highlands": { bg: "#F3E5F5", accent: "#6A1B9A", text: "#4A148C" },
  "Western": { bg: "#FBE9E7", accent: "#BF360C", text: "#8D6E63" },
  "Southern": { bg: "#FFF3E0", accent: "#E65100", text: "#BF360C" },
  "Zanzibar Islands": { bg: "#E0F7FA", accent: "#006064", text: "#004D40" }
};

export default function TanzaniaExplorer() {
  const [search, setSearch] = useState("");
  const [selectedZone, setSelectedZone] = useState("All");
  const [selected, setSelected] = useState(null);
  const [imgError, setImgError] = useState({});

  const zones = ["All", ...Object.keys(zoneColors)];

  const filtered = useMemo(() => {
    return regions.filter(r => {
      const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.tribes.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
        r.highlight.toLowerCase().includes(search.toLowerCase());
      const matchZone = selectedZone === "All" || r.zone === selectedZone;
      return matchSearch && matchZone;
    });
  }, [search, selectedZone]);

  return (
    <div style={{
      fontFamily: "'Georgia', 'Palatino', serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a1628 0%, #1a2f1a 50%, #0a1628 100%)",
      color: "#f0ece0",
      padding: "0"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #000 0%, #1a2f1a 100%)",
        borderBottom: "3px solid #c9a84c",
        padding: "32px 24px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{ fontSize: "11px", letterSpacing: "6px", color: "#c9a84c", textTransform: "uppercase", marginBottom: "8px" }}>
          East Africa · Indian Ocean
        </div>
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 52px)",
          margin: "0 0 8px",
          fontWeight: "normal",
          letterSpacing: "-1px",
          color: "#f0ece0"
        }}>
          🇹🇿 Tanzania Regions
        </h1>
        <p style={{ color: "#8fbc8f", fontSize: "14px", margin: "0 0 4px", fontStyle: "italic" }}>
          31 Regions · 130+ Tribes · Endless Wild
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", marginTop: "16px", flexWrap: "wrap" }}>
          {[["Wildlife Parks"], ["Kilimanjaro"], ["Indian Ocean"], ["Primates"]].map(([e, l]) => (
            <span key={l} style={{ fontSize: "12px", color: "#c9a84c" }}>{e} {l}</span>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: "20px 24px", display: "flex", gap: "12px", flexWrap: "wrap", alignItems: "center", background: "rgba(0,0,0,0.3)" }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search regions, tribes, or highlights..."
          style={{
            flex: "1 1 220px",
            padding: "10px 16px",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(201,168,76,0.4)",
            borderRadius: "8px",
            color: "#f0ece0",
            fontSize: "14px",
            outline: "none",
            fontFamily: "inherit"
          }}
        />
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {zones.map(z => (
            <button
              key={z}
              onClick={() => setSelectedZone(z)}
              style={{
                padding: "6px 12px",
                borderRadius: "20px",
                border: "1px solid",
                borderColor: selectedZone === z ? "#c9a84c" : "rgba(255,255,255,0.2)",
                background: selectedZone === z ? "#c9a84c" : "transparent",
                color: selectedZone === z ? "#000" : "#f0ece0",
                fontSize: "11px",
                cursor: "pointer",
                fontFamily: "inherit",
                letterSpacing: "0.5px"
              }}
            >
              {z}
            </button>
          ))}
        </div>
        <span style={{ color: "#8fbc8f", fontSize: "12px", marginLeft: "auto" }}>{filtered.length} regions</span>
      </div>

      {/* Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: "20px",
        padding: "20px 24px 40px"
      }}>
        {filtered.map(r => {
          const zc = zoneColors[r.zone] || zoneColors["Central"];
          return (
            <div
              key={r.name}
              onClick={() => setSelected(r)}
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "14px",
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.2s",
                backdropFilter: "blur(10px)"
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.border = "1px solid rgba(201,168,76,0.5)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.4)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.border = "1px solid rgba(255,255,255,0.1)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Image */}
              <div style={{ position: "relative", height: "180px", overflow: "hidden", background: "#1a2f1a" }}>
                <img
                  src={imgError[r.name] ? `https://picsum.photos/seed/${r.name}/400/180` : r.image}
                  alt={r.name}
                  onError={() => setImgError(prev => ({ ...prev, [r.name]: true }))}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.8) 100%)"
                }} />
                <div style={{ position: "absolute", top: "10px", right: "10px" }}>
                  <span style={{
                    background: zc.accent, color: "#fff",
                    fontSize: "10px", padding: "3px 8px", borderRadius: "12px",
                    letterSpacing: "0.5px", fontFamily: "sans-serif"
                  }}>{r.zone}</span>
                </div>
                <div style={{ position: "absolute", bottom: "10px", left: "12px" }}>
                  <span style={{ fontSize: "24px" }}>{r.emoji}</span>
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "14px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <h2 style={{ margin: "0 0 2px", fontSize: "18px", fontWeight: "normal", color: "#f0ece0" }}>{r.name}</h2>
                  <span style={{ fontSize: "11px", color: "#8fbc8f", fontFamily: "monospace" }}>
                    {r.lat.toFixed(2)}°, {r.lng.toFixed(2)}°
                  </span>
                </div>
                <p style={{ margin: "0 0 10px", fontSize: "11px", color: "#c9a84c", letterSpacing: "0.5px" }}>
                   {r.capital}
                </p>
                <p style={{ margin: "0 0 10px", fontSize: "12px", color: "#bdbdbd", lineHeight: "1.5", fontStyle: "italic" }}>
                  "{r.highlight}"
                </p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {r.tribes.slice(0, 3).map(t => (
                    <span key={t} style={{
                      background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)",
                      fontSize: "10px", padding: "2px 8px", borderRadius: "10px", color: "#e0d9c8",
                      fontFamily: "sans-serif"
                    }}>{t}</span>
                  ))}
                  {r.tribes.length > 3 && (
                    <span style={{ fontSize: "10px", color: "#8fbc8f", padding: "2px 4px", fontFamily: "sans-serif" }}>
                      +{r.tribes.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed", inset: 0,
            background: "rgba(0,0,0,0.85)",
            zIndex: 1000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            backdropFilter: "blur(8px)"
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "linear-gradient(160deg, #0d1f0d 0%, #1a1a2e 100%)",
              border: "1px solid rgba(201,168,76,0.4)",
              borderRadius: "20px",
              maxWidth: "680px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              boxShadow: "0 40px 80px rgba(0,0,0,0.8)"
            }}
          >
            {/* Modal image */}
            <div style={{ position: "relative", height: "240px", overflow: "hidden" }}>
              <img
                src={imgError[selected.name] ? `https://picsum.photos/seed/${selected.name}/680/240` : selected.image}
                alt={selected.name}
                onError={() => setImgError(prev => ({ ...prev, [selected.name]: true }))}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, #0d1f0d 100%)" }} />
              <button
                onClick={() => setSelected(null)}
                style={{
                  position: "absolute", top: "12px", right: "12px",
                  background: "rgba(0,0,0,0.6)", border: "none",
                  color: "#fff", width: "32px", height: "32px",
                  borderRadius: "50%", cursor: "pointer", fontSize: "18px",
                  display: "flex", alignItems: "center", justifyContent: "center"
                }}
              >×</button>
              <div style={{ position: "absolute", bottom: "16px", left: "20px" }}>
                <h2 style={{ margin: 0, fontSize: "32px", fontWeight: "normal", color: "#f0ece0" }}>
                  {selected.emoji} {selected.name}
                </h2>
                <p style={{ margin: "4px 0 0", color: "#c9a84c", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase" }}>
                  {selected.zone} Zone · {selected.capital}
                </p>
              </div>
            </div>

            <div style={{ padding: "20px 24px 28px" }}>
              {/* Coordinates */}
              <div style={{
                display: "flex", gap: "12px", marginBottom: "20px",
                background: "rgba(255,255,255,0.05)", borderRadius: "10px", padding: "12px 16px"
              }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "10px", color: "#8fbc8f", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "sans-serif" }}>Latitude</div>
                  <div style={{ fontFamily: "monospace", color: "#c9a84c", fontSize: "16px" }}>{selected.lat.toFixed(4)}°</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "10px", color: "#8fbc8f", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "sans-serif" }}>Longitude</div>
                  <div style={{ fontFamily: "monospace", color: "#c9a84c", fontSize: "16px" }}>{selected.lng.toFixed(4)}°</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "10px", color: "#8fbc8f", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "sans-serif" }}>Zone</div>
                  <div style={{ color: "#f0ece0", fontSize: "14px" }}>{selected.zone}</div>
                </div>
              </div>

              {/* Beauty Fact */}
              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "#c9a84c", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 8px", fontFamily: "sans-serif" }}>✨ Beauty & Wonder</h3>
                <p style={{ margin: 0, color: "#e0d9c8", lineHeight: "1.7", fontSize: "14px" }}>{selected.beautyFact}</p>
              </div>

              {/* Tribes */}
              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "#c9a84c", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 10px", fontFamily: "sans-serif" }}>👥 Tribes & Peoples</h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  {selected.tribes.map(t => (
                    <span key={t} style={{
                      background: "rgba(201,168,76,0.15)", border: "1px solid rgba(201,168,76,0.35)",
                      color: "#c9a84c", fontSize: "13px", padding: "4px 12px", borderRadius: "16px",
                      fontFamily: "sans-serif"
                    }}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Eco Activities */}
              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ color: "#c9a84c", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 10px", fontFamily: "sans-serif" }}>🌿 Eco & Adventure Activities</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  {selected.ecoActivities.map((a, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                      <span style={{ color: "#8fbc8f", fontSize: "14px", flexShrink: 0, marginTop: "1px", fontFamily: "sans-serif" }}>◆</span>
                      <span style={{ fontSize: "13px", color: "#bdbdbd", lineHeight: "1.5", fontFamily: "sans-serif" }}>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* JSON snippet */}
              <div>
                <h3 style={{ color: "#c9a84c", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 10px", fontFamily: "sans-serif" }}>📋 JSON Data</h3>
                <pre style={{
                  background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px", padding: "14px", fontSize: "11px",
                  color: "#8fbc8f", overflow: "auto", margin: 0,
                  fontFamily: "monospace", lineHeight: "1.5"
                }}>
{JSON.stringify({
  name: selected.name,
  capital: selected.capital,
  zone: selected.zone,
  coordinates: { latitude: selected.lat, longitude: selected.lng },
  tribes: selected.tribes,
  image_url: selected.image
}, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}