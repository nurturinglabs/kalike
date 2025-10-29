/**
 * Grade 5 Science - Chapter: What if it Finishes...?
 * Interactive chapter about fuel conservation, petroleum resources, and sustainable energy
 */

export const whatIfItFinishesContent = {
    chapterId: 'what-if-it-finishes',
    chapterNumber: 7,
    title: 'What if it Finishes...?',
    subject: 'science',
    grade: 5,

    estimatedTime: '20-25 minutes',

    learningObjectives: [
        'Understand the origin and formation of petroleum',
        'Learn about different uses of petroleum products',
        'Recognize the importance of fuel conservation',
        'Explore alternative and renewable energy sources',
        'Analyze fuel consumption trends and environmental impact'
    ],

    keywords: [
        'petroleum',
        'fuel conservation',
        'CNG',
        'pollution',
        'alternative energy',
        'fossil fuels',
        'renewable energy',
        'LPG',
        'diesel',
        'petrol'
    ],

    sections: [
        {
            id: 'highway-journey',
            title: '🚌 A Journey on the Highway',
            content: [
                {
                    type: 'text',
                    text: 'Imagine you\'re on a bus traveling along a busy highway. What do you see? Hundreds of vehicles - cars, trucks, motorcycles, buses - all moving in different directions. The air is filled with the smell of vehicle smoke, and you can hear the constant honking of horns.'
                },
                {
                    type: 'text',
                    text: 'All these vehicles need fuel to run. But where does this fuel come from? And what happens when it runs out?'
                },
                {
                    type: 'info-box',
                    title: '🚗 Did You Know?',
                    content: 'A single petrol pump can serve hundreds of vehicles every day, each needing fuel to continue their journey!'
                }
            ]
        },
        {
            id: 'petrol-pump-visit',
            title: '⛽ At the Petrol Pump',
            content: [
                {
                    type: 'text',
                    text: 'When vehicles need fuel, they stop at petrol pumps. Here, different types of fuels are available:'
                },
                {
                    type: 'list',
                    items: [
                        '**Petrol** - Used in cars, motorcycles, and scooters',
                        '**Diesel** - Used in buses, trucks, and some cars',
                        '**CNG (Compressed Natural Gas)** - A cleaner alternative fuel',
                        '**Kerosene** - Used for cooking and lighting in some homes'
                    ]
                },
                {
                    type: 'text',
                    text: 'But have you ever wondered where all this fuel comes from?'
                }
            ]
        },
        {
            id: 'petroleum-origin',
            title: '🛢️ Where Does Petroleum Come From?',
            content: [
                {
                    type: 'text',
                    text: 'Petroleum comes from deep underground - sometimes more than 3 kilometers below the Earth\'s surface! But it didn\'t just appear there overnight.'
                },
                {
                    type: 'highlight-box',
                    title: '⏰ The Amazing Formation Process',
                    content: 'Petroleum took **lakhs of years** (hundreds of thousands of years) to form! It was created from tiny plants and animals that lived in ancient seas millions of years ago. When these organisms died, they were buried under layers of sand and rock. Over millions of years, heat and pressure transformed them into petroleum.'
                },
                {
                    type: 'text',
                    text: 'This means that once we use up all the petroleum, it would take millions of years to form again naturally. That\'s why we say petroleum is a **non-renewable resource** - it will eventually finish!'
                }
            ]
        },
        {
            id: 'petroleum-uses',
            title: '🏭 Amazing Uses of Petroleum',
            content: [
                {
                    type: 'text',
                    text: 'Petroleum isn\'t just used as fuel for vehicles. It\'s used to make many things we use every day:'
                },
                {
                    type: 'grid',
                    columns: 2,
                    items: [
                        {
                            icon: '🚗',
                            title: 'Petrol & Diesel',
                            description: 'Fuel for vehicles and machines'
                        },
                        {
                            icon: '🔥',
                            title: 'Kerosene & LPG',
                            description: 'Cooking fuel and heating'
                        },
                        {
                            icon: '🎨',
                            title: 'Paints & Varnishes',
                            description: 'Coloring and protecting surfaces'
                        },
                        {
                            icon: '🧴',
                            title: 'Plastics',
                            description: 'Bottles, bags, toys, and containers'
                        },
                        {
                            icon: '💊',
                            title: 'Medicines',
                            description: 'Many pharmaceutical products'
                        },
                        {
                            icon: '🧪',
                            title: 'Chemicals',
                            description: 'Industrial chemicals and materials'
                        }
                    ]
                },
                {
                    type: 'text',
                    text: 'Look around your home - how many things can you find that are made from petroleum products?'
                }
            ]
        },
        {
            id: 'fuel-prices',
            title: '📈 Rising Fuel Prices',
            content: [
                {
                    type: 'text',
                    text: 'Have you noticed that fuel prices keep increasing? Let\'s look at how petrol prices have changed over the years:'
                },
                {
                    type: 'data-table',
                    title: 'Petrol Price Trends in India',
                    headers: ['Year', 'Price per Liter (₹)'],
                    rows: [
                        ['2002', '₹30-35'],
                        ['2007', '₹45-50'],
                        ['2012', '₹65-70'],
                        ['2017', '₹70-75']
                    ]
                },
                {
                    type: 'text',
                    text: 'Prices keep rising because petroleum is becoming harder to find and extract. As we use more and more, the remaining reserves become more expensive to access.'
                }
            ]
        },
        {
            id: 'pollution-problem',
            title: '💨 The Pollution Problem',
            content: [
                {
                    type: 'text',
                    text: 'When vehicles burn petrol or diesel, they release harmful smoke and gases into the air. This causes serious problems:'
                },
                {
                    type: 'list',
                    items: [
                        '**Air Pollution** - Makes it hard to breathe, especially in cities',
                        '**Health Problems** - Can cause cough, asthma, and lung diseases',
                        '**Climate Change** - Carbon dioxide from vehicles traps heat in Earth\'s atmosphere',
                        '**Noise Pollution** - Traffic creates constant noise in busy areas'
                    ]
                },
                {
                    type: 'warning-box',
                    title: '⚠️ Traffic and Health',
                    content: 'In big cities, the smoke from thousands of vehicles creates a thick smog that reduces visibility and makes breathing difficult, especially for children and elderly people.'
                }
            ]
        },
        {
            id: 'alternative-fuels',
            title: '🌱 Better Alternatives',
            content: [
                {
                    type: 'text',
                    text: 'The good news is that we have cleaner alternatives to petrol and diesel!'
                },
                {
                    type: 'grid',
                    columns: 3,
                    items: [
                        {
                            icon: '⚡',
                            title: 'Electric Vehicles',
                            description: 'Run on electricity - no smoke, no pollution! Can be charged at home or charging stations.'
                        },
                        {
                            icon: '🌿',
                            title: 'CNG (Compressed Natural Gas)',
                            description: 'Burns much cleaner than petrol or diesel. Many buses and auto-rickshaws now use CNG.'
                        },
                        {
                            icon: '☀️',
                            title: 'Solar Energy',
                            description: 'Some vehicles use solar panels to generate electricity from sunlight - completely renewable!'
                        },
                        {
                            icon: '🔋',
                            title: 'Hybrid Vehicles',
                            description: 'Use both petrol and electricity, saving fuel and reducing pollution.'
                        },
                        {
                            icon: '🌾',
                            title: 'Biofuels',
                            description: 'Made from plants and agricultural waste - renewable and cleaner.'
                        },
                        {
                            icon: '💨',
                            title: 'Hydrogen Fuel',
                            description: 'Future technology - only produces water as waste!'
                        }
                    ]
                }
            ]
        },
        {
            id: 'cooking-fuels',
            title: '🔥 Cooking Fuels Across India',
            content: [
                {
                    type: 'text',
                    text: 'Different families use different fuels for cooking. In cities, most people use LPG (cooking gas) in cylinders. But in villages, many families still use traditional fuels.'
                },
                {
                    type: 'highlight-box',
                    title: '🏘️ Village Cooking Fuels',
                    content: 'In many Indian villages, families collect **wood** from forests or use **upla** (dried cow dung cakes) for cooking. While these are renewable, burning them inside homes creates a lot of smoke, which can cause health problems.'
                },
                {
                    type: 'data-visualization',
                    title: 'Change in Cooking Fuel Use (1976 vs 1996)',
                    description: 'Let\'s see how cooking fuel use has changed in India over 20 years:',
                    chartType: 'comparison',
                    data: {
                        categories: ['Wood/Upla', 'Kerosene', 'LPG', 'Others'],
                        year1976: [85, 8, 5, 2],
                        year1996: [60, 12, 25, 3]
                    }
                },
                {
                    type: 'text',
                    text: 'Notice how LPG use increased from 5% to 25%! More families are switching to cleaner cooking fuels.'
                }
            ]
        },
        {
            id: 'conservation',
            title: '💡 How Can We Help?',
            content: [
                {
                    type: 'text',
                    text: 'Even as students, we can help conserve fuel and protect our environment! Here are some simple actions:'
                },
                {
                    type: 'checklist',
                    items: [
                        'Walk or cycle to nearby places instead of taking a vehicle',
                        'Use public transport (bus, metro) instead of private cars',
                        'Carpool with friends and neighbors',
                        'Turn off vehicle engines when waiting (no idling)',
                        'Plant trees - they absorb carbon dioxide',
                        'Use stairs instead of elevators when possible',
                        'Encourage family to consider electric or CNG vehicles',
                        'Reduce use of plastic products (made from petroleum)',
                        'Switch off lights and fans when not needed (saves electricity)'
                    ]
                },
                {
                    type: 'success-box',
                    title: '🌟 Remember',
                    content: 'Every small action counts! When millions of people make small changes, together we can make a big difference for our planet\'s future.'
                }
            ]
        },
        {
            id: 'future-vision',
            title: '🔮 The Future of Energy',
            content: [
                {
                    type: 'text',
                    text: 'Scientists and engineers around the world are working on amazing new technologies:'
                },
                {
                    type: 'list',
                    items: [
                        '**Solar-powered vehicles** that can drive using only sunlight',
                        '**Wind energy** to generate electricity without pollution',
                        '**Better batteries** that can store more energy and charge faster',
                        '**Smart cities** with electric public transport and cycle lanes',
                        '**Hydrogen fuel cells** that produce only water as waste'
                    ]
                },
                {
                    type: 'text',
                    text: 'The choices we make today will determine what kind of world we live in tomorrow. By understanding the importance of fuel conservation and choosing sustainable alternatives, we can ensure a cleaner, healthier planet for everyone!'
                }
            ]
        }
    ],

    demos: [
        {
            id: 'fuel-calculator',
            title: '⛽ Fuel Consumption Calculator',
            description: 'Calculate how much fuel different vehicles use and compare costs'
        },
        {
            id: 'pollution-meter',
            title: '💨 Pollution Comparison',
            description: 'Compare pollution levels from different fuel types'
        },
        {
            id: 'fuel-trends',
            title: '📊 Fuel Usage Trends',
            description: 'Interactive chart showing cooking fuel changes from 1976 to 1996'
        },
        {
            id: 'conservation-impact',
            title: '🌍 Conservation Impact',
            description: 'See how small changes can make a big difference'
        }
    ],

    vocabulary: [
        {
            term: 'Petroleum',
            definition: 'A natural fuel formed from ancient plants and animals, found deep underground'
        },
        {
            term: 'Non-renewable Resource',
            definition: 'A natural resource that cannot be replaced once used up, or takes millions of years to form'
        },
        {
            term: 'CNG',
            definition: 'Compressed Natural Gas - a cleaner alternative to petrol and diesel'
        },
        {
            term: 'LPG',
            definition: 'Liquefied Petroleum Gas - commonly used for cooking in homes'
        },
        {
            term: 'Pollution',
            definition: 'Harmful substances released into air, water, or soil that damage the environment'
        },
        {
            term: 'Renewable Energy',
            definition: 'Energy from sources that naturally replenish, like solar, wind, or water'
        },
        {
            term: 'Conservation',
            definition: 'Careful use and protection of natural resources to prevent waste'
        },
        {
            term: 'Fossil Fuels',
            definition: 'Fuels like coal, oil, and natural gas formed from ancient organisms'
        }
    ],

    relatedTopics: [
        'Renewable energy sources',
        'Climate change and global warming',
        'Transportation and urban planning',
        'Environmental conservation'
    ]
};

export default whatIfItFinishesContent;
