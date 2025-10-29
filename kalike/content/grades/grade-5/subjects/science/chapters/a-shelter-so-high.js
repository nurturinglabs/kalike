/**
 * Grade 5 Science - Chapter: A Shelter so High!
 * Interactive chapter about houses in different regions, climate adaptation, and Ladakh
 */

export const aShelterSoHighContent = {
    chapterId: 'a-shelter-so-high',
    chapterNumber: 8,
    title: 'A Shelter so High!',
    subject: 'science',
    grade: 5,

    estimatedTime: '25-30 minutes',

    learningObjectives: [
        'Understand how houses are adapted to different climates and regions',
        'Learn about the Changpa tribe and their nomadic lifestyle in Ladakh',
        'Explore traditional architecture in Jammu and Kashmir',
        'Recognize the relationship between environment and shelter design',
        'Appreciate cultural diversity in housing across India'
    ],

    keywords: [
        'Ladakh',
        'cold desert',
        'Changpa tribe',
        'Rebo tent',
        'pashmina',
        'Kashmir houses',
        'climate adaptation',
        'traditional architecture',
        'houseboats',
        'nomadic lifestyle'
    ],

    sections: [
        {
            id: 'journey-begins',
            title: '🏍️ Gaurav Jani\'s Amazing Journey',
            content: [
                {
                    type: 'text',
                    text: 'Meet Gaurav Jani and his motorcycle "Loner"! Gaurav loves to travel across India on his motorcycle, exploring different parts of our wonderful country. He took an amazing two-month journey from Mumbai to the highest roads in India - through Ladakh!'
                },
                {
                    type: 'journey-map',
                    title: '🗺️ The Journey Route',
                    route: [
                        { place: 'Mumbai', state: 'Maharashtra', description: 'Starting point - busy city' },
                        { place: 'Delhi', state: 'Delhi', distance: '1400 km', days: 3 },
                        { place: 'Manali', state: 'Himachal Pradesh', description: 'Mountains and clean air' },
                        { place: 'Leh', state: 'Ladakh', description: 'Cold desert at high altitude' },
                        { place: 'Changthang', state: 'Ladakh', altitude: '5000 meters', description: 'Home of Changpa tribe' },
                        { place: 'Srinagar', state: 'Jammu & Kashmir', description: 'Beautiful houses on water and mountains' }
                    ]
                },
                {
                    type: 'info-box',
                    title: '🎒 What Did Gaurav Pack?',
                    content: 'For a two-month journey, Gaurav packed: small tent, sleeping bag, plastic sheet, warm clothes, food that stays fresh, camera, and extra petrol cans. Everything had to fit on his motorcycle!'
                }
            ]
        },
        {
            id: 'leh-ladakh',
            title: '🏔️ Leh - The Cold Desert',
            content: [
                {
                    type: 'text',
                    text: 'When Gaurav reached Leh in Ladakh, he saw something amazing - a cold desert! Yes, deserts are not always hot and sandy. Ladakh is high, dry, and flat with very little rainfall. There are high snow-capped mountains all around and a cold, flat ground.'
                },
                {
                    type: 'highlight-box',
                    title: '❄️ What Makes Ladakh Special?',
                    content: 'Ladakh is called a "cold desert" because it gets very little rainfall, just like hot deserts. But instead of being hot, it\'s extremely cold! The temperature can drop many degrees below 0°C, and winds blow at 70 kilometers per hour!'
                },
                {
                    type: 'text',
                    text: 'In Leh, children welcomed Gaurav saying "jule, jule" - which means "welcome, welcome" in their language. They were amazed to see his motorcycle and wanted him to visit their homes!'
                }
            ]
        },
        {
            id: 'tashi-house',
            title: '🏠 Tashi\'s House in Leh',
            content: [
                {
                    type: 'text',
                    text: 'Tashi invited Gaurav to his home. It was a two-floor building made in a very special way to protect from the extreme cold.'
                },
                {
                    type: 'house-features',
                    title: '🔨 How Tashi\'s House is Built',
                    features: [
                        {
                            feature: 'Walls',
                            description: 'Made of stones stacked one over another, coated with thick mud and lime for insulation'
                        },
                        {
                            feature: 'Ground Floor',
                            description: 'For animals and storage. No windows. Family moves here in extreme cold winters'
                        },
                        {
                            feature: 'First Floor',
                            description: 'Living area with wooden floor and ceiling for warmth'
                        },
                        {
                            feature: 'Roof',
                            description: 'Flat roof used for drying fruits, vegetables, chillies, pumpkins, corn, and cow dung cakes'
                        },
                        {
                            feature: 'Ceiling',
                            description: 'Thick tree trunks make the roof strong and protect from cold'
                        }
                    ]
                },
                {
                    type: 'info-box',
                    title: '☀️ Why Use the Roof?',
                    content: 'During summer, Tashi\'s family dries many fruits and vegetables on the roof. They store these for winters when fresh fruits and vegetables are not available. Red chillies, orange pumpkins, golden corn, and cow dung cakes can all be seen drying on roofs!'
                },
                {
                    type: 'text',
                    text: 'Every part of the house is built specially to suit the needs of the people. The thick walls, wooden floor, and wooden ceiling protect them from the freezing cold.'
                }
            ]
        },
        {
            id: 'changthang',
            title: '⛰️ Journey to Changthang - 5000 Meters High!',
            content: [
                {
                    type: 'text',
                    text: 'Gaurav rode higher into the mountains toward Changthang - rocky plains at almost 5000 meters height! At this height, there is less oxygen in the air, making it difficult to breathe normally. Gaurav had a headache and felt weak at first, but slowly got used to it.'
                },
                {
                    type: 'warning-box',
                    title: '⚠️ Why is it Hard to Breathe at High Altitudes?',
                    content: 'As you go higher up mountains, the level of oxygen in the air becomes less. This makes breathing difficult. Some people even need to carry oxygen cylinders! Our bodies need time to adjust to high altitudes.'
                },
                {
                    type: 'text',
                    text: 'For many days, there was not a single human being in sight. No petrol pumps, no mechanics! Only clear blue sky and beautiful lakes. Then suddenly, Gaurav saw flat grassy land with sheep and goats grazing, and tents in the distance.'
                }
            ]
        },
        {
            id: 'changpa-tribe',
            title: '🐐 The Changpa Tribe - People Living on Top of the World',
            content: [
                {
                    type: 'text',
                    text: 'There Gaurav met Namgyal and learned about the Changpa - a tribe of only about 5000 people living in the mountains. The Changpas are always on the move with their goats and sheep. This is called a nomadic lifestyle.'
                },
                {
                    type: 'highlight-box',
                    title: '🌟 The Changpa Way of Life',
                    content: 'The Changpas get everything they need from their animals - milk, meat, skin for tents, and wool for coats and sweaters. If a family has more animals, it is considered more rich and important. These goats are their only treasure!'
                },
                {
                    type: 'grid',
                    columns: 2,
                    items: [
                        {
                            icon: '🐐',
                            title: 'Special Goats',
                            description: 'Changpas raise special goats that produce the world-famous pashmina wool'
                        },
                        {
                            icon: '🏔️',
                            title: 'High Altitude Grazing',
                            description: 'They graze goats at higher, colder places so goats grow softer, thicker fur'
                        },
                        {
                            icon: '🎒',
                            title: 'Always Moving',
                            description: 'They carry everything on horses and yaks. Can pack and move in just 2.5 hours!'
                        },
                        {
                            icon: '⛺',
                            title: 'Mobile Homes',
                            description: 'Live in special tents called "Rebo" that protect from icy winds'
                        }
                    ]
                }
            ]
        },
        {
            id: 'pashmina',
            title: '🧣 The World Famous Pashmina',
            content: [
                {
                    type: 'highlight-box',
                    title: '✨ Amazing Pashmina Facts',
                    content: 'One pashmina shawl is as warm as SIX sweaters! It is very thin yet very warm. The wool comes from special goats found at 5000 meters altitude where winter temperatures drop to -40°C!'
                },
                {
                    type: 'process',
                    title: 'How Pashmina is Made',
                    steps: [
                        {
                            step: 1,
                            title: 'Winter Coat',
                            description: 'In extreme cold, goats grow a coat of very fine, warm hair to protect themselves'
                        },
                        {
                            step: 2,
                            title: 'Summer Shedding',
                            description: 'Goats shed some of this hair in summer. This hair is so fine that SIX of these would be as thick as ONE of your hairs!'
                        },
                        {
                            step: 3,
                            title: 'Hand Weaving',
                            description: 'The hair is too fine for machines. Weavers in Kashmir make shawls by hand'
                        },
                        {
                            step: 4,
                            title: 'Long Process',
                            description: 'It takes almost 250 hours of weaving to make ONE plain pashmina shawl!'
                        }
                    ]
                }
            ]
        },
        {
            id: 'rebo-tent',
            title: '⛺ The Rebo - A Mobile Home',
            content: [
                {
                    type: 'text',
                    text: 'Namgyal welcomed Gaurav into his Rebo - a big cone-shaped tent. The design of this tent is more than a thousand years old!'
                },
                {
                    type: 'house-features',
                    title: 'How the Rebo Tent is Made',
                    features: [
                        {
                            feature: 'Material',
                            description: 'Yak hair is woven into strong strips and stitched together'
                        },
                        {
                            feature: 'Structure',
                            description: 'Nine sticks hold up the tent tightly. Two wooden poles support it from inside'
                        },
                        {
                            feature: 'Ground',
                            description: 'Ground is dug about 2 feet deep. Tent is put up around this'
                        },
                        {
                            feature: 'Size',
                            description: 'As big as a room! You can stand up straight inside'
                        },
                        {
                            feature: 'Smoke Opening',
                            description: 'Special opening at top lets smoke from the chulah escape'
                        },
                        {
                            feature: 'Protection',
                            description: 'Strong and warm, protects from icy winds blowing at 70 km/hour!'
                        }
                    ]
                },
                {
                    type: 'text',
                    text: 'Near the Rebo is a "lekha" - a place to keep sheep and goats. The walls are made with stones. Each family marks their animals with a special sign.'
                }
            ]
        },
        {
            id: 'srinagar-houses',
            title: '🏡 Beautiful Houses of Srinagar',
            content: [
                {
                    type: 'text',
                    text: 'After Leh, Gaurav traveled to Srinagar via Kargil. He was amazed by the variety of houses - some on mountains, some on water! Here are the different types of houses he saw:'
                },
                {
                    type: 'grid',
                    columns: 2,
                    items: [
                        {
                            icon: '🚤',
                            title: 'Houseboats',
                            description: 'Beautiful boats that tourists love! Can be 80 feet long and 8-9 feet wide, with rooms inside like a house'
                        },
                        {
                            icon: '⛵',
                            title: 'Donga',
                            description: 'Boats where families live on Dal Lake and Jhelum river. Inside it\'s just like a house with different rooms!'
                        },
                        {
                            icon: '🪟',
                            title: 'Dab Window',
                            description: 'Special window that comes out of the wall with beautiful wood patterns. Perfect for sitting and enjoying the view!'
                        },
                        {
                            icon: '🎨',
                            title: 'Khatamband',
                            description: 'Beautiful wood carving on ceilings that looks like a jigsaw puzzle'
                        },
                        {
                            icon: '🏘️',
                            title: 'Village Houses',
                            description: 'Made from stones stacked and coated with mud. Wood is also used. Have sloping roofs for snow'
                        },
                        {
                            icon: '🏛️',
                            title: 'Old Houses',
                            description: 'Made of stone, bricks, and wood. Doors and windows have beautiful arches called "mehraab"'
                        }
                    ]
                },
                {
                    type: 'success-box',
                    title: '🌟 Houses Match the Climate',
                    content: 'In Srinagar, houses have sloping roofs so snow slides off easily. In Leh, houses have flat roofs used for drying food. Every house is specially designed to suit the climate and needs of the people!'
                }
            ]
        },
        {
            id: 'climate-adaptation',
            title: '🌡️ Why Different Houses for Different Places?',
            content: [
                {
                    type: 'text',
                    text: 'Houses are built differently in different regions based on the climate, available materials, and needs of the people living there.'
                },
                {
                    type: 'comparison-table',
                    title: 'Comparing Different Houses',
                    headers: ['Feature', 'Leh (Cold Desert)', 'Kashmir Villages', 'Mumbai/Cities'],
                    rows: [
                        ['Climate', 'Extremely cold, dry', 'Cold with snowfall', 'Moderate, humid'],
                        ['Walls', 'Thick stones with mud coating', 'Stones coated with mud', 'Cement and bricks'],
                        ['Roof', 'Flat (for drying food)', 'Sloping (snow slides off)', 'Flat or sloping'],
                        ['Materials', 'Stone, mud, wood', 'Stone, mud, wood', 'Cement, brick, steel, glass'],
                        ['Ground Floor', 'For animals & storage', 'Living area', 'Living area'],
                        ['Special Feature', 'No windows on ground floor', 'Sloping roofs', 'Strong but not unique']
                    ]
                },
                {
                    type: 'highlight-box',
                    title: '🏗️ Local Materials',
                    content: 'People use materials that are available nearby. In Leh and Kashmir, there are plenty of stones and wood, so houses are made from these. In cities, cement and bricks are easily available.'
                }
            ]
        },
        {
            id: 'return-journey',
            title: '🏁 Back to Mumbai',
            content: [
                {
                    type: 'text',
                    text: 'When Gaurav reached Jammu on his return journey, he saw houses like those in Mumbai - cement, brick, steel, and glass. These houses are strong but not as special as the unique houses in Leh and Srinagar that are adapted to their environment.'
                },
                {
                    type: 'text',
                    text: 'Gaurav felt his heart becoming heavy as he neared Mumbai. He felt his motorcycle didn\'t want to come back either! But he was happy he had learned and experienced so many new things and brought back memories in his camera.'
                },
                {
                    type: 'success-box',
                    title: '🌈 The Journey Continues',
                    content: 'This was not the end! Next time when Gaurav and Loner get bored of the city, they will set out for a new journey to explore more wonderful places in India!'
                }
            ]
        },
        {
            id: 'lessons-learned',
            title: '📚 What We Learned',
            content: [
                {
                    type: 'text',
                    text: 'From Gaurav\'s journey, we learned that India has amazing diversity - not just in people and languages, but also in the types of houses and shelters!'
                },
                {
                    type: 'checklist',
                    items: [
                        'Houses are built to suit the climate of the region',
                        'People use locally available materials like stone, mud, wood, or cement',
                        'Cold regions need thick walls and protection from wind',
                        'Snowy areas need sloping roofs so snow slides off',
                        'Nomadic people need mobile homes that can be packed and moved',
                        'Traditional architecture has practical reasons, not just beauty',
                        'People adapt their lifestyle to their environment',
                        'Different doesn\'t mean better or worse - each house suits its purpose'
                    ]
                }
            ]
        }
    ],

    demos: [
        {
            id: 'house-builder',
            title: '🏗️ Build a House for Different Climates',
            description: 'Design houses suited for hot, cold, rainy, and snowy regions'
        },
        {
            id: 'altitude-simulator',
            title: '⛰️ High Altitude Experience',
            description: 'See what happens to breathing and temperature at different heights'
        },
        {
            id: 'india-houses-map',
            title: '🗺️ Houses Across India',
            description: 'Explore different types of houses found in various Indian states'
        },
        {
            id: 'changpa-life',
            title: '🐐 Life of the Changpa',
            description: 'Interactive simulation of nomadic lifestyle and seasonal movements'
        }
    ],

    vocabulary: [
        {
            term: 'Cold Desert',
            definition: 'A desert that is cold instead of hot. Ladakh is a cold desert - it gets very little rainfall but has extreme cold temperatures.'
        },
        {
            term: 'Nomadic',
            definition: 'A lifestyle where people move from place to place instead of living in one permanent home. The Changpa tribe is nomadic.'
        },
        {
            term: 'Altitude',
            definition: 'The height above sea level. Higher altitudes have less oxygen and colder temperatures. Changthang is at 5000 meters altitude.'
        },
        {
            term: 'Rebo',
            definition: 'A cone-shaped tent made of yak hair strips used by Changpa people. The design is over 1000 years old.'
        },
        {
            term: 'Pashmina',
            definition: 'Very fine, soft, and warm wool from special goats in Ladakh. One pashmina shawl is as warm as six sweaters!'
        },
        {
            term: 'Lekha',
            definition: 'A stone-walled enclosure where Changpa people keep their sheep and goats safe'
        },
        {
            term: 'Khatamband',
            definition: 'Beautiful wood carving on ceilings in Kashmir houses that looks like a jigsaw puzzle pattern'
        },
        {
            term: 'Dab',
            definition: 'A special type of window in Kashmir that comes out of the wall, with beautiful wood patterns'
        },
        {
            term: 'Houseboat',
            definition: 'A boat designed to be used as a home. Found on Dal Lake in Srinagar, they can be 80 feet long!'
        },
        {
            term: 'Donga',
            definition: 'A boat on Dal Lake or Jhelum river where families live. Inside it has different rooms like a house.'
        }
    ],

    relatedTopics: [
        'Climate zones of India',
        'Traditional architecture',
        'Adaptation to environment',
        'Nomadic tribes of India',
        'Kashmir geography and culture'
    ]
};

export default aShelterSoHighContent;
